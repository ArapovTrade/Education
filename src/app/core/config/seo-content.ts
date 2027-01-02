import { SeoConfig } from '../services/seoserv';

export const BASE_URL = 'https://arapov.education';
const OG_IMAGE = {
  url: `${BASE_URL}/assets/images/ui-kit-arapov-trade-2.png`,
  width: 782,
  height: 359,
};
const COURSE_MODIFIED = '2026-12-14T11:03:00+02:00';
const SITE_NAME = 'Arapov Education';

// ---------- Курс (лендинг) ----------

const courseRuMetadata = {
  title: 'Курс трейдинга с нуля: самостоятельно или с наставником | Игорь Арапов',
  description:
    'Платное обучение трейдингу от Игоря Арапова: курс в записи $200, группа в Zoom $750, индивидуально $1500 с годом сопровождения. Сравните форматы.',
};

const courseRu: SeoConfig = {
  ...courseRuMetadata,
  canonical: `${BASE_URL}/ru/course`,
  ogImage: OG_IMAGE,
  locale: 'ru_RU',
  htmlLang: 'ru-RU',
  siteName: SITE_NAME,
  publishedTime: '2025-10-05T23:07:46+00:00',
  modifiedTime: COURSE_MODIFIED,
  readingTime: '4 минуты',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/course` },
    { hreflang: 'en', href: `${BASE_URL}/en/course-en` },
    { hreflang: 'uk', href: `${BASE_URL}/course-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/course-ua` },
  ],
};

const courseEnMetadata = {
  title: 'Beginner Trading Course: Self-Paced or Mentored | Igor Arapov',
  description:
    'Paid trading education with Igor Arapov: recorded course $200, small-group Zoom lessons $750, one-to-one $1500 with a year of support. Compare plans.',
};

const courseEn: SeoConfig = {
  ...courseEnMetadata,
  canonical: `${BASE_URL}/en/course-en`,
  ogImage: OG_IMAGE,
  locale: 'en_US',
  htmlLang: 'en-US',
  siteName: SITE_NAME,
  publishedTime: '2025-10-07T23:19:47+00:00',
  modifiedTime: COURSE_MODIFIED,
  readingTime: '5 minutes',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/course` },
    { hreflang: 'en', href: `${BASE_URL}/en/course-en` },
    { hreflang: 'uk', href: `${BASE_URL}/course-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/course-ua` },
  ],
};


const courseUaMetadata = {
  title: 'Курс трейдингу з нуля: самостійно або з наставником | Ігор Арапов',
  description:
    'Платне навчання трейдингу від Ігоря Арапова: курс у записі $200, група в Zoom $750, індивідуально $1500 із роком супроводу. Порівняйте формати.',
};

const courseUa: SeoConfig = {
  ...courseUaMetadata,
  canonical: `${BASE_URL}/course-ua`,
  ogImage: OG_IMAGE,
  locale: 'uk_UA',
  htmlLang: 'uk-UA',
  siteName: SITE_NAME,
  publishedTime: '2025-10-16T15:57:17+00:00',
  modifiedTime: COURSE_MODIFIED,
  readingTime: '4 хвилини',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/course` },
    { hreflang: 'en', href: `${BASE_URL}/en/course-en` },
    { hreflang: 'uk', href: `${BASE_URL}/course-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/course-ua` },
  ],
};

// ---------- Privacy Policy ----------

const privacyPolicyRu: SeoConfig = {
  title: 'Политика Конфиденциальности - Arapov Education',
  description:
    'Политика конфиденциальности описывает порядок сбора, хранения и защиты персональных данных пользователей. Узнайте, как мы обеспечиваем вашу безопасность.',
  canonical: `${BASE_URL}/ru/privacy-policy`,
  ogImage: OG_IMAGE,
  locale: 'ru_RU',
  htmlLang: 'ru-RU',
  siteName: SITE_NAME,
  publishedTime: '2025-09-06T17:01:05+00:00',
  modifiedTime: '2026-02-14T18:37:24+00:00',
  readingTime: '5 минут',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/privacy-policy` },
    { hreflang: 'en', href: `${BASE_URL}/en/privacy-policy-en` },
    { hreflang: 'uk', href: `${BASE_URL}/privacy-policy-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/privacy-policy-ua` },
  ],
};


const privacyPolicyEn: SeoConfig = {
  title: 'Privacy Policy EN - Arapov Education',
  description:
    "The Privacy Policy describes the procedure for collecting, storing, and protecting users' personal data. Learn how we ensure your security.",
  canonical: `${BASE_URL}/en/privacy-policy-en`,
  ogImage: OG_IMAGE,
  locale: 'en_US',
  htmlLang: 'en-US',
  siteName: SITE_NAME,
  publishedTime: '2025-09-10T18:09:00+00:00',
  modifiedTime: '2026-02-14T18:34:33+00:00',
  readingTime: '6 minutes',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/privacy-policy` },
    { hreflang: 'en', href: `${BASE_URL}/en/privacy-policy-en` },
    { hreflang: 'uk', href: `${BASE_URL}/privacy-policy-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/privacy-policy-ua` },
  ],
};


const privacyPolicyUa: SeoConfig = {
  title: 'Політика конфіденційності - Arapov Education',
  description:
    'Політика конфіденційності описує порядок збору, зберігання та захисту персональних даних користувачів. Дізнайтеся, як ми забезпечуємо вашу безпеку.',
  canonical: `${BASE_URL}/privacy-policy-ua`,
  ogImage: OG_IMAGE,
  locale: 'uk_UA',
  htmlLang: 'uk-UA',
  siteName: SITE_NAME,
  publishedTime: '2025-10-16T15:18:52+00:00',
  modifiedTime: '2026-02-14T18:34:59+00:00',
  readingTime: '5 хвилин',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/privacy-policy` },
    { hreflang: 'en', href: `${BASE_URL}/en/privacy-policy-en` },
    { hreflang: 'uk', href: `${BASE_URL}/privacy-policy-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/privacy-policy-ua` },
  ],
};

// ---------- Disclaimer ----------
// TODO: аналогично, забери точные title/description с оригинала:
// /disclaimer-ru/, /en/disclaimer-en/, /ua/disclaimer-ua/

const disclaimerRu: SeoConfig = {
  title: 'Отказ от ответственности - Arapov Education',
  description:
    'Отказ от ответственности содержит правовую информацию и ограничения по использованию материалов сайта. Пожалуйста, внимательно ознакомьтесь с условиями.',
  canonical: `${BASE_URL}/ru/disclaimer-ru`,
  ogImage: OG_IMAGE,
  locale: 'ru_RU',
  htmlLang: 'ru-RU',
  siteName: SITE_NAME,
  publishedTime: '2025-09-06T17:32:11+00:00',
  modifiedTime: '2026-02-14T18:37:54+00:00',
  readingTime: '1 минута',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/disclaimer-ru` },
    { hreflang: 'en', href: `${BASE_URL}/en/disclaimer-en` },
    { hreflang: 'uk', href: `${BASE_URL}/disclaimer-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/disclaimer-ua` },
  ],
};


const disclaimerEn: SeoConfig = {
  title: 'Disclaimer - Arapov Education',
  description:
    "The Disclaimer contains legal information and limitations on the use of the site's materials. Please read the terms carefully.",
  canonical: `${BASE_URL}/en/disclaimer-en`,
  ogImage: OG_IMAGE,
  locale: 'en_US',
  htmlLang: 'en-US',
  siteName: SITE_NAME,
  publishedTime: '2025-09-10T18:21:46+00:00',
  modifiedTime: '2026-02-14T18:35:40+00:00',
  readingTime: '1 minute',
  alternates: [
     { hreflang: 'ru', href: `${BASE_URL}/ru/disclaimer-ru` },
    { hreflang: 'en', href: `${BASE_URL}/en/disclaimer-en` },
    { hreflang: 'uk', href: `${BASE_URL}/disclaimer-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/disclaimer-ua` },
  ],
};


const disclaimerUa: SeoConfig = {
  title: 'Відмова від відповідальності — Arapov Education',
  description:
    'Відмова від відповідальності містить правову інформацію та обмеження щодо використання матеріалів сайту. Будь ласка, уважно ознайомтеся з умовами.',
  canonical: `${BASE_URL}/disclaimer-ua`,
  ogImage: OG_IMAGE,
  locale: 'uk_UA',
  htmlLang: 'uk-UA',
  siteName: SITE_NAME,
  publishedTime: '2025-10-16T14:27:26+00:00',
  modifiedTime: '2026-02-14T18:36:04+00:00',
  readingTime: '1 хвилина',
  alternates: [
     { hreflang: 'ru', href: `${BASE_URL}/ru/disclaimer-ru` },
    { hreflang: 'en', href: `${BASE_URL}/en/disclaimer-en` },
    { hreflang: 'uk', href: `${BASE_URL}/disclaimer-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/disclaimer-ua` },
  ],
};
// public agreement

const agreementRu: SeoConfig = {
  title: 'Договор публичной оферты | Arapov Education',
  description:
    'Договор публичной оферты Arapov Education. Условия заказа и оплаты обучения, порядок получения доступа к курсу и правила возврата.',
  canonical: `${BASE_URL}/ru/public-agreement`,
  ogImage: OG_IMAGE,
  locale: 'ru_RU',
  htmlLang: 'ru-RU',
  siteName: SITE_NAME,
  publishedTime: '2025-09-06T16:49:59+00:00',
  modifiedTime: '2026-02-15T04:17:21+00:00',
  readingTime: '9 минут',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/public-agreement` },
    { hreflang: 'en', href: `${BASE_URL}/en/public-agreement-en` },
    { hreflang: 'uk', href: `${BASE_URL}/public-agreement-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/public-agreement-ua` },
  ],
};


const agreementEN: SeoConfig = {
  title: 'Public Offer Agreement - Arapov Education',
  description:
    'The Public Offer Agreement defines the terms of service provision and user rights. Please review the official document before using the website.',
  canonical: `${BASE_URL}/en/public-agreement-en`,
  ogImage: OG_IMAGE,
  locale: 'en_US',
  htmlLang: 'en-US',
  siteName: SITE_NAME,
  publishedTime: '2025-09-10T17:19:30+00:00',
  modifiedTime: '2026-02-15T04:35:32+00:00',
  readingTime: '11 minutes',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/public-agreement` },
    { hreflang: 'en', href: `${BASE_URL}/en/public-agreement-en` },
    { hreflang: 'uk', href: `${BASE_URL}/public-agreement-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/public-agreement-ua` },
  ],
};


const agreementUa: SeoConfig = {
  title: 'Договір публічної оферти | Arapov Education',
  description:
    'Договір публічної оферти Arapov Education. Умови замовлення й оплати навчання, порядок отримання доступу до курсу та правила повернення коштів.',
  canonical: `${BASE_URL}/public-agreement-ua`,
  ogImage: OG_IMAGE,
  locale: 'uk_UA',
  htmlLang: 'uk-UA',
  siteName: SITE_NAME,
  publishedTime: '2026-02-15T04:21:34+00:00',
  modifiedTime: '2026-02-15T04:22:13+00:00',
  readingTime: '9 хвилин',
  alternates: [
    { hreflang: 'ru', href: `${BASE_URL}/ru/public-agreement` },
    { hreflang: 'en', href: `${BASE_URL}/en/public-agreement-en` },
    { hreflang: 'uk', href: `${BASE_URL}/public-agreement-ua` },
    { hreflang: 'x-default', href: `${BASE_URL}/public-agreement-ua` },
  ],
};
// ---------- Экспорт единой структуры ----------

const legalInfoAlternates = [
  { hreflang: 'uk', href: BASE_URL + '/legal-info-ua' },
  { hreflang: 'ru', href: BASE_URL + '/ru/legal-info' },
  { hreflang: 'en', href: BASE_URL + '/en/legal-info' },
  { hreflang: 'x-default', href: BASE_URL + '/legal-info-ua' },
];

const legalInfoShared = {
  ogImage: OG_IMAGE,
  siteName: SITE_NAME,
  alternates: legalInfoAlternates,
};

const legalInfo: Record<'ua' | 'ru' | 'en', SeoConfig> = {
  ua: {
    ...legalInfoShared,
    title: 'Юридична інформація — Arapov Education',
    description: 'Реєстрація ФОП, відомості про виконавця, умови оплати та документи щодо навчання на Arapov Education.',
    canonical: BASE_URL + '/legal-info-ua',
    locale: 'uk_UA',
    htmlLang: 'uk-UA',
  },
  ru: {
    ...legalInfoShared,
    title: 'Юридическая информация — Arapov Education',
    description: 'Регистрация ФОП, сведения об исполнителе, условия оплаты и документы об обучении на Arapov Education.',
    canonical: BASE_URL + '/ru/legal-info',
    locale: 'ru_RU',
    htmlLang: 'ru-RU',
  },
  en: {
    ...legalInfoShared,
    title: 'Legal information — Arapov Education',
    description: 'Check the training provider’s Ukrainian business registration, payment terms and legal documents.',
    canonical: BASE_URL + '/en/legal-info',
    locale: 'en_US',
    htmlLang: 'en-US',
  },
};

export const SEO_CONTENT = {
  legalInfo,
  course: {
    ru: courseRu,
    en: courseEn,
    ua: courseUa,
  },
  privacyPolicy: {
    ru: privacyPolicyRu,
    en: privacyPolicyEn,
    ua: privacyPolicyUa,
  },
  disclaimer: {
    ru: disclaimerRu,
    en: disclaimerEn,
    ua: disclaimerUa,
  },
  agreement: {
    ru: agreementRu,
    en: agreementEN,
    ua: agreementUa,
  },
} as const;

// ---------- Хелпер для JSON-LD (страница курса) ----------

const courseLabels = {
  ru: { name: 'Обучение трейдингу с нуля', author: 'Игорь Арапов' },
  ua: { name: 'Навчання трейдингу з нуля', author: 'Ігор Арапов' },
  en: { name: 'Trading for Beginners', author: 'Igor Arapov' },
} as const;

export function courseSeo(
  locale: keyof typeof SEO_CONTENT.course,
  lessons: readonly { title: string; description: string }[],
): SeoConfig {
  const course = SEO_CONTENT.course[locale];
  const labels = courseLabels[locale];
  const courseId = `${course.canonical}#course`;
  const pageId = `${course.canonical}#webpage`;
  const organizationId = `${BASE_URL}/#organization`;
  const websiteId = `${BASE_URL}/#website`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: SITE_NAME,
        url: BASE_URL,
        logo: {
          '@type': 'ImageObject',
          '@id': `${BASE_URL}/#logo`,
          url: `${BASE_URL}/assets/images/favicon.png`,
          caption: SITE_NAME,
          inLanguage: course.htmlLang,
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: BASE_URL,
        name: SITE_NAME,
        publisher: { '@id': organizationId },
        inLanguage: course.htmlLang,
      },
      {
        '@type': 'WebPage',
        '@id': pageId,
        url: course.canonical,
        name: course.title,
        description: course.description,
        mainEntity: { '@id': courseId },
        datePublished: course.publishedTime,
        dateModified: course.modifiedTime,
        isPartOf: { '@id': websiteId },
        inLanguage: course.htmlLang,
      },
      {
        '@type': 'Course',
        '@id': courseId,
        url: course.canonical,
        provider: { '@id': organizationId },
        name: labels.name,
        author: {
          '@type': 'Person',
          '@id': 'https://arapovtrade.com/#person',
          name: labels.author,
          url: `https://arapovtrade.com/${locale === 'ua' ? 'uk' : locale}`,
        },
        description: course.description,
        syllabusSections: lessons.map(({ title, description }) => ({
          '@type': 'Syllabus',
          name: title,
          description,
        })),
        datePublished: course.publishedTime,
        dateModified: course.modifiedTime,
        publisher: { '@id': organizationId },
        isPartOf: { '@id': pageId },
        mainEntityOfPage: { '@id': pageId },
        inLanguage: course.htmlLang,
      },
    ],
  };
  return { ...course, jsonLd };
}
