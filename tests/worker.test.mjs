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

test('documented old URLs and canonical trailing slashes redirect directly and preserve queries', async () => {
  const pairs = [
    ['/ru', '/ru/course'], ['/ru/', '/ru/course'],
    ['/en', '/en/course-en'], ['/en/', '/en/course-en'],
    ['/course', '/course-ua'], ['/course/', '/course-ua'],
    ['/public-offer-ru/', '/ru/public-agreement'],
    ['/ru/public-offer-ru/', '/ru/public-agreement'],
    ['/ua/public-agreement-ua', '/public-agreement-ua'],
    ['/ua/disclaimer-ua/', '/disclaimer-ua'],
    ['/ru/course/', '/ru/course'],
    ['/en/course-en/', '/en/course-en'],
    ['/course-ua/', '/course-ua'],
    ['/ru/legal-info/', '/ru/legal-info'],
  ];
  for (const [old, target] of pairs) {
    for (const method of ['GET', 'HEAD']) {
      const response = await visit(old + '?test=1', { method });
      assert.equal(response.status, 301, old);
      assert.equal(response.headers.get('Location'), origin + target + '?test=1', old);
    }
  }
});

test('unknown Apple and WordPress endpoints preserve real 404s', async () => {
  for (const path of [
    '/apple-app-site-association', '/.well-known/apple-app-site-association',
    '/elementor-5174/', '/ru/not-real/', '/en/unknown.js',
  ]) {
    const response = await visit(path);
    assert.equal(response.status, 404, path);
    assert.equal(response.headers.get('Location'), null);
  }
});

test('exact former sitemap and Ukrainian course routes from Cloudflare resolve permanently', async () => {
  for (const [path, target] of [
    ['/sitemap_index.xml', '/sitemap.xml'],
    ['/sitemap.txt', '/sitemap.xml'],
    ['/sitemaps.xml', '/sitemap.xml'],
    ['/ua', '/course-ua'], ['/ua/', '/course-ua'],
    ['/ua/course-ua', '/course-ua'], ['/ua/course-ua/', '/course-ua'],
  ]) {
    for (const method of ['GET', 'HEAD']) {
      const result = await visit(path + '?ref=a', { method });
      assert.equal(result.status, 301, path);
      assert.equal(result.headers.get('Location'), origin + target + '?ref=a', path);
    }
  }
});

test('unrelated former workshop and security probes are not redirected', async () => {
  for (const path of [
    '/reg-workshop/', '/ua/thanks-workshop-ua/', '/bonus-guide/',
    '/main-HQX6YMNU.js', '/wp-content/uploads/2025/10/dsc_8631-1-scaled.jpg',
    '/.env.test', '/.git/config', '/backup.sql.gz', '/wp-config.php',
    '/sitemap_nonexistent.xml',
  ]) {
    const result = await visit(path);
    assert.equal(result.status, 404, path);
    assert.equal(result.headers.get('Location'), null);
  }
});
