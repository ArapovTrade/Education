import { DOCUMENT, ViewportScroller } from '@angular/common';
import { afterNextRender, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    const doc = inject(DOCUMENT);
    const scroller = inject(ViewportScroller);
    // Match the CSS offset used by direct links when Angular changes the fragment.
    scroller.setOffset(() => {
      const target = doc.getElementById(doc.location.hash.slice(1));
      return [0, target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0];
    });

    // The browser can align a prerendered fragment before the final fonts settle.
    afterNextRender(async () => {
      const hash = doc.location.hash;
      if (!hash) return;
      const section = doc.getElementById(hash.slice(1));
      if (!section) return;
      await doc.fonts?.ready;
      if (doc.location.hash !== hash || !section.isConnected) return;
      const top = section.getBoundingClientRect().top;
      const offset = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      if (Math.abs(top - offset) > 1 && (window.scrollY === 0 || Math.abs(top - offset) < 180)) {
        section.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    });
  }
}
