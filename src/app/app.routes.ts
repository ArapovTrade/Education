import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'ru/course',
    loadComponent: () => import('./features/couses/ru-course/ru-course').then((m) => m.RuCourse),
  },
  {
    path: 'en/course-en',
    loadComponent: () => import('./features/couses/en-course/en-course').then((m) => m.EnCourse),
  },
  {
    path: 'course-ua',
    loadComponent: () => import('./features/couses/uk-course/uk-course').then((m) => m.UkCourse),
  },

  {
    path: 'ru/disclaimer-ru',
    loadComponent: () =>
      import('./features/documents/disclaimers/disclaimer-ru/disclaimer-ru').then(
        (m) => m.DisclaimerRu,
      ),
  },
  {
    path: 'disclaimer-ua',
    loadComponent: () =>
      import('./features/documents/disclaimers/disclaimer-uk/disclaimer-uk').then(
        (m) => m.DisclaimerUk,
      ),
  },
  {
    path: 'en/disclaimer-en',
    loadComponent: () =>
      import('./features/documents/disclaimers/disclaimer-en/disclaimer-en').then(
        (m) => m.DisclaimerEn,
      ),
  },

  {
    path: 'ru/privacy-policy',
    loadComponent: () =>
      import('./features/documents/privacyPolicies/privacy-policy-ru/privacy-policy-ru').then(
        (m) => m.PrivacyPolicyRu,
      ),
  },
  {
    path: 'en/privacy-policy-en',
    loadComponent: () =>
      import('./features/documents/privacyPolicies/privacy-policy-en/privacy-policy-en').then(
        (m) => m.PrivacyPolicyEn,
      ),
  },
  {
    path: 'privacy-policy-ua',
    loadComponent: () =>
      import('./features/documents/privacyPolicies/privacy-policy-uk/privacy-policy-uk').then(
        (m) => m.PrivacyPolicyUk,
      ),
  },

  {
    path: 'ru/public-agreement',
    loadComponent: () =>
      import('./features/documents/publicAgriments/public-agriment-ru/public-agriment-ru').then(
        (m) => m.PublicAgrimentRu,
      ),
  },
  {
    path: 'en/public-agreement-en',
    loadComponent: () =>
      import('./features/documents/publicAgriments/public-agriment-en/public-agriment-en').then(
        (m) => m.PublicAgrimentEn,
      ),
  },
  {
    path: 'public-agreement-ua',
    loadComponent: () =>
      import('./features/documents/publicAgriments/public-agriment-uk/public-agriment-uk').then(
        (m) => m.PublicAgrimentUk,
      ),
  },

  {
    path: 'legal-info-ua',
    loadComponent: () =>
      import('./features/documents/legal-info/legal-info').then((m) => m.LegalInfo),
    data: { language: 'ua' },
  },
  {
    path: 'ru/legal-info',
    loadComponent: () =>
      import('./features/documents/legal-info/legal-info').then((m) => m.LegalInfo),
    data: { language: 'ru' },
  },
  {
    path: 'en/legal-info',
    loadComponent: () =>
      import('./features/documents/legal-info/legal-info').then((m) => m.LegalInfo),
    data: { language: 'en' },
  },

  { path: '', redirectTo: 'course-ua', pathMatch: 'full' },
];
