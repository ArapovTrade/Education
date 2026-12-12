import { Component, OnInit, inject } from '@angular/core';
import { Seoserv } from '../../../../core/services/seoserv';
import { SEO_CONTENT } from '../../../../core/config/seo-content';
import { Router } from '@angular/router';
import { LanguageSwitcher } from '../../../../shared/language-switcher/language-switcher/language-switcher';

@Component({
  selector: 'app-privacy-policy-ru',
  imports: [LanguageSwitcher],
  templateUrl: './privacy-policy-ru.html',
  styleUrl: './privacy-policy-ru.css',
})
export class PrivacyPolicyRu {
  constructor(private router: Router) {}

  private seo = inject(Seoserv);

  ngOnInit(): void {
    this.seo.set(SEO_CONTENT.privacyPolicy.ru);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
