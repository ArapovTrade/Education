import { Component, OnInit, inject } from '@angular/core';
import { Seoserv } from '../../../../core/services/seoserv';
import { SEO_CONTENT } from '../../../../core/config/seo-content';
import { Router } from '@angular/router';
import { LanguageSwitcher } from '../../../../shared/language-switcher/language-switcher/language-switcher';

@Component({
  selector: 'app-public-agriment-uk',
  imports: [LanguageSwitcher],
  templateUrl: './public-agriment-uk.html',
  styleUrl: './public-agriment-uk.css',
})
export class PublicAgrimentUk {
  constructor(private router: Router) {}

  private seo = inject(Seoserv);

  ngOnInit(): void {
    this.seo.set(SEO_CONTENT.agreement.ua);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
