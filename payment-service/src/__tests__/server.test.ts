import test from 'node:test';
import assert from 'node:assert';
import app from '../server.js';
import http from 'node:http';

test('Payment Service health check', async () => {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, () => resolve()));
  const address = server.address() as import('node:net').AddressInfo;
  
  const res = await fetch(`http://localhost:${address.port}/health`);
  const data = await res.json() as any;

  assert.strictEqual(res.status, 200);
  assert.strictEqual(data.status, 'healthy');
  assert.strictEqual(data.service, 'payment-service');

  await new Promise<void>((resolve) => server.close(() => resolve()));
});

test('Payment Service create escrow intent', async () => {
  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, () => resolve()));
  const address = server.address() as import('node:net').AddressInfo;
  
  const res = await fetch(`http://localhost:${address.port}/create-escrow-intent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: 1000, currency: 'usd', shipmentId: 'ship_123' }),
  });
  const data = await res.json() as any;

  assert.strictEqual(res.status, 200);
  assert.strictEqual(data.success, true);
  assert.strictEqual(data.shipmentId, 'ship_123');
  assert.strictEqual(data.amount, 1000);

  await new Promise<void>((resolve) => server.close(() => resolve()));
});
