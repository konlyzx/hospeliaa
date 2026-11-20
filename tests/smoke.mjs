import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';

const port = 3100 + Math.floor(Math.random() * 500);
const base = process.env.TEST_BASE_URL || `http://127.0.0.1:${port}`;
const server = process.env.TEST_BASE_URL ? null : spawn('pnpm', ['exec', 'next', 'dev', '--hostname', '127.0.0.1', '--port', String(port)], {
  stdio: 'ignore',
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
});

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server && server.exitCode !== null) throw new Error('Next.js exited before becoming ready');
    try {
      const response = await fetch(`${base}/robots.txt`, { signal: AbortSignal.timeout(2000) });
      if (response.ok) return;
    } catch {}
    await delay(500);
  }
  throw new Error('Next.js did not become ready');
}

try {
  await waitForServer();
  const unknown = await fetch(`${base}/ruta-que-no-existe-12345`, { signal: AbortSignal.timeout(15000) });
  assert.equal(unknown.status, 404, 'unknown pages must return 404');

  const lead = await fetch(`${base}/api/wasi/client`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: 'invalid@example.com' }),
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(lead.status, 400, 'incomplete leads must be rejected before reaching CRM');
  assert.match(lead.headers.get('cache-control') ?? '', /no-store/);
  console.log('Smoke tests passed: unknown route and invalid lead');
} finally {
  server?.kill('SIGTERM');
}
