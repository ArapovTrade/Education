import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

const LANGUAGES = [
  { code: 'ru', tag: 'ru', label: 'RU', name: 'Язык' },
  { code: 'en', tag: 'en', label: 'EN', name: 'Language' },
  { code: 'ua', tag: 'uk', label: 'UA', name: 'Мова' },
] as const;

type PageRouteGroup = Record<(typeof LANGUAGES)[number]['code'], string>;

const PAGE_GROUPS: PageRouteGroup[] = [
  { ru: 'ru/course', en: 'en/course-en', ua: 'course-ua' },
  { ru: 'ru/disclaimer-ru', en: 'en/disclaimer-en', ua: 'disclaimer-ua' },
  { ru: 'ru/privacy-policy', en: 'en/privacy-policy-en', ua: 'privacy-policy-ua' },
  { ru: 'ru/public-agreement', en: 'en/public-agreement-en', ua: 'public-agreement-ua' },
  { ru: 'ru/legal-info', en: 'en/legal-info', ua: 'legal-info-ua' },
];

@Component({
  selector: 'app-language-switcher',
  imports: [RouterLink],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css',
})
export class LanguageSwitcher {
  // Each translation has its own static route, even when the page component is shared.
  private readonly path = inject(ActivatedRoute).snapshot.routeConfig?.path ?? '';
  private readonly group =
    PAGE_GROUPS.find((page) => Object.values(page).includes(this.path)) ?? PAGE_GROUPS[0];
  protected readonly current =
    LANGUAGES.find((lang) => this.group[lang.code] === this.path) ?? LANGUAGES[0];
  protected readonly alternatives = LANGUAGES.filter((lang) => lang !== this.current).map((lang) => ({
    ...lang,
    route: '/' + this.group[lang.code],
  }));

  private readonly menu = viewChild.required<ElementRef<HTMLDetailsElement>>('menu');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const menu = this.menu().nativeElement;
      const doc = menu.ownerDocument;
      const closeOutside = (event: Event) => {
        if (!menu.contains(event.target as Node)) menu.open = false;
      };
      const onKey = (event: KeyboardEvent) => {
        if (event.key !== 'Escape' || !menu.open) return;
        menu.open = false;
        menu.querySelector('summary')?.focus();
      };

      // Only listen globally while open. The user may have opened it before hydration.
      let listeners: AbortController | undefined;
      const onToggle = () => {
        listeners?.abort();
        if (!menu.open) return;
        listeners = new AbortController();
        const options = { signal: listeners.signal };
        doc.addEventListener('focusin', closeOutside, options);
        doc.addEventListener('click', closeOutside, options);
        doc.addEventListener('keydown', onKey, options);
      };
      menu.addEventListener('toggle', onToggle);
      onToggle();
      destroyRef.onDestroy(() => {
        menu.removeEventListener('toggle', onToggle);
        listeners?.abort();
      });
    });
  }
}
