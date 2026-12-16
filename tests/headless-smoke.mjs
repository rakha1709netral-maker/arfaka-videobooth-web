const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const appUrl = process.argv[2] || 'http://127.0.0.1:8088/';
const cdpUrl = process.env.CDP_URL || 'http://127.0.0.1:9222';

async function main() {
  const targets = await fetch(`${cdpUrl}/json`).then((res) => res.json());
  const target = targets.find((item) => item.type === 'page');
  if (!target) throw new Error('Chrome page target not found.');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 1;
  const pending = new Map();
  const exceptions = [];

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) reject(new Error(message.error.message));
      else resolve(message.result);
      return;
    }
    if (message.method === 'Runtime.exceptionThrown') {
      exceptions.push(message.params.exceptionDetails?.text || 'Unknown exception');
    }
  };

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });

  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.text || 'Browser evaluation failed.');
    }
    return result.result.value;
  };

  await send('Runtime.enable');
  await send('Page.enable');
  await send('Page.navigate', { url: appUrl });
  await sleep(2500);

  const startup = await evaluate(`({
    body: document.body?.innerText || '',
    appHidden: document.getElementById('booth-app')?.classList.contains('hidden'),
    createButton: Boolean(document.getElementById('empty-create-event'))
  })`);

  if (startup.appHidden) throw new Error('Booth app is still hidden after startup.');
  if (!startup.createButton) throw new Error('Create Event button was not rendered.');

  await evaluate(`document.querySelector('.nav-dest[data-tab="2"]').click()`);
  await sleep(250);
  await evaluate(`(() => {
    const autoUpload = document.getElementById('setting-auto-upload');
    if (autoUpload?.checked) autoUpload.click();
    document.querySelector('.nav-dest[data-tab="0"]').click();
    return true;
  })()`);
  await sleep(250);

  await evaluate(`document.getElementById('empty-create-event').click()`);
  await sleep(500);

  const editor = await evaluate(`({
    nameInput: Boolean(document.getElementById('ed-name')),
    saveButton: Boolean(document.getElementById('ed-save-btn')),
    form: Boolean(document.getElementById('ed-form'))
  })`);

  if (!editor.nameInput || !editor.saveButton || !editor.form) {
    throw new Error('Event editor did not open correctly.');
  }

  const mirrorSetting = await evaluate(`({
    enabled: document.getElementById('ed-mirror-preview')?.checked,
    modeDisabled: document.getElementById('ed-mirror-mode')?.disabled,
    mode: document.getElementById('ed-mirror-mode')?.value
  })`);
  if (!mirrorSetting.enabled || mirrorSetting.modeDisabled || mirrorSetting.mode !== 'auto') {
    throw new Error('Mirror camera setting did not render with its default value.');
  }

  await evaluate(`(() => {
    const input = document.getElementById('ed-name');
    input.value = 'Smoke Test Event';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('ed-save-btn').click();
    return true;
  })()`);
  await sleep(1200);

  const result = await evaluate(`({
    body: document.body?.innerText || '',
    eventNameVisible: (document.body?.innerText || '').includes('Smoke Test Event'),
    boothshell: Boolean(document.getElementById('booth-app'))
  })`);

  ws.close();

  if (!result.eventNameVisible) throw new Error('Event was not saved and opened in the event page.');
  if (exceptions.length) throw new Error(`Browser exceptions: ${exceptions.join(' | ')}`);

  console.log(JSON.stringify({ ok: true, startup, editor, result }, null, 2));
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
