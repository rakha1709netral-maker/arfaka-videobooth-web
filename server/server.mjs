import crypto from 'node:crypto';
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import fsp from 'node:fs/promises';
import path from 'node:path';
import express from 'express';
import multer from 'multer';

const port = Number(process.env.PORT || 8090);
const dataDir = path.resolve(process.env.DATA_DIR || './data');
const jobsDir = path.join(dataDir, 'render-jobs');
const legacyDir = path.join(dataDir, 'videos');
const publicBaseUrl = (process.env.PUBLIC_BASE_URL || `http://127.0.0.1:${port}`).replace(/\/$/, '');
const maxBytes = Number(process.env.MAX_VIDEO_BYTES || 1024 * 1024 * 1024);
const retentionDays = Number(process.env.RETENTION_DAYS || 60);
const ffmpegPath = process.env.FFMPEG_PATH || 'ffmpeg';
const ffprobePath = process.env.FFPROBE_PATH || 'ffprobe';
const jobs = new Map();
const pendingJobs = [];
let workerBusy = false;

await Promise.all([
  fsp.mkdir(jobsDir, { recursive: true }),
  fsp.mkdir(legacyDir, { recursive: true }),
]);

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Content-Range, Accept, X-Booth-Event-Token');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  next();
});
app.use(express.json({ limit: '1mb' }));

const jsonError = (res, status, message) => res.status(status).json({ error: message });
const validId = (id) => /^[0-9a-f-]{36}$/i.test(id || '');
const token = (bytes = 24) => crypto.randomBytes(bytes).toString('base64url');
const validToken = (value) => typeof value === 'string' && /^[A-Za-z0-9_-]{20,128}$/.test(value);
const jobJsonPath = (id) => path.join(jobsDir, id, 'job.json');
const publicShareUrl = (id) => `${publicBaseUrl}/v/${id}`;
const statusUrl = (id) => `${publicBaseUrl}/api/v1/jobs/${id}`;
const downloadUrl = (id) => `${publicBaseUrl}/api/v1/jobs/${id}/download`;

async function saveJob(job) {
  const { directory, ...stored } = job;
  const target = jobJsonPath(job.id);
  const temporary = `${target}.tmp`;
  await fsp.writeFile(temporary, JSON.stringify(stored));
  await fsp.rename(temporary, target);
}

async function loadJobs() {
  const entries = await fsp.readdir(jobsDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory() || !validId(entry.name)) continue;
    const file = jobJsonPath(entry.name);
    try {
      const job = JSON.parse(await fsp.readFile(file, 'utf8'));
      job.directory = path.join(jobsDir, entry.name);
      if (job.status === 'rendering') {
        job.status = 'queued';
        job.progress = 0;
        job.error = null;
        await saveJob(job);
      }
      jobs.set(job.id, job);
      if (job.status === 'queued') pendingJobs.push(job.id);
    } catch (error) {
      console.error(`Could not restore render job ${entry.name}:`, error);
    }
  }
}

function runProcess(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', (chunk) => { stdout += chunk.toString(); });
    child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });
    child.once('error', reject);
    child.once('close', (code) => {
      if (code === 0) resolve({ stdout, stderr });
      else reject(new Error(stderr.trim() || `${command} exited with code ${code}`));
    });
  });
}

async function hasAudioStream(file) {
  const { stdout } = await runProcess(ffprobePath, [
    '-v', 'error',
    '-select_streams', 'a:0',
    '-show_entries', 'stream=index',
    '-of', 'csv=p=0',
    file,
  ]);
  return stdout.trim().length > 0;
}

const fmt = (value) => Number(value).toFixed(4).replace(/0+$/, '').replace(/\.$/, '');

function validateRecipe(raw) {
  let recipe;
  try {
    recipe = typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    throw new Error('Recipe render bukan JSON valid.');
  }
  if (!recipe || !Array.isArray(recipe.segments) || recipe.segments.length < 1 || recipe.segments.length > 8) {
    throw new Error('Recipe harus memiliki 1–8 segmen kecepatan.');
  }
  for (const segment of recipe.segments) {
    if (!Number.isFinite(Number(segment.sourceMs)) || segment.sourceMs < 250 || segment.sourceMs > 30000) {
      throw new Error('Durasi segmen tidak valid.');
    }
    const sourceDurationMs = recipe.segments.reduce((sum, segment) => sum + Number(segment.sourceMs), 0);
    const outputDurationMs = recipe.segments.reduce(
      (sum, segment) => sum + Number(segment.sourceMs) / Number(segment.speed),
      0,
    ) * (recipe.boomerang ? 2 : 1);
    if (sourceDurationMs > 60000 || outputDurationMs > 180000) {
      throw new Error('Durasi rekaman atau video hasil melewati batas.');
    }
    if (!Number.isFinite(Number(segment.speed)) || segment.speed < 0.25 || segment.speed > 4) {
      throw new Error('Kecepatan segmen tidak valid.');
    }
  }
  const width = Number(recipe.width || 720);
  const height = Number(recipe.height || (width === 720 ? 1280 : 1920));
  if (![[720, 1280], [1080, 1920], [2160, 3840]].some(([w, h]) => w === width && h === height)) {
    throw new Error('Resolusi output tidak didukung.');
  }
  if (recipe.filter && !['original', 'warm', 'cool', 'vivid', 'mono'].includes(recipe.filter)) {
    throw new Error('Filter video tidak valid.');
  }
  for (const field of ['musicVolume', 'filterStrength']) {
    if (recipe[field] != null && (!Number.isFinite(Number(recipe[field])) || Number(recipe[field]) < 0 || Number(recipe[field]) > 1)) {
      throw new Error(`Nilai ${field} tidak valid.`);
    }
    for (const field of ['musicStartMs', 'audioStart', 'fadeMs', 'audioFadeIn', 'audioFadeOut', 'trimStartMs']) {
      if (recipe[field] != null && (!Number.isFinite(Number(recipe[field])) || Number(recipe[field]) < 0)) {
        throw new Error(`Nilai ${field} tidak valid.`);
      }
    }
  }
  return { ...recipe, width, height, fps: 30 };
}

function atempoFilters(speed) {
  const filters = [];
  let remaining = speed;
  while (remaining > 2) {
    filters.push('atempo=2');
    remaining /= 2;
  }
  while (remaining < 0.5) {
    filters.push('atempo=0.5');
    remaining /= 0.5;
  }
  filters.push(`atempo=${fmt(remaining)}`);
  return filters.join(',');
}

function colorFilter(recipe) {
  const strength = Math.max(0, Math.min(1, Number(recipe.filterStrength ?? 0.7)));
  if (recipe.filter === 'warm') {
    return `colorbalance=rs=${fmt(0.12 * strength)}:gs=${fmt(0.02 * strength)}:bs=${fmt(-0.12 * strength)}`;
  }
  if (recipe.filter === 'cool') {
    return `colorbalance=rs=${fmt(-0.1 * strength)}:gs=${fmt(0.01 * strength)}:bs=${fmt(0.14 * strength)}`;
  }
  if (recipe.filter === 'vivid') {
    return `eq=saturation=${fmt(1 + 0.5 * strength)}:contrast=${fmt(1 + 0.12 * strength)}`;
  }
  if (recipe.filter === 'mono') return `hue=s=${fmt(1 - strength)}`;
  return null;
}

async function buildFfmpegArgs(job) {
  const recipe = job.recipe;
  const inputs = [job.rawPath];
  if (job.overlayPath) inputs.push(job.overlayPath);
  if (job.musicPath) inputs.push(job.musicPath);

  const graph = [];
  const videoLabels = [];
  const trimStart = Math.max(0, Number(recipe.trimStartMs || 0)) / 1000;
  let sourceCursor = trimStart;
  const color = colorFilter(recipe);

  recipe.segments.forEach((segment, index) => {
    const duration = Number(segment.sourceMs) / 1000;
    const speed = Number(segment.speed);
    const chain = [
      `[0:v]trim=start=${fmt(sourceCursor)}:duration=${fmt(duration)}`,
      'setpts=(PTS-STARTPTS)/' + fmt(speed),
      'fps=30',
      `scale=${recipe.width}:${recipe.height}:force_original_aspect_ratio=decrease`,
      `pad=${recipe.width}:${recipe.height}:(ow-iw)/2:(oh-ih)/2`,
      'setsar=1',
    ];
    if (color) chain.push(color);
    const label = `v${index}`;
    graph.push(`${chain.join(',')}[${label}]`);
    videoLabels.push(`[${label}]`);
    sourceCursor += duration;
  });

  const forwardLabel = recipe.segments.length === 1 ? videoLabels[0] : '[vforward]';
  if (recipe.segments.length > 1) {
    graph.push(`${videoLabels.join('')}concat=n=${recipe.segments.length}:v=1:a=0[vforward]`);
  }

  let videoLabel = forwardLabel;
  let outputDuration = recipe.segments.reduce(
    (sum, segment) => sum + Number(segment.sourceMs) / 1000 / Number(segment.speed),
    0,
  );
  if (recipe.boomerang) {
    graph.push(`${forwardLabel}split[vf][vr]`);
    graph.push('[vr]reverse[vreverse]');
    graph.push('[vf][vreverse]concat=n=2:v=1:a=0[vboomerang]');
    videoLabel = '[vboomerang]';
    outputDuration *= 2;
  }

  if (job.overlayPath) {
    const overlayIndex = inputs.indexOf(job.overlayPath);
    graph.push(`[${overlayIndex}:v]scale=${recipe.width}:${recipe.height}[overlay]`);
    graph.push(`${videoLabel}[overlay]overlay=0:0:shortest=1[vout]`);
    videoLabel = '[vout]';
  }

  const hasAudio = recipe.keepCameraAudio ? await hasAudioStream(job.rawPath) : false;
  if (recipe.keepCameraAudio && !hasAudio) throw new Error('Audio kamera diminta, tetapi rekaman tidak memiliki audio.');
  let cameraAudioLabel = null;
  if (hasAudio) {
    const audioLabels = [];
    sourceCursor = trimStart;
    recipe.segments.forEach((segment, index) => {
      const duration = Number(segment.sourceMs) / 1000;
      const label = `a${index}`;
      graph.push(
        `[0:a]atrim=start=${fmt(sourceCursor)}:duration=${fmt(duration)},asetpts=PTS-STARTPTS,${atempoFilters(Number(segment.speed))}[${label}]`,
      );
      audioLabels.push(`[${label}]`);
      sourceCursor += duration;
    });
    if (audioLabels.length === 1) {
      cameraAudioLabel = audioLabels[0];
    } else {
      graph.push(`${audioLabels.join('')}concat=n=${audioLabels.length}:v=0:a=1[acamera]`);
      cameraAudioLabel = '[acamera]';
    }
    if (recipe.boomerang) {
      graph.push(`${cameraAudioLabel}asplit[acf][acr]`);
      graph.push('[acr]areverse[acrev]');
      graph.push('[acf][acrev]concat=n=2:v=0:a=1[acameraout]');
      cameraAudioLabel = '[acameraout]';
    }
  }

  let musicLabel = null;
  if (job.musicPath) {
    const musicIndex = inputs.indexOf(job.musicPath);
    const volume = Math.max(0, Math.min(1, Number(recipe.musicVolume ?? 0.8)));
    const fadeIn = Math.max(0, Math.min(outputDuration / 2, Number(recipe.audioFadeIn ?? recipe.fadeMs / 1000 ?? 0)));
    const fadeOut = Math.max(0, Math.min(outputDuration / 2, Number(recipe.audioFadeOut ?? recipe.fadeMs / 1000 ?? 0)));
    const start = Math.max(0, Number(recipe.audioStart ?? Number(recipe.musicStartMs || 0) / 1000));
    const filters = [
      `atrim=start=${fmt(start)}`,
      'asetpts=PTS-STARTPTS',
      'apad',
      `atrim=duration=${fmt(outputDuration)}`,
      `volume=${fmt(volume)}`,
    ];
    if (fadeIn > 0) filters.push(`afade=t=in:st=0:d=${fmt(fadeIn)}`);
    if (fadeOut > 0) filters.push(`afade=t=out:st=${fmt(Math.max(0, outputDuration - fadeOut))}:d=${fmt(fadeOut)}`);
    graph.push(`[${musicIndex}:a]${filters.join(',')}[amusic]`);
    musicLabel = '[amusic]';
  }

  let audioLabel = null;
  if (musicLabel && cameraAudioLabel) {
    graph.push(`${musicLabel}${cameraAudioLabel}amix=inputs=2:duration=first:dropout_transition=0[aout]`);
    audioLabel = '[aout]';
  } else {
    audioLabel = musicLabel || cameraAudioLabel;
  }

  graph.push(`${videoLabel}format=yuv420p[vfinal]`);

  const args = ['-hide_banner', '-y', '-i', job.rawPath];
  if (job.overlayPath) args.push('-loop', '1', '-i', job.overlayPath);
  if (job.musicPath) {
    if (recipe.loopMusic !== false) args.push('-stream_loop', '-1');
    args.push('-i', job.musicPath);
  }
  args.push(
    '-filter_complex', graph.join(';'),
    '-map', '[vfinal]',
  );
  if (audioLabel) args.push('-map', audioLabel, '-c:a', 'aac', '-b:a', '160k');
  else args.push('-an');
  args.push(
    '-c:v', 'libx264',
    '-preset', process.env.FFMPEG_PRESET || 'veryfast',
    '-crf', process.env.FFMPEG_CRF || '23',
    '-pix_fmt', 'yuv420p',
    '-r', '30',
    '-movflags', '+faststart',
    '-t', fmt(outputDuration),
    '-progress', 'pipe:1',
    '-nostats',
    job.outputPath,
  );
  return { args, outputDuration };
}

async function processJob(job) {
  job.status = 'rendering';
  job.progress = 0;
  job.error = null;
  job.updatedAt = new Date().toISOString();
  await saveJob(job);
  try {
    const { args, outputDuration } = await buildFfmpegArgs(job);
    await new Promise((resolve, reject) => {
      const child = spawn(ffmpegPath, args, { stdio: ['ignore', 'pipe', 'pipe'] });
      let stderr = '';
      let stdoutBuffer = '';
      child.stdout.on('data', (chunk) => {
        stdoutBuffer += chunk.toString();
        const lines = stdoutBuffer.split(/\r?\n/);
        stdoutBuffer = lines.pop() || '';
        for (const line of lines) {
          if (!line.startsWith('out_time_ms=')) continue;
          const currentSeconds = Number(line.slice('out_time_ms='.length)) / 1000000;
          if (Number.isFinite(currentSeconds) && outputDuration > 0) {
            job.progress = Math.max(0, Math.min(0.99, currentSeconds / outputDuration));
          }
        }
      });
      child.stderr.on('data', (chunk) => { stderr += chunk.toString(); });
      child.once('error', reject);
      child.once('close', (code) => {
        if (code === 0) resolve();
        else reject(new Error(stderr.trim() || `FFmpeg exit code ${code}`));
      });
    });
    const stat = await fsp.stat(job.outputPath);
    if (!stat.size) throw new Error('FFmpeg menghasilkan file kosong.');
    job.status = 'done';
    job.progress = 1;
    job.size = stat.size;
    job.error = null;
  } catch (error) {
    job.status = 'error';
    job.error = error.message || 'FFmpeg render gagal.';
    console.error(`Render job ${job.id} failed:`, error);
  }
  job.updatedAt = new Date().toISOString();
  await saveJob(job);
}

async function runWorker() {
  if (workerBusy) return;
  workerBusy = true;
  try {
    while (pendingJobs.length) {
      const id = pendingJobs.shift();
      const job = jobs.get(id);
      if (job && job.status === 'queued') await processJob(job);
    }
  } finally {
    workerBusy = false;
    if (pendingJobs.length) void runWorker();
  }
}

const storage = multer.diskStorage({
  destination(req, file, callback) {
    callback(null, req.jobDirectory);
  },
  filename(req, file, callback) {
    const names = { rawVideo: 'source', overlay: 'overlay', music: 'music' };
    const rawExtension = file.mimetype.startsWith('video/mp4') ? '.mp4' :
      file.mimetype === 'video/quicktime' ? '.mov' : '.webm';
    const extensions = { rawVideo: rawExtension, overlay: '.png', music: '.mp3' };
    callback(null, `${names[file.fieldname] || 'asset'}${extensions[file.fieldname] || ''}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: maxBytes, files: 3, fields: 8, fieldSize: 1024 * 1024 },
});
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

app.get('/healthz', asyncRoute(async (req, res) => {
  try {
    await runProcess(ffmpegPath, ['-version']);
    res.json({ ok: true, renderer: 'ffmpeg' });
  } catch {
    res.status(503).json({ ok: false, error: 'FFmpeg CLI tidak tersedia di server.' });
  }
}));

app.post('/api/v1/render-jobs', (req, res, next) => {
  const id = crypto.randomUUID();
  req.jobId = id;
  req.jobDirectory = path.join(jobsDir, id);
  fsp.mkdir(req.jobDirectory, { recursive: true }).then(() => upload.fields([
    { name: 'rawVideo', maxCount: 1 },
    { name: 'overlay', maxCount: 1 },
    { name: 'music', maxCount: 1 },
  ])(req, res, next)).catch(next);
}, asyncRoute(async (req, res) => {
  const rawVideo = req.files?.rawVideo?.[0];
  if (!rawVideo) return jsonError(res, 400, 'File rawVideo wajib diunggah.');

  let recipe;
  try {
    recipe = validateRecipe(req.body.recipe);
  } catch (error) {
    await fsp.rm(req.jobDirectory, { recursive: true, force: true });
    return jsonError(res, 400, error.message);
  }

  const job = {
    id: req.jobId,
    status: 'queued',
    progress: 0,
    recipe,
    eventName: String(recipe.eventName || 'Video Booth 360').slice(0, 100),
    rawPath: rawVideo.path,
    rawMimeType: rawVideo.mimetype,
    overlayPath: req.files.overlay?.[0]?.path || null,
    musicPath: req.files.music?.[0]?.path || null,
    outputPath: path.join(req.jobDirectory, 'final.mp4'),
    directory: req.jobDirectory,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    error: null,
  };
  jobs.set(job.id, job);
  await saveJob(job);
  pendingJobs.push(job.id);
  void runWorker();
  return res.status(202).json({
    jobId: job.id,
    shareUrl: publicShareUrl(job.id),
    statusUrl: statusUrl(job.id),
    status: 'queued',
  });
}));

app.get('/api/v1/jobs/:jobId', asyncRoute(async (req, res) => {
  const job = jobs.get(req.params.jobId);
  if (!job) return jsonError(res, 404, 'Job render tidak ditemukan.');
  res.json({
    jobId: job.id,
    status: job.status,
    progress: job.progress,
    error: job.error,
    shareUrl: publicShareUrl(job.id),
    videoUrl: job.status === 'done' ? `${publicBaseUrl}/api/v1/jobs/${job.id}/video` : null,
    downloadUrl: job.status === 'done' ? downloadUrl(job.id) : null,
  });
}));

app.get('/api/v1/jobs/:jobId/video', asyncRoute(async (req, res) => {
  const job = jobs.get(req.params.jobId);
  if (!job || job.status !== 'done') return jsonError(res, 404, 'Video belum siap diunduh.');
  const stat = await fsp.stat(job.outputPath);
  let start = 0;
  let end = stat.size - 1;
  const range = req.headers.range;
  let partial = false;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match) return res.status(416).end();
    if (match[1]) start = Number(match[1]);
    if (match[2]) end = Number(match[2]);
    if (!match[1]) start = Math.max(0, stat.size - Number(match[2]));
    if (end >= stat.size) end = stat.size - 1;
    partial = true;
  }
  if (start > end || start >= stat.size) return res.status(416).end();
  res.status(partial ? 206 : 200);
  res.setHeader('Content-Type', 'video/mp4');
  res.setHeader('Content-Length', end - start + 1);
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Content-Disposition', `inline; filename="arfaka-${job.id}.mp4"`);
  if (partial) res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
  fs.createReadStream(job.outputPath, { start, end }).pipe(res);
}));

app.get('/api/v1/jobs/:jobId/download', asyncRoute(async (req, res) => {
  const job = jobs.get(req.params.jobId);
  if (!job || job.status !== 'done') return jsonError(res, 404, 'Video belum siap diunduh.');
  res.download(job.outputPath, `arfaka-${job.id}.mp4`);
}));

app.get('/v/:jobId', (req, res) => {
  const { jobId } = req.params;
  if (!validId(jobId)) return jsonError(res, 404, 'Link video tidak ditemukan.');
  res.setHeader('Cache-Control', 'no-store');
  res.type('html').send(`<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#090A0F"><title>Video Booth 360</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 50% 0,#25114c,#090A0F 65%);color:#fff;font:16px system-ui,-apple-system,sans-serif;display:grid;place-items:center;padding:24px}
main{width:min(100%,520px);text-align:center}.logo{width:180px;max-width:70%;background:#fff;border-radius:20px;padding:12px;margin:0 auto 28px}
h1{font-size:clamp(24px,6vw,36px);margin:0 0 10px}.status{color:#a5f3fc;min-height:28px;margin:10px 0 20px}
.spinner{width:38px;height:38px;border:3px solid #ffffff30;border-top-color:#06B6D4;border-radius:50%;animation:spin .8s linear infinite;margin:22px auto}
@keyframes spin{to{transform:rotate(360deg)}}video{width:min(100%,360px);max-height:68vh;aspect-ratio:9/16;background:#000;border-radius:22px;display:none}
.download{display:none;margin:20px auto 0;padding:16px 24px;border-radius:16px;background:linear-gradient(120deg,#7C3AED,#EC4899,#06B6D4);color:#fff;text-decoration:none;font-weight:900;letter-spacing:.04em}
</style></head>
<body><main><div class="logo">ARFAKA VISUAL STUDIO</div><h1>Video Booth 360</h1>
<div id="status" class="status">Sedang menyiapkan video Anda…</div><div id="spinner" class="spinner"></div>
<video id="video" controls playsinline preload="metadata"></video>
<a id="download" class="download">UNDUH VIDEO HD</a></main>
<script>
const id=${JSON.stringify(jobId)}, statusEl=document.getElementById('status'), spinner=document.getElementById('spinner'), video=document.getElementById('video'), download=document.getElementById('download');
async function check(){try{const response=await fetch('/api/v1/jobs/'+id,{cache:'no-store'});const job=await response.json();if(!response.ok)throw new Error(job.error||'Status tidak tersedia');
if(job.status==='done'){statusEl.textContent='Video Anda siap diunduh!';spinner.style.display='none';video.src=job.videoUrl;video.style.display='block';download.href=job.downloadUrl;download.download='video-booth-arfaka.mp4';download.style.display='inline-block';return}
if(job.status==='error'){statusEl.textContent='Render video gagal: '+(job.error||'silakan hubungi operator');spinner.style.display='none';return}
statusEl.textContent=job.status==='rendering'?'Merender video Anda… '+Math.round((job.progress||0)*100)+'%':'Video Anda sedang menunggu di server…';setTimeout(check,2200)
}catch(error){statusEl.textContent='Menghubungkan kembali ke server…';setTimeout(check,4000)}}
check();
</script></body></html>`);
});

app.use((error, req, res, next) => {
  console.error(error);
  if (req.jobDirectory) {
    void fsp.rm(req.jobDirectory, { recursive: true, force: true }).catch((cleanupError) => {
      console.error(`Could not clean rejected upload ${req.jobId}:`, cleanupError);
    });
  }
  if (error instanceof multer.MulterError) {
    return jsonError(res, error.code === 'LIMIT_FILE_SIZE' ? 413 : 400, error.message);
  }
  if (!res.headersSent) return jsonError(res, 500, 'Kesalahan server.');
  next(error);
});

async function cleanupExpiredJobs() {
  const cutoff = Date.now() - retentionDays * 86400000;
  for (const job of jobs.values()) {
    if (job.status === 'queued' || job.status === 'rendering') continue;
    if (new Date(job.updatedAt).getTime() > cutoff) continue;
    jobs.delete(job.id);
    await fsp.rm(job.directory || path.join(jobsDir, job.id), { recursive: true, force: true });
  }
}

await loadJobs();
void runWorker();
setInterval(() => { void cleanupExpiredJobs(); }, 24 * 60 * 60 * 1000).unref();
app.listen(port, '0.0.0.0', () => {
  console.log(`Video Booth FFmpeg server listening on ${port}`);
});
