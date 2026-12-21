import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { SEO_CONTENT } from './core/config/seo-content';

const config = (selector: string) =>
  document.head.querySelector<HTMLMetaElement>(selector)?.content;

describe('Published pages', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes)] }));

  for (const locale of ['ua', 'ru', 'en'] as const) {
    it(
      'navigates the course and clears stale metadata on all documents for ' + locale,
      async () => {
        const harness = await RouterTestingHarness.create();
        const course = SEO_CONTENT.course[locale];
        const landing = new URL(course.canonical);
        for (const group of ['agreement', 'privacyPolicy', 'disclaimer', 'legalInfo'] as const) {
          await harness.navigateByUrl(landing.pathname);
          const root = harness.routeNativeElement!;
          expect(root.querySelectorAll('main h1')).toHaveLength(1);
          expect(root.querySelectorAll('details.faq-item > summary')).toHaveLength(8);
          expect(root.querySelectorAll('.faq-a p')).toHaveLength(8);
          expect(root.querySelectorAll('.workshop-result p strong')).toHaveLength(2);
          expect(root.querySelectorAll('a.video-cover[href]')).toHaveLength(4);
          expect(root.querySelector('iframe')).toBeNull();
          expect(root.querySelector('.course-portrait img[srcset][sizes][fetchpriority="high"]')).toBeTruthy();
          expect(root.querySelectorAll('.video-cover img[srcset][loading="lazy"]')).toHaveLength(4);
          expect(
            root.querySelectorAll('a[href^="https://secure.wayforpay.com/button/"]'),
          ).toHaveLength(3);
          expect(root.querySelectorAll('app-chat-widget [aria-label]')).toHaveLength(3);
          const sections = root.querySelectorAll<HTMLAnchorElement>(
            'main a[href*="#"], nav a[href*="#"]',
          );
          expect(sections).toHaveLength(7);
          for (const a of Array.from(sections)) {
            expect(a.pathname).toEqual(landing.pathname);
            expect(root.querySelector(a.hash)).toBeTruthy();
          }
          const schema = document.getElementById('structured-data')!;
          const lessons = Array.from(root.querySelectorAll('.curriculum-lesson'), (lesson) => ({
            '@type': 'Syllabus',
            name: lesson.querySelector('summary span:nth-child(2)')!.textContent!.trim(),
            description: lesson.querySelector('p')!.textContent!.trim(),
          }));
          expect(lessons).toHaveLength(6);
          const graph = JSON.parse(schema.textContent!)['@graph'];
          const title = (selector: string) =>
            root.querySelector(selector)!.textContent!.replace(/\s+/g, ' ').trim();
          const courseId = course.canonical + '#course';
          const pageId = course.canonical + '#webpage';
          expect(graph).toContainEqual(
            expect.objectContaining({
              '@type': 'WebPage',
              '@id': pageId,
              mainEntity: { '@id': courseId },
              inLanguage: course.htmlLang,
            }),
          );
          expect(graph).toContainEqual(
            expect.objectContaining({
              '@type': 'Course',
              '@id': courseId,
              name: title('main h1'),
              mainEntityOfPage: { '@id': pageId },
              inLanguage: course.htmlLang,
              author: {
                '@type': 'Person',
                '@id': 'https://arapovtrade.com/#person',
                name: title('#course-author-title'),
                url: 'https://arapovtrade.com/' + course.htmlLang.split('-')[0],
              },
              url: course.canonical,
              syllabusSections: lessons,
            }),
          );
          const doc = SEO_CONTENT[group][locale];
          await harness.navigateByUrl(new URL(doc.canonical).pathname);
          const page = harness.routeNativeElement!;
          expect(page.querySelectorAll('main h1')).toHaveLength(1);
          expect(page.querySelector<HTMLDetailsElement>('app-language-switcher details')?.open).toBe(false);
          expect(page.querySelectorAll('#language-options a[href]')).toHaveLength(2);
          expect(document.getElementById('structured-data')).toBeNull();
          expect(document.documentElement.lang).toBe(doc.htmlLang);
          expect(document.title).toBe(doc.title);
          expect(document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href).toBe(
            doc.canonical,
          );
          expect(document.head.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(4);
          expect(config('meta[property="og:image"]')).toBe(doc.ogImage.url);
          expect(config('meta[property="og:updated_time"]')).toBe(doc.modifiedTime);
          expect(config('meta[name="twitter:data1"]')).toBe(doc.readingTime);
          if (group === 'agreement') {
            expect(page.querySelector('#s7')).toBeTruthy();
            expect(page.querySelector('#s11')).toBeTruthy();
          }
        }
      },
    );
  }
});
