import { Component, HostListener, ElementRef, inject, input } from '@angular/core';

@Component({
  selector: 'app-chat-widget',
  imports: [],
  templateUrl: './chat-widget.html',
  styleUrl: './chat-widget.css',
})
export class ChatWidget {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly language = input.required<'ru' | 'uk' | 'en'>();
  readonly labels = {
    ru: ['Открыть контакты', 'Закрыть контакты'],
    uk: ['Відкрити контакти', 'Закрити контакти'],
    en: ['Open contact options', 'Close contact options'],
  };
  isOpen = false;

  whatsappUrl = 'https://wa.me/+380502933075';
  telegramUrl = 'https://t.me/+380502933075';

  toggle(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      requestAnimationFrame(() => {
        if (this.isOpen)
          this.host.nativeElement.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
      });
    }
  }

  @HostListener('document:keydown.escape')
  close(): void {
    if (!this.isOpen) return;
    this.isOpen = false;
    this.host.nativeElement.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
  }

  @HostListener('document:click', ['$event.target'])
  @HostListener('document:focusin', ['$event.target'])
  onOutside(target: EventTarget | null): void {
    if (this.isOpen && target instanceof Node && !this.host.nativeElement.contains(target))
      this.isOpen = false;
  }
}
