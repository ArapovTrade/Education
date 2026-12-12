import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../worker.js';

const origin = 'https://arapov.education';
const env = { ASSETS: { fetch: () => new Response(null, { status: 404 }) } };
const visit = (path, opts) => worker.fetch(new Request(origin + path, opts), env);

test('home and client shell URLs lead to the Ukrainian course and preserve parameters', async () => {
  for (const path of ['/', '/index.csr', '/index.csr/', '/index.csr.html']) {
    const response = await visit(path + '?lang=uk');
    assert.equal(response.status, 301);
    assert.equal(response.headers.get('Location'), origin + '/course-ua?lang=uk');
  }
});

test('legacy document addresses resolve to the correct offer in each language', async () => {
  for (const [file, target] of [
    ['dogovor_publichnoj_oferty_po_polzovaniyu_uslugami-arapov.pdf', '/ru/public-agreement'],
    ['dpo-arapov-navchannya.pdf', '/public-agreement-ua'],
    ['public-offer-agreement-arapov-education.pdf', '/en/public-agreement-en'],
  ]) {
    const response = await visit('/wp-content/uploads/2025/10/' + file);
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('Location'), origin + target);
  }
});

test('unknown pages return a genuine 404 with all three course links', async () => {
  const response = await visit('/missing');
  assert.equal(response.status, 404);
  assert.equal(response.headers.get('Location'), null);
  assert.match(response.headers.get('Content-Type'), /text\/html/);
  const html = await response.text();
  for (const route of ['/course-ua', '/ru/course', '/en/course-en']) {
    assert.ok(html.includes('href="' + route + '"'));
  }
  assert.equal((await visit('/missing', { method: 'HEAD' })).body, null);
  assert.match((await visit('/missing.png')).headers.get('Content-Type'), /text\/plain/);
});

test('worker passes through published assets without changes', async () => {
  const asset = new Response('ok');
  const response = await worker.fetch(new Request(origin + '/ru/course'), {
    ASSETS: { fetch: () => asset },
  });
  assert.equal(response, asset);
});
