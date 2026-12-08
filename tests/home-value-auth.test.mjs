import test from 'node:test';
import assert from 'node:assert/strict';
import gate, { isAuthorized, config } from '../netlify/edge-functions/home-value-auth.ts';

const basic = (value) => `Basic ${Buffer.from(value).toString('base64')}`;
const call = (headers = {}) =>
  gate(new Request('https://example.com/home-value', { headers }), { next: async () => new Response('page', { status: 200 }) });

test('the gate asks for Basic authentication when there is none, or when it is wrong', async () => {
  for (const headers of [{}, { authorization: basic('test:wrong') }, { authorization: basic('other:test') }, { authorization: 'Bearer abc' }, { authorization: 'Basic %%%' }]) {
    const res = await call(headers);
    assert.equal(res.status, 401);
    assert.match(res.headers.get('www-authenticate'), /^Basic realm=/);
    assert.equal(res.headers.get('cache-control'), 'no-store');
  }
});

test('the gate lets the request through with the test ID and password', async () => {
  const res = await call({ authorization: basic('test:test') });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), 'page');
  assert.equal(isAuthorized(basic('test:test')), true);
  assert.equal(isAuthorized(null), false);
});

test('the gate covers only /home-value and its photos, never another LP, the form endpoint or the legal pages', () => {
  assert.deepEqual(config.path, ['/home-value', '/home-value/', '/home-value.html', '/images/home-value/*']);
  for (const path of config.path) assert.match(path, /^\/(images\/)?home-value/);
});
