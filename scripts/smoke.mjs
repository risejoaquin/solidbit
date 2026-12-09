import { spawn } from 'node:child_process';

const PORT = 4177;
const baseUrl = `http://127.0.0.1:${PORT}`;
const server = spawn(process.execPath, ['dist/server.cjs'], {
  env: { ...process.env, NODE_ENV: 'production', PORT: String(PORT) },
  stdio: ['ignore', 'pipe', 'pipe'],
});

let stderr = '';
server.stderr.on('data', (chunk) => { stderr += String(chunk); });

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForHealth() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return response;
    } catch {}
    await wait(250);
  }
  throw new Error(`Server did not become healthy. ${stderr}`);
}

async function run() {
  try {
    const health = await waitForHealth();
    const healthBody = await health.json();
    if (healthBody.status !== 'ok' || healthBody.service !== 'solidbit-landing') {
      throw new Error(`Unexpected health payload: ${JSON.stringify(healthBody)}`);
    }
    console.log('[PASS] GET /api/health');

    const invalidContact = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', email: 'invalid', message: 'short' }),
    });
    if (invalidContact.status !== 400) {
      throw new Error(`Invalid contact payload expected 400, received ${invalidContact.status}`);
    }
    console.log('[PASS] POST /api/contact rejects invalid payload');

    const home = await fetch(`${baseUrl}/`);
    const html = await home.text();
    if (!home.ok) {
      throw new Error(`Landing expected 200, received ${home.status}`);
    }
    for (const marker of ['SolidBit', 'ecommerce', 'landing pages', 'WhatsApp', 'Instagram', 'Facebook', 'CRM', 'SolidPOS']) {
      if (!html.toLowerCase().includes(marker.toLowerCase())) throw new Error(`Landing is missing marker: ${marker}`);
    }
    console.log('[PASS] GET / serves company + services metadata');

    for (const asset of ['/server.cjs', '/server.cjs.map']) {
      const response = await fetch(baseUrl + asset);
      if (!response.headers.get('content-type')?.includes('text/html')) {
        throw new Error('Server build artifact is publicly accessible: ' + asset);
      }
    }
    if (!health.headers.get('content-security-policy')) throw new Error('Missing CSP header');
    console.log('[PASS] Server artifacts are outside public assets; CSP present');
    console.log('SOLIDBIT LANDING SMOKE: PASS');
  } finally {
    server.kill('SIGTERM');
  }
}

run().catch((error) => {
  console.error('SOLIDBIT LANDING SMOKE: FAIL');
  console.error(error);
  server.kill('SIGTERM');
  process.exitCode = 1;
});
