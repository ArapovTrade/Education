import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SEO_CONTENT } from '../../../core/config/seo-content';
import { Seoserv } from '../../../core/services/seoserv';
import { LanguageSwitcher } from '../../../shared/language-switcher/language-switcher/language-switcher';
import { LEGAL_INFO_COPY, LegalInfoLanguage } from './legal-info-copy';

@Component({
  selector: 'app-legal-info',
  imports: [LanguageSwitcher],
  templateUrl: './legal-info.html',
  styleUrl: './legal-info.css',
})
export class LegalInfo {
  private readonly language = inject(ActivatedRoute).snapshot.data['language'] as LegalInfoLanguage;
  private readonly seo = inject(Seoserv);
  readonly copy = LEGAL_INFO_COPY[this.language];

  ngOnInit(): void {
    this.seo.set(SEO_CONTENT.legalInfo[this.language]);
  }
}
