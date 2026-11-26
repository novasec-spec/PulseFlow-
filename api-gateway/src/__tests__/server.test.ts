import test from 'node:test';
import assert from 'node:assert';
import app from '../server.js';
import http from 'node:http';

test('API Gateway health check', async () => {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, () => resolve()));
  const address = server.address() as import('node:net').AddressInfo;
  
  const res = await fetch(`http://localhost:${address.port}/health`);
  const data = await res.json() as any;

  assert.strictEqual(res.status, 200);
  assert.strictEqual(data.status, 'healthy');
  assert.strictEqual(data.service, 'api-gateway');

  await new Promise<void>((resolve) => server.close(() => resolve()));
});
