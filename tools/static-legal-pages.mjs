// Prerendered legal documents are fully functional as ordinary HTML.
// Keep Angular's application and route bundles for the interactive course and
// SPA transitions from it; only remove hydration for direct document visits.
import {readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {JSDOM} from 'jsdom';

export const LEGAL_ROUTES = [
  'ru/privacy-policy','en/privacy-policy-en','privacy-policy-ua',
  'ru/disclaimer-ru','en/disclaimer-en','disclaimer-ua',
  'ru/public-agreement','en/public-agreement-en','public-agreement-ua',
  'ru/legal-info','en/legal-info','legal-info-ua',
];

const menuRuntime = `(()=>{for(const menu of document.querySelectorAll('details.lang-switcher')){
const closeOutside=e=>{if(menu.open&&!menu.contains(e.target))menu.open=false};
document.addEventListener('focusin',closeOutside);document.addEventListener('click',closeOutside);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary')?.focus()}});
menu.addEventListener('click',e=>{if(e.target.closest('a[href]'))menu.open=false});
}
const hash=location.hash;if(hash&&performance.getEntriesByType('navigation')[0]?.type==='navigate'){
const section=document.getElementById(hash.slice(1));
if(section)document.fonts?.ready.then(()=>{if(location.hash!==hash||!section.isConnected)return;const top=section.getBoundingClientRect().top,offset=parseFloat(getComputedStyle(section).scrollMarginTop)||0;if(Math.abs(top-offset)>1&&(window.scrollY===0||Math.abs(top-offset)<180))section.scrollIntoView({block:'start',behavior:'instant'})});
}})();`;

export function staticLegalHtml(html) {
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const main = [...doc.querySelectorAll('script[src][type=module]')].filter(s=>/^\/(?:main)-[A-Z0-9]{8}\.js$/.test(s.getAttribute('src')));
  const preload = [...doc.querySelectorAll('link[rel=modulepreload]')];
  const menu = doc.querySelector('details.lang-switcher');
  if(main.length!==1 || !menu || menu.querySelectorAll('a[href]').length!==2 || !doc.querySelector('h1') || !preload.length ||
     !doc.getElementById('ng-state') || !doc.getElementById('ng-event-dispatch-contract') ||
     doc.querySelector('iframe, form, input, textarea, select, button, video, audio, canvas'))
    throw new Error('Document no longer matches the static legal contract');
  // Fail closed on future Angular interactions that cannot be supplied by hrefs.
  for(const el of doc.querySelectorAll('[jsaction]')){
    if(el.tagName!=='A' || !el.getAttribute('href') || el.getAttribute('jsaction')!=='click:;')
      throw new Error('Non-native document interaction: '+el.tagName);
  }
  if(preload.some(el=>!/^\/chunk-[A-Z0-9]{8}\.js$/.test(el.getAttribute('href'))))throw new Error('Unexpected module preload');
  const removed = [
    ...main,
    ...preload,
    doc.getElementById('ng-state'),
    doc.getElementById('ng-event-dispatch-contract'),
    ...[...doc.querySelectorAll('script:not([src]):not([id])')].filter(s=>s.textContent.startsWith('window.__jsaction_bootstrap(document.body,'))
  ];
  if(removed.length!==main.length+preload.length+3)throw new Error('Unexpected Angular event replay scripts');
  // Use the original serialization, retaining every other byte of the document.
  let out=html;
  for(const node of removed){
    const tag=node.outerHTML;
    if(!out.includes(tag))throw new Error('Unexpected prerender tag serialization: '+node.tagName);
    out=out.replace(tag,'');
  }
  out=out.replace('</body>', '<script id="legal-native-runtime">'+menuRuntime+'</script></body>');
  dom.window.close();
  return out;
}

export async function optimizeStaticLegalPages(directory) {
  const results=[];
  for(const route of LEGAL_ROUTES){
    const file=join(directory,route,'index.html');
    const html=await readFile(file,'utf8');
    const output=staticLegalHtml(html);
    await writeFile(file,output);
    results.push({route,before:Buffer.byteLength(html),after:Buffer.byteLength(output)});
  }
  return results;
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const rows=await optimizeStaticLegalPages(process.argv[2] ?? 'dist/arapov-education/browser');
  console.log('Static legal direct loads:', rows.length, 'pages; HTML bytes',rows.reduce((a,r)=>a+r.before,0),'->',rows.reduce((a,r)=>a+r.after,0));
}
