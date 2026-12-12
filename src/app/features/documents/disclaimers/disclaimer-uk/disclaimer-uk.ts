import { Component, OnInit, inject } from '@angular/core';
import { Seoserv } from '../../../../core/services/seoserv';
import { SEO_CONTENT } from '../../../../core/config/seo-content';
import { Router } from '@angular/router';
import { LanguageSwitcher } from '../../../../shared/language-switcher/language-switcher/language-switcher';

@Component({
  selector: 'app-disclaimer-uk',
  imports: [LanguageSwitcher],
  templateUrl: './disclaimer-uk.html',
  styleUrl: './disclaimer-uk.css',
})
export class DisclaimerUk {
  constructor(private router: Router) {}

  private seo = inject(Seoserv);

  ngOnInit(): void {
    this.seo.set(SEO_CONTENT.disclaimer.ua);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
