import { Component, OnInit, inject } from '@angular/core';
import { Seoserv } from '../../../../core/services/seoserv';
import { SEO_CONTENT } from '../../../../core/config/seo-content';
import { Router } from '@angular/router';
import { LanguageSwitcher } from '../../../../shared/language-switcher/language-switcher/language-switcher';

@Component({
  selector: 'app-privacy-policy-en',
  imports: [LanguageSwitcher],
  templateUrl: './privacy-policy-en.html',
  styleUrl: './privacy-policy-en.css',
})
export class PrivacyPolicyEn {
  constructor(private router: Router) {}

  private seo = inject(Seoserv);

  ngOnInit(): void {
    this.seo.set(SEO_CONTENT.privacyPolicy.en);
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
