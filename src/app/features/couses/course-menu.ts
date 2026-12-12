import { Directive, ElementRef, HostListener, inject, signal } from '@angular/core';

@Directive({ selector: '[courseMenu]', exportAs: 'courseMenu' })
export class CourseMenu {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly open = signal(false);

  toggle(): void {
    this.open.update((value) => !value);
    if (this.open()) {
      requestAnimationFrame(() => {
        if (this.open()) this.host.nativeElement.querySelector<HTMLElement>('nav a')?.focus();
      });
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.host.nativeElement.querySelector<HTMLElement>('#burgerBtn')?.focus();
  }

  @HostListener('document:click', ['$event.target'])
  onClick(target: EventTarget | null): void {
    if (!this.open() || !(target instanceof Element)) return;
    if (!target.closest('#burgerBtn')) this.open.set(false);
  }

  @HostListener('document:focusin', ['$event.target'])
  onFocus(target: EventTarget | null): void {
    if (!this.open() || !(target instanceof Element)) return;
    if (!target.closest('#course-navigation, #burgerBtn')) this.open.set(false);
  }
}
