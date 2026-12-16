const baseUrl = process.argv[2] || 'http://127.0.0.1:8090';
const recipe = {
  segments: [{ sourceMs: 1000, speed: 1 }],
  width: 720,
  height: 1280,
  fps: 30,
  filter: 'original',
  filterStrength: 0.7,
  boomerang: false,
};

async function main() {
  const form = new FormData();
  form.append('rawVideo', new Blob(['not-a-real-video'], { type: 'video/webm' }), 'smoke.webm');
  form.append('recipe', JSON.stringify(recipe));

  const submitResponse = await fetch(`${baseUrl}/api/v1/render-jobs`, {
    method: 'POST',
    body: form,
  });
  const submitted = await submitResponse.json();
  if (submitResponse.status !== 202) {
    throw new Error(`Render job was not accepted: ${JSON.stringify(submitted)}`);
  }
  if (!submitted.jobId || !submitted.shareUrl || !submitted.statusUrl || submitted.status !== 'queued') {
    throw new Error('Render job response is missing required fields.');
  }

  let finalStatus;
  for (let attempt = 0; attempt < 30; attempt++) {
    const response = await fetch(submitted.statusUrl, { cache: 'no-store' });
    finalStatus = await response.json();
    if (['done', 'error'].includes(finalStatus.status)) break;
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  if (!finalStatus || !['done', 'error'].includes(finalStatus.status)) {
    throw new Error('Render job did not reach a terminal status.');
  }

  const page = await fetch(submitted.shareUrl);
  const html = await page.text();
  if (!page.ok || !html.includes('UNDUH VIDEO HD') || !html.includes('/api/v1/jobs/')) {
    throw new Error('Public share page is missing live status and download UI.');
  }

  console.log(JSON.stringify({
    ok: true,
    jobId: submitted.jobId,
    status: finalStatus.status,
    sharePage: page.status,
  }, null, 2));
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
