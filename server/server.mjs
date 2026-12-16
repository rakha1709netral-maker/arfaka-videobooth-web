import crypto from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { URL } from 'node:url';

const port = Number(process.env.PORT || 8090);
const dataDir = path.resolve(process.env.DATA_DIR || '/data');
const videoDir = path.join(dataDir, 'videos');
const publicBaseUrl = (process.env.PUBLIC_BASE_URL || `http://127.0.0.1:${port}`).replace(/\/$/, '');
const retentionDays = Number(process.env.RETENTION_DAYS || 60);
const maxBytes = Number(process.env.MAX_VIDEO_BYTES || 1024 * 1024 * 1024);

await fsp.mkdir(videoDir, { recursive: true });

const json = (res, status, value) => {
  const body = JSON.stringify(value);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
};

const corsHeaders = (req, res) => {
  const origin = req.headers.origin;
  res.setHeader('Access-Control-Allow-Origin', origin || '*');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Content-Range, Accept, X-Booth-Event-Token');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
};

const token = (bytes = 24) => crypto.randomBytes(bytes).toString('base64url');
const validToken = (value) => typeof value === 'string' && /^[A-Za-z0-9_-]{20,128}$/.test(value);
const eventToken = (req) => req.headers['x-booth-event-token'];
const readJson = async (req) => {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 1024 * 1024) throw new Error('JSON body terlalu besar.');
  }
  return JSON.parse(body || '{}');
};

const metadataPath = (slot) => path.join(videoDir, `${slot}.json`);
const videoPath = (slot) => path.join(videoDir, `${slot}.mp4`);
const partialPath = (slot) => path.join(videoDir, `${slot}.part`);

async function cleanup() {
  const cutoff = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
  const names = await fsp.readdir(videoDir).catch(() => []);
  for (const name of names) {
    if (!name.endsWith('.json')) continue;
    const file = path.join(videoDir, name);
    const stat = await fsp.stat(file).catch(() => null);
    if (!stat || stat.mtimeMs > cutoff) continue;
    const slot = name.slice(0, -5);
    await Promise.allSettled([
      fsp.unlink(file),
      fsp.unlink(videoPath(slot)),
      fsp.unlink(partialPath(slot)),
    ]);
  }
}

async function createSlots(req, res) {
  const suppliedEvent = eventToken(req);
  if (!validToken(suppliedEvent)) return json(res, 401, { error: 'Token event tidak valid.' });
  const body = await readJson(req);
  const count = Math.max(1, Math.min(20, Number(body.count || 1)));
  const slots = Array.from({ length: count }, () => {
    const slot = token();
    return { id: slot, url: `${publicBaseUrl}/v/${slot}` };
  });
  await Promise.all(slots.map((slot) => fsp.writeFile(metadataPath(slot.id), JSON.stringify({
    eventToken: suppliedEvent,
    state: 'waiting',
    createdAt: new Date().toISOString(),
  }))));
  return json(res, 201, { slots });
}

async function upload(req, res, slot) {
  if (!validToken(slot)) return json(res, 404, { error: 'Slot tidak ditemukan.' });
  const metaFile = metadataPath(slot);
  const meta = JSON.parse(await fsp.readFile(metaFile, 'utf8').catch(() => 'null'));
  if (!meta || meta.eventToken !== eventToken(req)) return json(res, 403, { error: 'Token event tidak cocok.' });
  const range = String(req.headers['content-range'] || '');
  const match = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(range);
  if (!match) return json(res, 400, { error: 'Content-Range wajib digunakan.' });
  const start = Number(match[1]);
  const end = Number(match[2]);
  const total = Number(match[3]);
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || !Number.isSafeInteger(total) || start > end || end >= total || total > maxBytes) {
    return json(res, 400, { error: 'Rentang atau ukuran video tidak valid.' });
  }
  const current = await fsp.stat(partialPath(slot)).catch(() => ({ size: 0 }));
  if (current.size !== start) return json(res, 409, { error: 'Offset upload tidak cocok.', received: current.size });
  const suppliedMime = String(req.headers['content-type'] || '').toLowerCase();
  const contentType = suppliedMime.includes('mp4') ? 'video/mp4' : suppliedMime.includes('webm') ? 'video/webm' : 'video/mp4';
  const output = fs.createWriteStream(partialPath(slot), { flags: start === 0 ? 'w' : 'a' });
  req.pipe(output);
  await new Promise((resolve, reject) => {
    req.once('error', reject);
    output.once('error', reject);
    output.once('finish', resolve);
  });
  const received = end + 1;
  if (received !== total) return json(res, 200, { state: 'uploading', received, complete: false });
  await fsp.rename(partialPath(slot), videoPath(slot));
  const stat = await fsp.stat(videoPath(slot));
  const next = { ...meta, state: 'ready', size: stat.size, updatedAt: new Date().toISOString(), url: `${publicBaseUrl}/v/${slot}`, contentType };
  await fsp.writeFile(metaFile, JSON.stringify(next));
  return json(res, 201, { state: 'ready', size: stat.size, url: next.url });
}

async function stream(req, res, slot) {
  const file = videoPath(slot);
  const stat = await fsp.stat(file).catch(() => null);
  if (!stat) return json(res, 404, { error: 'Video belum tersedia.' });
  const meta = JSON.parse(await fsp.readFile(metadataPath(slot), 'utf8').catch(() => 'null'));
  const contentType = meta?.contentType === 'video/webm' ? 'video/webm' : 'video/mp4';
  const range = req.headers.range;
  let start = 0;
  let end = stat.size - 1;
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (match) {
      if (match[1]) start = Number(match[1]);
      if (match[2]) end = Number(match[2]);
      if (!match[1]) start = Math.max(0, stat.size - Number(match[2]));
      if (end >= stat.size) end = stat.size - 1;
    }
  }
  if (start > end || start >= stat.size) return res.writeHead(416).end();
  const partial = Boolean(range);
  res.writeHead(partial ? 206 : 200, {
    'Content-Type': contentType,
    'Content-Length': end - start + 1,
    'Accept-Ranges': 'bytes',
    ...(partial ? { 'Content-Range': `bytes ${start}-${end}/${stat.size}` } : {}),
    'Cache-Control': 'public, max-age=3600',
  });
  fs.createReadStream(file, { start, end }).pipe(res);
}

async function page(res, slot) {
  const meta = JSON.parse(await fsp.readFile(metadataPath(slot), 'utf8').catch(() => 'null'));
  if (!meta) return json(res, 404, { error: 'Link video tidak ditemukan.' });
  if (meta.state !== 'ready') return res.writeHead(202, { 'Content-Type': 'text/html; charset=utf-8', 'Retry-After': '5' }).end('<!doctype html><meta name="viewport" content="width=device-width"><title>Video sedang disiapkan</title><p>Video sedang disiapkan. Muat ulang beberapa saat lagi.</p>');
  const source = `/media/${slot}`;
  const extension = meta.contentType === 'video/webm' ? 'webm' : 'mp4';
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(`<!doctype html><meta name="viewport" content="width=device-width"><title>Video Booth 360</title><style>body{margin:0;background:#090A0F;color:#fff;font:16px system-ui;text-align:center}main{max-width:900px;margin:5vh auto;padding:16px}video{width:100%;max-height:78vh;background:#000;border-radius:18px}h1{font-size:20px}.download{display:inline-block;margin-top:16px;padding:14px 22px;border-radius:999px;background:linear-gradient(135deg,#7C3AED,#EC4899,#06B6D4);color:#fff;text-decoration:none;font-weight:800}</style><main><h1>Video Booth 360</h1><video controls playsinline preload="metadata" src="${source}"></video><br><a class="download" href="${source}" download="arfaka-${slot}.${extension}">Unduh Video</a></main>`);
}

async function eventPage(res, eventId) {
  if (!validToken(eventId)) return json(res, 404, { error: 'Event tidak ditemukan.' });
  const entries = await fsp.readdir(videoDir).catch(() => []);
  const videos = [];
  for (const name of entries.filter((item) => item.endsWith('.json'))) {
    const meta = JSON.parse(await fsp.readFile(path.join(videoDir, name), 'utf8').catch(() => 'null'));
    if (meta?.eventToken === eventId && meta.state === 'ready') {
      const slot = name.slice(0, -5);
      videos.push(`<li><a href="/v/${slot}">Buka video ${slot.slice(0, 8).toUpperCase()}</a></li>`);
    }
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(`<!doctype html><meta name="viewport" content="width=device-width"><title>Video Booth 360</title><style>body{background:#101718;color:#fff;font:16px system-ui;margin:0}main{max-width:720px;margin:8vh auto;padding:24px}a{color:#a8e063}</style><main><h1>Video Booth 360</h1><p>Video siap: ${videos.length}</p><ul>${videos.join('')}</ul></main>`);
}

const server = http.createServer(async (req, res) => {
  try {
    corsHeaders(req, res);
    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const parts = url.pathname.split('/').filter(Boolean);
    if (req.method === 'GET' && url.pathname === '/healthz') return json(res, 200, { ok: true });
    if (req.method === 'POST' && url.pathname === '/api/v1/slots') return createSlots(req, res);
    if (req.method === 'PUT' && parts[0] === 'api' && parts[1] === 'v1' && parts[2] === 'videos' && parts[3]) return upload(req, res, parts[3]);
    if (req.method === 'GET' && parts[0] === 'media' && parts[1]) return stream(req, res, parts[1]);
    if (req.method === 'GET' && parts[0] === 'e' && parts[1]) return eventPage(res, parts[1]);
    if (req.method === 'GET' && parts[0] === 'v' && parts[1]) return page(res, parts[1]);
    return json(res, 404, { error: 'Not found.' });
  } catch (error) {
    console.error(error);
    return json(res, 500, { error: 'Kesalahan server.' });
  }
});

setInterval(cleanup, 24 * 60 * 60 * 1000).unref();
await cleanup();
server.listen(port, '0.0.0.0', () => console.log(`Video Booth server listening on ${port}`));
