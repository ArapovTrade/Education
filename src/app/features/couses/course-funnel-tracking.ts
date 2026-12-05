import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

type CoursePlan = 'all' | 'recorded' | 'group' | 'individual';

type AnalyticsWindow = Window & {
  AhrefsAnalytics?: {
    sendEvent: (
      name: string,
      options: { props: { action: 'view'; plan: CoursePlan } },
    ) => void;
  };
};

@Directive({ selector: '[courseFunnelTracking]' })
export class CourseFunnelTracking {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.observePlans());
  }

  private observePlans(): void {
    if (typeof IntersectionObserver !== 'function') return;

    const pending = new Set<CoursePlan>();
    let pricingSeen = false;

    const reportViews = () => {
      const analytics = (window as AnalyticsWindow).AhrefsAnalytics;
      if (!analytics) return;

      for (const plan of pending) {
        analytics.sendEvent('course_funnel', { props: { action: 'view', plan } });
        pending.delete(plan);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.25) continue;

          const plan = entry.target.getAttribute('data-course-plan');
          if (plan !== 'recorded' && plan !== 'group' && plan !== 'individual') continue;

          observer.unobserve(entry.target);
          if (!pricingSeen) {
            pricingSeen = true;
            pending.add('all');
          }
          pending.add(plan);
        }
        reportViews();
      },
      { threshold: 0.25 },
    );

    for (const card of this.host.nativeElement.querySelectorAll('[data-course-plan]')) {
      observer.observe(card);
    }

    const analyticsScript = document.querySelector('script[src="https://analytics.ahrefs.com/analytics.js"]');
    analyticsScript?.addEventListener('load', reportViews, { once: true });
    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      analyticsScript?.removeEventListener('load', reportViews);
    });
  }
}
