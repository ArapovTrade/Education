export type LegalInfoLanguage = 'ua' | 'ru' | 'en';

interface LegalInfoCopy {
  title: string;
  intro: string;
  courseUrl: string;
  backToCourse: string;
  providerHeading: string;
  location: string;
  registrationDateLabel: string;
  registrationDate: string;
  registerNumber: string;
  taxpayerNumber: string;
  activities: string;
  mainActivity: string;
  educationActivities: string;
  verification: string;
  taxStatus: string;
  registryLink: string;
  registryCardLink: string;
  registryRecordLink: string;
  serviceHeading: string;
  serviceScope: string;
  educationLaw: string;
  educationLawLink: string;
  paymentHeading: string;
  payment: string;
  beforePaying: string;
  refunds: string;
  refundsLink: string;
  plansLink: string;
  documentsHeading: string;
  agreement: { url: string; label: string };
  privacy: { url: string; label: string };
  disclaimer: { url: string; label: string };
  contact: string;
  providerDetails: string;
}

export const LEGAL_INFO_COPY: Record<LegalInfoLanguage, LegalInfoCopy> = {
  ua: {
    title: 'Юридична інформація',
    intro: 'Відомості про виконавця послуг Arapov Education, реєстрацію ФОП та умови оплати навчання.',
    courseUrl: '/course-ua',
    backToCourse: 'Повернутися до курсу',
    providerHeading: 'Хто надає послуги',
    location: 'Дніпро, Україна',
    registrationDateLabel: 'Дата державної реєстрації ФОП',
    registrationDate: '8 вересня 2022 року',
    registerNumber: 'Номер запису в ЄДР',
    taxpayerNumber: 'РНОКПП (ІПН)',
    activities: 'Види діяльності за КВЕД',
    mainActivity: '63.99 — надання інших інформаційних послуг (основний)',
    educationActivities: '85.59 — інші види освіти, 85.60 — допоміжна діяльність у сфері освіти',
    verification: 'У публічній картці YouControl, сформованій на основі даних ЄДР, зазначено статус «Зареєстровано». У державному реєстрі шукайте за повним ім’ям виконавця.',
    taxStatus: 'За даними реєстру платників єдиного податку в картці YouControl на 11 жовтня 2026 року зазначено 3 групу.',
    registryLink: 'Відкрити державний реєстр',
    registryCardLink: 'Переглянути картку YouControl',
    registryRecordLink: 'Реєстраційні дані в LIGA',
    serviceHeading: 'Що входить у послуги',
    serviceScope: 'Arapov Education проводить неформальне навчання дорослих. На курсі розбирають ринкові графіки, розрахунок ризику й роботу торгової платформи. Оплата покриває навчання за обраним тарифом. Торгові та інвестиційні рішення учасники ухвалюють самостійно.',
    educationLaw: 'Частина 8 статті 47 Закону України «Про професійну освіту» № 4574-IX звільняє освітню діяльність у сфері неформальної освіти від ліцензування.',
    educationLawLink: 'Прочитати норму закону',
    paymentHeading: 'Що перевірити перед оплатою',
    payment: 'Кнопки оплати на сторінці курсу ведуть на WayForPay. Звірте ім’я отримувача, обраний формат, остаточну суму та валюту платежу.',
    beforePaying: 'Уточніть, коли відкриється доступ до записів і як довго він діятиме. Для занять наживо узгодьте мову й розклад або порядок його визначення.',
    refunds: 'Порядок відмови від замовлення та повернення коштів описано в розділі 7 публічної оферти. Права споживача, передбачені законом, зберігаються.',
    refundsLink: 'Розділ 7 оферти про повернення',
    plansLink: 'Переглянути тарифи',
    documentsHeading: 'Документи та контакт виконавця',
    agreement: { url: '/public-agreement-ua', label: 'Договір публічної оферти' },
    privacy: { url: '/privacy-policy-ua', label: 'Політика конфіденційності' },
    disclaimer: { url: '/disclaimer-ua', label: 'Відмова від відповідальності' },
    contact: 'Запитання щодо замовлення, доступу або повернення коштів',
    providerDetails: 'Адреса та реквізити виконавця в розділі 11 оферти',
  },
  ru: {
    title: 'Юридическая информация',
    intro: 'Сведения об исполнителе услуг Arapov Education, регистрации ФОП и условиях оплаты обучения.',
    courseUrl: '/ru/course',
    backToCourse: 'Вернуться к курсу',
    providerHeading: 'Кто оказывает услуги',
    location: 'Днепр, Украина',
    registrationDateLabel: 'Дата государственной регистрации ФОП',
    registrationDate: '8 сентября 2022 года',
    registerNumber: 'Номер записи в ЕГР',
    taxpayerNumber: 'РНОКПП (ИНН)',
    activities: 'Виды деятельности по КВЭД',
    mainActivity: '63.99 — предоставление прочих информационных услуг (основной)',
    educationActivities: '85.59 — прочие виды образования, 85.60 — вспомогательная деятельность в сфере образования',
    verification: 'В публичной карточке YouControl на основе данных ЕГР указан статус «Зареєстровано». В государственном реестре ищите исполнителя по полному имени.',
    taxStatus: 'По данным реестра плательщиков единого налога в карточке YouControl на 11 октября 2026 года указана 3-я группа.',
    registryLink: 'Открыть государственный реестр',
    registryCardLink: 'Посмотреть карточку YouControl',
    registryRecordLink: 'Регистрационные данные в LIGA',
    serviceHeading: 'Что входит в услуги',
    serviceScope: 'Arapov Education проводит неформальное обучение взрослых. На курсе разбирают рыночные графики, расчёт риска и работу торговой платформы. Оплата покрывает обучение по выбранному тарифу. Торговые и инвестиционные решения участники принимают самостоятельно.',
    educationLaw: 'Часть 8 статьи 47 Закона Украины «О профессиональном образовании» № 4574-IX освобождает образовательную деятельность в сфере неформального образования от лицензирования.',
    educationLawLink: 'Прочитать норму закона',
    paymentHeading: 'Что проверить перед оплатой',
    payment: 'Кнопки оплаты на странице курса ведут на WayForPay. Сверьте имя получателя, выбранный формат, итоговую сумму и валюту платежа.',
    beforePaying: 'Уточните срок открытия доступа к записям и его продолжительность. Для занятий вживую согласуйте язык и расписание или порядок его определения.',
    refunds: 'Порядок отказа от заказа и возврата средств описан в разделе 7 публичной оферты. Предусмотренные законом права потребителя сохраняются.',
    refundsLink: 'Раздел 7 оферты о возвратах',
    plansLink: 'Посмотреть тарифы',
    documentsHeading: 'Документы и контакт исполнителя',
    agreement: { url: '/ru/public-agreement', label: 'Договор публичной оферты' },
    privacy: { url: '/ru/privacy-policy', label: 'Политика конфиденциальности' },
    disclaimer: { url: '/ru/disclaimer-ru', label: 'Отказ от ответственности' },
    contact: 'Вопросы о заказе, доступе или возврате средств',
    providerDetails: 'Адрес и реквизиты исполнителя в разделе 11 оферты',
  },
  en: {
    title: 'Legal information',
    intro: 'Arapov Education’s service provider, Ukrainian business registration and payment terms.',
    courseUrl: '/en/course-en',
    backToCourse: 'Back to the course',
    providerHeading: 'Who provides the training',
    location: 'Dnipro, Ukraine',
    registrationDateLabel: 'Sole proprietor registration date',
    registrationDate: '8 September 2022',
    registerNumber: 'Unified State Register entry number',
    taxpayerNumber: 'Taxpayer identification number (RNOKPP)',
    activities: 'Registered business activities (KVED)',
    mainActivity: '63.99 — other information service activities (primary)',
    educationActivities: '85.59 — other education, 85.60 — educational support activities',
    verification: 'The public YouControl profile, based on Ukrainian company register data, lists the status as registered. Search the official Unified State Register using the provider’s full Ukrainian name.',
    taxStatus: 'YouControl lists Group 3 of Ukraine’s single-tax register as of 11 October 2026.',
    registryLink: 'Open the official register',
    registryCardLink: 'View the YouControl profile',
    registryRecordLink: 'Registration details on LIGA',
    serviceHeading: 'What the service covers',
    serviceScope: 'Arapov Education provides non-formal adult education. The course covers chart reading, risk calculations and the use of a trading platform. Payment covers training under the selected plan. Participants make their own trading and investment decisions.',
    educationLaw: 'Article 47(8) of Ukraine’s Law on Vocational Education, No. 4574-IX, exempts non-formal education activities from licensing.',
    educationLawLink: 'Read the law in Ukrainian',
    paymentHeading: 'What to check before paying',
    payment: 'The payment buttons on the course page take you to WayForPay. Check the recipient’s name, your chosen format, the final amount and the payment currency.',
    beforePaying: 'For recorded lessons, confirm when access starts and how long it lasts. For live lessons, confirm the language and schedule or how the schedule will be arranged.',
    refunds: 'Section 7 of the public offer explains cancellations and refunds. Statutory consumer rights continue to apply.',
    refundsLink: 'Section 7 on refunds',
    plansLink: 'View course plans',
    documentsHeading: 'Documents and provider contact',
    agreement: { url: '/en/public-agreement-en', label: 'Public offer agreement' },
    privacy: { url: '/en/privacy-policy-en', label: 'Privacy policy' },
    disclaimer: { url: '/en/disclaimer-en', label: 'Disclaimer' },
    contact: 'Questions about orders, access or refunds',
    providerDetails: 'Provider’s address and payment details in Section 11 of the public offer',
  },
};
