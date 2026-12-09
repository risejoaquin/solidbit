const args = process.argv.slice(2);

function arg(name) {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

const productionUrl = (arg('--url') || process.env.PRODUCTION_URL || '').replace(/\/$/, '');
const expectedCommit = arg('--commit') || process.env.EXPECTED_COMMIT_SHA || '';
const timeoutMs = Number(arg('--timeout-ms') || process.env.PRODUCTION_VERIFY_TIMEOUT_MS || 12 * 60 * 1000);
const pollMs = Number(process.env.PRODUCTION_VERIFY_POLL_MS || 5000);

if (!productionUrl) {
  console.error('PRODUCTION SMOKE: FAIL');
  console.error('Missing production URL. Use --url or PRODUCTION_URL.');
  process.exit(1);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getHealth() {
  const response = await fetch(`${productionUrl}/api/health`, { headers: { 'cache-control': 'no-cache' } });
  if (!response.ok) throw new Error(`Health returned ${response.status}`);
  return response.json();
}

async function waitForExpectedDeployment() {
  const deadline = Date.now() + timeoutMs;
  let last = 'no response';

  while (Date.now() < deadline) {
    try {
      const health = await getHealth();
      last = JSON.stringify(health);

      if (health.status !== 'ok' || health.service !== 'solidbit-landing') {
        throw new Error(`Unexpected health payload: ${last}`);
      }

      if (!expectedCommit || health.commitSha === expectedCommit) {
        console.log(`[PASS] Railway health${health.commitSha ? ` @ ${health.commitSha.slice(0, 12)}` : ''}`);
        return health;
      }

      console.log(`[WAIT] Railway still serves ${health.commitSha || 'unknown commit'}; expecting ${expectedCommit.slice(0, 12)}...`);
    } catch (error) {
      last = error instanceof Error ? error.message : String(error);
      console.log(`[WAIT] ${last}`);
    }
    await sleep(pollMs);
  }

  throw new Error(`Deployment verification timed out. Last health result: ${last}`);
}

async function run() {
  await waitForExpectedDeployment();

  const home = await fetch(`${productionUrl}/`, { headers: { 'cache-control': 'no-cache' } });
  const html = await home.text();
  if (!home.ok) throw new Error(`Landing returned ${home.status}`);

  const markers = ['SolidBit', 'ecommerce', 'landing pages', 'WhatsApp', 'Instagram', 'Facebook', 'CRM', 'SolidPOS'];
  for (const marker of markers) {
    if (!html.toLowerCase().includes(marker.toLowerCase())) throw new Error(`Landing is missing production marker: ${marker}`);
  }
  console.log('[PASS] Production landing contains company and services metadata');

  const invalidContact = await fetch(`${productionUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: '', email: 'invalid', message: 'short' }),
  });
  if (invalidContact.status !== 400) {
    throw new Error(`Invalid contact expected 400, received ${invalidContact.status}`);
  }
  console.log('[PASS] Production contact validation');

  const healthHeaders = await fetch(`${productionUrl}/api/health`);
  if (!healthHeaders.headers.get('content-security-policy')) {
    throw new Error('Helmet CSP header was not present on production health response.');
  }
  console.log('[PASS] Production security headers');

  console.log('SOLIDBIT PRODUCTION SMOKE: PASS');
}

run().catch((error) => {
  console.error('SOLIDBIT PRODUCTION SMOKE: FAIL');
  console.error(error);
  process.exitCode = 1;
});
