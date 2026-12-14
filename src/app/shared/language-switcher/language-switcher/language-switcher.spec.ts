import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { LanguageSwitcher } from './language-switcher';

describe('Language switcher', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'ru/legal-info', component: LanguageSwitcher },
          { path: 'en/legal-info', component: LanguageSwitcher },
          { path: 'legal-info-ua', component: LanguageSwitcher },
        ]),
      ],
    });
  });

  it('links to the other translations when the same page component serves all locales', async () => {
    const harness = await RouterTestingHarness.create('/ru/legal-info?source=course#terms');
    const links = () =>
      Array.from(harness.routeNativeElement!.querySelectorAll('a'), (a) => [
        a.hreflang,
        a.getAttribute('href'),
      ]);

    expect(links()).toEqual([
      ['en', '/en/legal-info'],
      ['uk', '/legal-info-ua'],
    ]);
    await harness.navigateByUrl('/legal-info-ua');
    expect(harness.routeNativeElement!.querySelector('summary')?.textContent?.trim()).toBe('UA');
    expect(links()).toEqual([
      ['ru', '/ru/legal-info'],
      ['en', '/en/legal-info'],
    ]);
  });

  it('dismisses the open list on outside click, focus change or Escape', async () => {
    const harness = await RouterTestingHarness.create('/en/legal-info');
    const menu = harness.routeNativeElement!.querySelector('details')!;
    const summary = menu.querySelector('summary')!;
    // Exercise immediate input before the browser dispatches the queued toggle event.
    menu.open = true;
    document.body.click();
    expect(menu.open).toBe(false);
    menu.open = true;
    document.body.dispatchEvent(new Event('focusin', { bubbles: true }));
    expect(menu.open).toBe(false);
    menu.open = true;
    menu.querySelector('a')!.focus();
    expect(menu.open).toBe(true);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(menu.open).toBe(false);
    expect(document.activeElement).toBe(summary);
  });
});
