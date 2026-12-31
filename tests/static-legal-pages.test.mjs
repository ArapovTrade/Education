import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { staticLegalHtml, LEGAL_ROUTES } from '../tools/static-legal-pages.mjs';

const fixture = `<!doctype html><html><head><title>Title</title><link rel="canonical" href="https://arapov.education/ru/legal-info"><script type="application/ld+json" id="schema">{}</script><script src="https://analytics.ahrefs.com/analytics.js" async=""></script><link rel="modulepreload" href="/chunk-ABCD1234.js"></head><body><script type="text/javascript" id="ng-event-dispatch-contract">contract</script><script>window.__jsaction_bootstrap(document.body,"ng",["click"],[]);</script><h1>Title</h1><details class="lang-switcher"><summary>RU</summary><a href="/legal-info-ua" jsaction="click:;">UA</a><a href="/en/legal-info" jsaction="click:;">EN</a></details><a href="/ru/course" jsaction="click:;">Course</a><p>Legal text.</p><script src="/main-ABCDEFGH.js" type="module"></script><script id="ng-state" type="application/json">{}</script></body></html>`;

test('only twelve canonical legal pages are eligible',()=>{assert.equal(new Set(LEGAL_ROUTES).size,12);assert.ok(LEGAL_ROUTES.every(x=>!x.includes('course')));});
test('static documents retain text, links, schemas, analytics and native disclosure',()=>{
  const result=staticLegalHtml(fixture), a=new JSDOM(fixture), b=new JSDOM(result);
  for(const selector of ['h1','p','details','link[rel=canonical]','#schema','script[src^="https://"]'])
    assert.equal(a.window.document.querySelector(selector).outerHTML,b.window.document.querySelector(selector).outerHTML);
  assert.equal(b.window.document.querySelectorAll('link[rel=modulepreload],script[src^="/main-"],#ng-state,#ng-event-dispatch-contract').length,0);
  assert.ok(b.window.document.getElementById('legal-native-runtime'));
  a.window.close();b.window.close();
});
test('unexpected interactive widgets and non-native event bindings fail closed',()=>{
  for(const fragment of ['<button>Click</button>','<form><input></form>','<div jsaction="click:;">X</div>','<a jsaction="click:;">X</a>','<a href="/" jsaction="mouseover:;">X</a>']){
    assert.throws(()=>staticLegalHtml(fixture.replace('</body>',fragment+'</body>')));
  }
});

test('cache overrides are scoped to bundle patterns and fonts, never HTML or manifests',async()=>{
  const fs=await import('node:fs/promises');
  const contents=await fs.readFile(new URL('../public/_headers',import.meta.url),'utf8');
  const paths=contents.split('\n').filter(x=>x.startsWith('/'));
  assert.deepEqual(paths,[
    '/main-*.js','/chunk-*.js','/polyfills-*.js','/styles-*.css',
    '/assets/fonts/google-webfonts/inter/*.woff2',
    '/assets/fonts/google-webfonts/nunitosans/*.woff2',
    '/assets/fonts/google-webfonts/russoone/*.woff2',
  ]);
  assert.equal(contents.match(/immutable/g)?.length,4);
  assert.equal(contents.match(/604800/g)?.length,3);
});
