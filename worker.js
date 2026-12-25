// Existing WayForPay buttons link to these legacy PDF addresses.
const offerRedirects = new Map([
  [
    '/wp-content/uploads/2025/10/dogovor_publichnoj_oferty_po_polzovaniyu_uslugami-arapov.pdf',
    '/ru/public-agreement',
  ],
  ['/wp-content/uploads/2025/10/dpo-arapov-navchannya.pdf', '/public-agreement-ua'],
  [
    '/wp-content/uploads/2025/10/public-offer-agreement-arapov-education.pdf',
    '/en/public-agreement-en',
  ],
]);

// Exact predecessors documented by Google Search Console. Do not redirect
// unrelated paths (such as Apple association files or unknown WordPress pages).
const legacyPages = new Map([
  ['/ru', '/ru/course'],
  ['/en', '/en/course-en'],
  ['/course', '/course-ua'],
  ['/public-offer-ru', '/ru/public-agreement'],
  ['/ru/public-offer-ru', '/ru/public-agreement'],
  ['/ua/public-agreement-ua', '/public-agreement-ua'],
  ['/ua/disclaimer-ua', '/disclaimer-ua'],
  // Exact legacy routes observed in Cloudflare AI Crawl Control.
  ['/ua', '/course-ua'],
  ['/ua/course-ua', '/course-ua'],
  ['/sitemap_index.xml', '/sitemap.xml'],
  ['/sitemap.txt', '/sitemap.xml'],
  ['/sitemaps.xml', '/sitemap.xml'],
]);

const canonicalPages = new Set([
  '/ru/course', '/en/course-en', '/course-ua',
  '/ru/privacy-policy', '/en/privacy-policy-en', '/privacy-policy-ua',
  '/ru/disclaimer-ru', '/en/disclaimer-en', '/disclaimer-ua',
  '/ru/public-agreement', '/en/public-agreement-en', '/public-agreement-ua',
  '/ru/legal-info', '/en/legal-info', '/legal-info-ua',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const offerPath = offerRedirects.get(url.pathname);
    if (offerPath) {
      url.pathname = offerPath;
      return Response.redirect(url.toString(), 302);
    }

    if (['/', '/index.csr', '/index.csr/', '/index.csr.html'].includes(url.pathname)) {
      url.pathname = '/course-ua';
      return Response.redirect(url.toString(), 301);
    }

    // Only normalize public GET/HEAD navigations, and preserve parameters.
    if (request.method === 'GET' || request.method === 'HEAD') {
      const withoutSlash = url.pathname.length > 1 && url.pathname.endsWith('/')
        ? url.pathname.slice(0, -1) : url.pathname;
      const target = legacyPages.get(withoutSlash);
      if (target || (withoutSlash !== url.pathname && canonicalPages.has(withoutSlash))) {
        url.pathname = target ?? withoutSlash;
        return Response.redirect(url.toString(), 301);
      }
    }

    const assetResponse = await env.ASSETS.fetch(request);

    if (assetResponse.status !== 404) {
      return assetResponse;
    }

    // /index.html redirects to / under drop-trailing-slash and has no body.
    // Keep resource misses separate from an HTML navigation.
    const html =
      request.headers.get('Accept')?.includes('text/html') ||
      !url.pathname.split('/').pop().includes('.');
    const body = html ? notFound : 'Not found';
    return new Response(request.method === 'HEAD' ? null : body, {
      status: 404,
      headers: {
        'Content-Type': html ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex',
        'Cache-Control': 'no-store',
      },
    });
  },
};

const notFound = `<!doctype html>
<html lang="uk">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>404 — Arapov Education</title>
  <style>
    body { margin: 0; padding: 8vh 6vw; background: #eef7fd; color: #0c2034; font: 1.1rem/1.5 system-ui, sans-serif; }
    main { max-width: 32rem; margin: auto; background: white; border-radius: 1rem; padding: clamp(1rem, 5vw, 2.5rem); }
    h1 { margin: .35em 0; font-size: clamp(1.4rem, 5vw, 2rem); }
    a { display: block; padding: .75rem 0; color: #075e82; }
  </style>
</head>
<body>
  <main>
    <strong>Arapov Education · 404</strong>
    <h1>Сторінку не знайдено</h1>
    <a href="/course-ua">Перейти до курсу українською</a>
    <a href="/ru/course" lang="ru">Перейти к курсу на русском</a>
    <a href="/en/course-en" lang="en">View the course in English</a>
  </main>
</body>
</html>`;
