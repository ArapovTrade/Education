import { Component, OnInit, inject } from '@angular/core';
import { Seoserv } from '../../../../core/services/seoserv';
import { SEO_CONTENT } from '../../../../core/config/seo-content';
import { Router } from '@angular/router';
import { LanguageSwitcher } from '../../../../shared/language-switcher/language-switcher/language-switcher';

@Component({
  selector: 'app-public-agriment-ru',
  imports: [LanguageSwitcher],
  templateUrl: './public-agriment-ru.html',
  styleUrl: './public-agriment-ru.css',
})
export class PublicAgrimentRu implements OnInit {
  constructor(private router: Router) {}

  private seo = inject(Seoserv);

  ngOnInit(): void {
    this.seo.set(SEO_CONTENT.agreement.ru);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
