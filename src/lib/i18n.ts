import {
  METHOD,
  NAV,
  PILLARS,
  PRACTICE_AREAS,
  SITE,
  STATS,
  WHY_US,
  type PracticeArea,
} from "./content";

export type SiteLocale = "ar" | "fr" | "en";

export function isWesternLocale(value: string | undefined | null): value is "fr" | "en" {
  return value === "fr" || value === "en";
}

export function normalizeLocale(value: string | undefined | null): SiteLocale {
  return value === "fr" || value === "en" ? value : "ar";
}

export function localePrefix(locale: SiteLocale): string {
  return locale === "ar" ? "" : `/${locale}`;
}

export function localeHref(locale: SiteLocale, path: string = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "ar") return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

export type SiteDictionary = {
  locale: SiteLocale;
  dir: "rtl" | "ltr";
  ogLocale: string;
  firm: {
    name: string;
    lawyerTitle: string;
    firmName: string;
    subtitle: string;
    slogan: string;
    subSlogan: string;
    address: string;
    hours: string;
    founderBadge: string;
    initials: string;
  };
  nav: {
    skip: string;
    ariaMain: string;
    ariaMobile: string;
    openMenu: string;
    closeMenu: string;
    bookingCta: string;
    items: { path: string; label: string }[];
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    heroBadge: string;
    headlineLine1: string;
    headlineLine2: string;
    introBeforeHighlight: string;
    introHighlight: string;
    ctaPrimary: string;
    ctaSecondary: string;
    coreDomainsLabel: string;
    portraitTitle: string;
    portraitRole: string;
    expSuffix: string;
    scrollHint: string;
    decisionEyebrow: string;
    decisionTitle: string;
    decisionBody: string;
    decisionLink: string;
    decisionSteps: { n: string; title: string; text: string }[];
    statsEyebrow: string;
    statsTitle: string;
    stats: { value: number; suffix: string; label: string; note: string }[];
    servicesEyebrow: string;
    servicesTitle: string;
    servicesAllLink: string;
    learnMore: string;
    whyEyebrow: string;
    whyTitle: string;
    whySubtitle: string;
    whyItems: { n: string; title: string; text: string }[];
    methodEyebrow: string;
    methodTitle: string;
    methodItems: { n: string; title: string; text: string }[];
    blogEyebrow: string;
    blogTitle: string;
    blogSubtitle: string;
    blogAllLink: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaBody: string;
    ctaBookNow: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    eyebrow: string;
    heroTitle: string;
    heroDesc: string;
    portraitAlt: string;
    expCardTitle: string;
    expCardDesc: string;
    founderEyebrow: string;
    founderTitle: string;
    bioParagraphs: string[];
    credentials: string[];
    commitEyebrow: string;
    commitTitle: string;
    commitments: string[];
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillars: { title: string; text: string }[];
    timelineEyebrow: string;
    timelineTitle: string;
    timeline: { year: string; title: string; text: string }[];
    quoteText: string;
    quoteAuthor: string;
    quoteBook: string;
    quoteServices: string;
  };
  services: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    eyebrow: string;
    heroTitle: string;
    heroDesc: string;
    jumpLabel: string;
    areaLabelPrefix: string;
    bookAreaCta: string;
    discussMatterCta: string;
    scopeLabel: string;
    methodEyebrow: string;
    methodTitle: string;
    methodNote: string;
    crossTitle: string;
    crossDesc: string;
    crossCta: string;
    areas: PracticeArea[];
  };
  blog: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    eyebrow: string;
    heroTitle: string;
    heroDesc: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaBook: string;
    ctaContact: string;
    searchPlaceholder: string;
    searchAria: string;
    browsePrefix: string;
    browseUnitSingular: string;
    browseUnitPlural: string;
    allCategory: string;
    featuredBadge: string;
    readArticle: string;
    minReadSuffix: string;
    noResults: string;
    resetFilters: string;
    emptyPlaceholder: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    authorRole: string;
    consultBtn: string;
    relatedTitle: string;
    notFoundTitle: string;
    readOriginalArabic: string;
    arabicOnlyBanner: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    eyebrow: string;
    heroTitle: string;
    heroDesc: string;
    formTitle: string;
    formSubtitle: string;
    directTitle: string;
    officePhotoAlt: string;
    mapsLink: string;
    whatsappCta: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      phoneLabel: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      privacyNote: string;
      submitBtn: string;
      sendingBtn: string;
      successTitle: string;
      successFallback: string;
      sendAnotherBtn: string;
      networkError: string;
      validationError: string;
    };
  };
  booking: {
    metaTitle: string;
    metaDescription: string;
    crumb: string;
    eyebrow: string;
    heroTitle: string;
    heroDesc: string;
    formTitle: string;
    formRequiredBefore: string;
    formRequiredAfter: string;
    stepsTitle: string;
    steps: { n: string; t: string; d: string }[];
    directTitle: string;
    directDesc: string;
    whatsappBtn: string;
    urgentTitle: string;
    urgentDesc: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      emailLabel: string;
      areaLabel: string;
      areaPlaceholder: string;
      generalOption: string;
      dateLabel: string;
      timeLabel: string;
      notesLabel: string;
      notesPlaceholder: string;
      disclaimer: string;
      submitBtn: string;
      sendingBtn: string;
      slotHint: string;
      successTitle: string;
      successFallback: string;
      bookAnotherBtn: string;
      networkError: string;
      validationError: string;
    };
  };
  footer: {
    brandSubtitle: string;
    description: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    mapsLink: string;
    whatsappAria: string;
    mailAria: string;
    blogAria: string;
    rights: string;
    aboutLink: string;
    blogLink: string;
    sinceBadge: string;
  };
  notFound: {
    metaTitle: string;
    heading: string;
    description: string;
    homeBtn: string;
    blogBtn: string;
  };
};

const AR_DICTIONARY: SiteDictionary = {
  locale: "ar",
  dir: "rtl",
  ogLocale: "ar_TN",
  firm: {
    name: SITE.nameAr,
    lawyerTitle: SITE.lawyerTitleAr,
    firmName: SITE.firmNameAr,
    subtitle: "للمحاماة والاستشارات القانونية · منذ 2010",
    slogan: SITE.slogan,
    subSlogan: SITE.subSlogan,
    address: SITE.address,
    hours: SITE.hours,
    founderBadge: "محامية ومستشارة قانونية · مؤسِّسة المكتب",
    initials: "ع.و",
  },
  nav: {
    skip: "تخطّي إلى المحتوى الرئيسي",
    ariaMain: "التنقل الرئيسي",
    ariaMobile: "التنقل في الجوال",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    bookingCta: "احجز موعدًا",
    items: NAV.map((n) => ({ path: n.href, label: n.label })),
  },
  home: {
    metaTitle: `${SITE.firmNameAr} | ${SITE.slogan}`,
    metaDescription:
      "مكتب الأستاذة المحامية عبير الواعر للمحاماة والاستشارات القانونية — خبرة راسخة منذ عام 2010 في القضايا المدنية، العقارية، التجارية، الأحوال الشخصية، الجناحية، الجنائية، تحرير العقود، والنظام الأساسي للشركات.",
    heroBadge: `${SITE.lawyerTitleAr} · ممارسة قانونية منذ عام 2010`,
    headlineLine1: "دفاعٌ راسخ عن حقوقك.",
    headlineLine2: "ورؤيةٌ واضحة لقرارك.",
    introBeforeHighlight:
      "ترافقك الأستاذة عبير الواعر بمشورة مستقلة وتمثيل قضائي دقيق. من دراسة الملف إلى صياغة العقود والمرافعة،",
    introHighlight: "نضع مصلحتك في صميم كل خطوة.",
    ctaPrimary: "احجز موعد استشارة",
    ctaSecondary: "استكشف مجالات الاختصاص",
    coreDomainsLabel: "مجالات الاختصاص الرئيسية:",
    portraitTitle: SITE.lawyerTitleAr,
    portraitRole: "محامية ومستشارة قانونية · مؤسِّسة المكتب",
    expSuffix: "سنة من الخبرة · منذ 2010",
    scrollHint: "اكتشف",
    decisionEyebrow: "مصلحتك.. هي أولويتنا",
    decisionTitle: "كل مسألة قانونية تبدأ بقرار، وكل حق يصان بحجة متقنة.",
    decisionBody:
      "منذ عام 2010، كرّست الأستاذة المحامية عبير الواعر ممارستها المهنية لتكون شريكًا قانونيًا موثوقًا للأفراد والشركات؛ سواء تعلق الأمر بنزاع مدني أو عقاري أو تجاري، أو قضية شخصية، أو مؤازرة دقيقة في المادة الجناحية والجنائية، أو تحرير عقد ونظام أساسي يُحصّن المؤسسة منذ لحظة تأسيسها.",
    decisionLink: "تعرّف على مسيرة الأستاذة عبير الواعر",
    decisionSteps: [
      {
        n: "01",
        title: "استيعاب الوقائع والتكييف القانوني",
        text: "قراءة معمّقة لوقائع مسألتك ومؤيداتك لضبط الوصف القانوني السليم قبل اتخاذ أي خطوة.",
      },
      {
        n: "02",
        title: "تقييم الخيارات والمخاطر",
        text: "حصر المسارات القضائية أو التعاقدية المتاحة بوضوح وشفافية تامة تضعك في صورة موقفك الفعلي.",
      },
      {
        n: "03",
        title: "الحسم والتمثيل القانوني",
        text: "مرافقتك بثبات في الترافع أو التفاوض أو تحرير العقود حتى صون الحق وتنفيذ النتيجة.",
      },
    ],
    statsEyebrow: "سجلّنا المهني منذ 2010",
    statsTitle: "سجلٌّ مهني يُبنى بالثقة والرصانة، مسألةً تلو الأخرى.",
    stats: STATS,
    servicesEyebrow: "مجالات الممارسة القانونية",
    servicesTitle: "اختصاصات متكاملة تغطي التقاضي المدني و العقاري، الدفاع الجزائي، وتحرير العقود والشركات.",
    servicesAllLink: "استعراض الاختصاصات العشرة بالتفصيل",
    learnMore: "اكتشف المزيد",
    whyEyebrow: `لماذا مكتب الأستاذة ${SITE.nameAr}`,
    whyTitle: "وضوح حين تكون القرارات صعبة، وقوة حين تكون الحقوق على المحك.",
    whySubtitle:
      "أربعة معايير احترافية تحكم منهجيتنا في قراءة الملفات، تحرير العقود، والمرافعة أمام القضاء.",
    whyItems: WHY_US,
    methodEyebrow: "منهجيتنا",
    methodTitle: "لا نتعجل الإجابة، بل نمنح الأولوية للفهم العميق والتشخيص الدقيق.",
    methodItems: METHOD,
    blogEyebrow: "المعرفة القانونية",
    blogTitle: "قراءات استباقية في القانون، لدرء النزاع قبل وقوعه.",
    blogSubtitle:
      "مقالات وتحليلات عملية بقلم الأستاذة عبير الواعر في القانون المدني، العقاري، التجاري، الأحوال الشخصية، المادة الجناحية والجنائية، تحرير العقود، والأنظمة الأساسية للشركات.",
    blogAllLink: "تصفح جميع القراءات القانونية",
    ctaEyebrow: "تحدث مع المحامية",
    ctaTitle: "عندما تتخذ مسألتك بعدًا قانونيًا، نقف إلى جانبك بثبات.",
    ctaBody:
      "سواء كنت بصدد تحرير عقد أو نظام أساسي لشركتك، أو تواجه نزاعًا مدنيًا أو عقاريًا أو تجاريًا أو شخصيًا أو جزائيًا؛ احجز موعدك اليوم لتقييم مركزك القانوني بدقة.",
    ctaBookNow: "احجز موعدًا الآن",
  },
  about: {
    metaTitle: "عن المكتب والأستاذة عبير الواعر",
    metaDescription:
      "تعرّف على مكتب الأستاذة المحامية عبير الواعر للمحاماة والاستشارات القانونية — خبرة مهنية راسخة منذ عام 2010 في القضايا المدنية والعقارية والتجارية والشخصية والجناحية والجنائية وتحرير العقود والأنظمة الأساسية للشركات.",
    crumb: "عن المكتب",
    eyebrow: "من نحن · منذ 2010",
    heroTitle: `مكتب ${SITE.lawyerTitleAr} للمحاماة والاستشارات القانونية`,
    heroDesc:
      "ممارسة قانونية قائمة على الرصانة، الاستقلالية، وإتقان الصياغة والمرافعة؛ أكثر من ستة عشر عامًا في صون الحقوق ومرافقة الأفراد والمؤسسات.",
    portraitAlt: `${SITE.lawyerTitleAr} في مكتبها`,
    expCardTitle: "عامًا من الممارسة المهنية (منذ 2010)",
    expCardDesc:
      "خبرة متراكمة في التقاضي، الدفاع الجزائي، وتحرير العقود والأنظمة الأساسية للشركات.",
    founderEyebrow: "المؤسِّسة والمحامية",
    founderTitle: "الأستاذة عبير الواعر — ممارسة تدرس المسألة بعمق قبل أن تصدر رأيها.",
    bioParagraphs: [
      "باشرت الأستاذة المحامية عبير الواعر مسيرتها المهنية منذ عام 2010، واضعةً نصب عينيها مبدأً ثابتًا: أن المحاماة الحقّة تجمع بين نبل الرسالة وصرامة المنهج. وعلى امتداد أكثر من ستة عشر عامًا، بنت سجلًا مهنيًا حافلًا يشمل الترافع في القضايا المدنية والعقارية والتجارية، وقضايا الأحوال الشخصية، فضلًا عن المؤازرة والدفاع في القضايا الجناحية والجنائية.",
      "وإلى جانب العمل القضائي أمام مختلف درجات المحاكم، أولت الأستاذة عبير الواعر عناية خاصة للقانون الوقائي من خلال التخصص الدقيق في تحرير العقود المدنية والتجارية والعقارية، وتحرير النظام الأساسي للشركات ومواكبة هيكلة المؤسسات؛ إيمانًا منها بأن العقد المحكم والنظام الأساسي المتقن يحسمان مواطن الخلاف قبل أن تتحول إلى منازعات قضائية مكلفة.",
      "تؤمن الأستاذة عبير الواعر بأن الموكل الواعي بحقيقة مركزه القانوني يتخذ قرارات أصلب وأحكم؛ لذلك تشرف شخصيًا على تشخيص كل ملف، وبناء حججه القانونية، ومصارحة الموكل بفرص النجاح والمسارات الأنسب لتحقيق مصلحته.",
    ],
    credentials: [
      "ممارسة مهنية متواصلة في المحاماة منذ عام 2010",
      "الترافع في القضايا المدنية والعقارية والتجارية",
      "تمثيل متخصص في قضايا الأحوال الشخصية والمواريث",
      "مؤازرة ودفاع في القضايا الجناحية والجنائية الكبرى",
      "خبرة دقيقة في تحرير وصياغة العقود والاتفاقيات",
      "إعداد وتحرير النظام الأساسي للشركات وتعديلاته",
    ],
    commitEyebrow: "التزاماتنا تجاهك",
    commitTitle: "اسمنا هو معيار عملنا في كل ملف وعقد.",
    commitments: [
      "رأي قانوني صريح وواضح يضعك أمام حقيقة مركزك القانوني والمخاطر والخيارات المتاحة.",
      "تواصل مباشر وإشراف شخصي من الأستاذة عبير الواعر على تكييف الملف وصياغة مذكراته وعقوده.",
      "سرّية مهنية مطلقة تحيط بكل وثيقة ومعلومة وتفصيل يُودَع لدى المكتب.",
      "متابعة دؤوبة ومستمرة منذ لحظة استلام الملف وحتى استيفاء الحقوق وتنفيذ الأحكام.",
    ],
    pillarsEyebrow: "ثوابت الممارسة",
    pillarsTitle: "أربعة مرتكزات راسخة تحكم كل ملف يدخل المكتب.",
    pillars: PILLARS.map(({ title, text }) => ({ title, text })),
    timelineEyebrow: "المسيرة المهنية (2010 – 2026)",
    timelineTitle: "محطة بعد محطة… ستة عشر عامًا من العمل القانوني المتقن.",
    timeline: [
      {
        year: "2010",
        title: "انطلاق المسيرة المهنية",
        text: "بداية الممارسة المهنية في ميدان المحاماة والترافع أمام المحاكم، وإرساء دعائم المكتب على مبادئ الأمانة، الاستقلالية، ودقة البحث القانوني.",
      },
      {
        year: "2014",
        title: "ترسيخ الخبرة القضائية المتعددة",
        text: "توسيع نطاق الترافع ليشمل النزاعات المدنية والعقارية الدقيقة، قضايا الأحوال الشخصية والتركات، والمؤازرة الفاعلة في القضايا الجناحية والجنائية.",
      },
      {
        year: "2019",
        title: "التخصص في العقود والشركات",
        text: "تطوير قسم خاص لتحرير العقود المدنية والتجارية والعقارية، وصياغة الأنظمة الأساسية للشركات ومرافقة المؤسسات في تأسيسها وهيكلة معاملاتها.",
      },
      {
        year: "2026",
        title: "أكثر من 16 عامًا من الثقة",
        text: "مكتب مرجعي متكامل يوازن بين صلابة المرافعة القضائية وبُعد النظر الاستباقي في الصياغة التعاقدية والاستشارات القانونية.",
      },
    ],
    quoteText:
      "«الحجة المتينة لا تصنعها كثرة الكلام، بل دقة الفهم، وصواب التكييف، وإحكام الصياغة.»",
    quoteAuthor: `— ${SITE.lawyerTitleAr}، مؤسِّسة المكتب`,
    quoteBook: "احجز موعد استشارة",
    quoteServices: "استعراض مجالات الاختصاص",
  },
  services: {
    metaTitle: "مجالات الممارسة القانونية",
    metaDescription:
      "مجالات اختصاص مكتب الأستاذة المحامية عبير الواعر: مدني، عقاري، تجاري، أحوال شخصية، جناحي، جنائي، تحرير العقود، وتحرير النظام الأساسي للشركات.",
    crumb: "مجالات الممارسة",
    eyebrow: "اختصاصات المكتب · منذ 2010",
    heroTitle: "عشرة مجالات ممارسة متخصصة، ومرتكزها الأساسي: حماية مركزك القانوني.",
    heroDesc: `يقدّم ${SITE.firmNameAr} خدمات التقاضي والاستشارة والتحرير القانوني في المواد المدنية، العقارية، التجارية، الشخصية، الجناحية، الجنائية، وصياغة العقود والأنظمة الأساسية للشركات.`,
    jumpLabel: "انتقل إلى الاختصاص:",
    areaLabelPrefix: "الاختصاص",
    bookAreaCta: "احجز استشارة في هذا المجال",
    discussMatterCta: "ناقش تفاصيل مسألتك معنا",
    scopeLabel: "نطاق التدخل والتمثيل القانوني:",
    methodEyebrow: "آلية عملنا",
    methodTitle: "منهجية من خمس مراحل نطبقها بصرامة في كل ملف وعقد.",
    methodNote: "تبقى على اطلاع دائم بالمرحلة التي وصل إليها ملفك في كل وقت.",
    crossTitle: "هل تتداخل مسألتك بين أكثر من فرع قانوني؟",
    crossDesc:
      "كثير من القضايا تجمع بين شقٍّ مدني أو تجاري وشقٍّ عقاري أو جزائي أو تعاقدي. اعرض ملفك على الأستاذة عبير الواعر لبناء استراتيجية متكاملة.",
    crossCta: "احجز موعدًا الآن",
    areas: PRACTICE_AREAS,
  },
  blog: {
    metaTitle: "المعرفة القانونية",
    metaDescription:
      "قراءات وتحليلات قانونية بقلم الأستاذة المحامية عبير الواعر في القانون المدني، العقاري، التجاري، الأحوال الشخصية، القضايا الجناحية والجنائية، تحرير العقود، والنظام الأساسي للشركات.",
    crumb: "المعرفة القانونية",
    eyebrow: "المعرفة القانونية · بقلم الأستاذة عبير الواعر",
    heroTitle: "قراءات استباقية في القانون، لدرء النزاع قبل وقوعه.",
    heroDesc:
      "تحليلات رصينة، مستجدات تشريعية، وأدلة تطبيقية مستخلصة من خبرة المكتب منذ عام 2010؛ صيغت بلغة واضحة تخدم أصحاب الحقوق والمؤسسات والباحثين.",
    ctaTitle: "هل لديك مسألة قانونية أو عقد ترغب في مراجعته؟",
    ctaDesc: `تواصل مباشرة مع ${SITE.firmNameAr} للحصول على تقييم قانوني دقيق لموقفك.`,
    ctaBook: "احجز موعدًا",
    ctaContact: "أرسل استفسارك",
    searchPlaceholder: "ابحث في القراءات القانونية…",
    searchAria: "ابحث في القراءات القانونية",
    browsePrefix: "تصفّح حسب مجال الاختصاص",
    browseUnitSingular: "قراءة قانونية",
    browseUnitPlural: "قراءة قانونية",
    allCategory: "الكل",
    featuredBadge: "قراءة قانونية مميزة",
    readArticle: "اقرأ التحليل",
    minReadSuffix: "دقائق قراءة",
    noResults: "لا توجد قراءات مطابقة لبحثك حاليًا.",
    resetFilters: "عرض جميع المواد",
    emptyPlaceholder: "جارٍ تجهيز المواد القانونية…",
    disclaimerTitle: "تنويه مهني:",
    disclaimerBody:
      "هذه القراءة القانونية مخصصة لأغراض التثقيف القانوني العام ولا تغني عن الاستشارة القانونية المباشرة؛ فلكل ملف وقائعه ومؤيداته الخاصة التي تستوجب فحصًا مستقلًا.",
    authorRole: `محامية ومستشارة قانونية منذ عام 2010، مؤسِّسة ${SITE.firmNameAr}. متخصصة في القضايا المدنية والعقارية والتجارية والشخصية والجناحية والجنائية، وتحرير العقود والأنظمة الأساسية للشركات.`,
    consultBtn: "استشيري / استشر المكتب",
    relatedTitle: "قراءات قانونية ذات صلة",
    notFoundTitle: "المقال غير موجود",
    readOriginalArabic: "قراءة النص الأصلي بالعربية",
    arabicOnlyBanner: "",
  },
  contact: {
    metaTitle: "تواصل معنا",
    metaDescription:
      "تواصل مع مكتب الأستاذة المحامية عبير الواعر للمحاماة والاستشارات القانونية. اعرض مسألتك المدنية أو العقارية أو التجارية أو الشخصية أو الجزائية أو طلب تحرير عقد أو نظام أساسي للشركات.",
    crumb: "تواصل معنا",
    eyebrow: "تواصل مع المكتب",
    heroTitle: "اعرض مسألتك القانونية… ودع التكييف والصياغة علينا.",
    heroDesc: `سجّل تفاصيل مسألتك أو طلبك التعاقدي، وسيتواصل معك ${SITE.firmNameAr} لتحديد المسار القانوني الأمثل بسرّية مهنية تامة.`,
    formTitle: "أرسل تفاصيل مسألتك",
    formSubtitle: "جميع البيانات والوثائق المرسلة محمية بواجب السرّية المهنية للمحامي.",
    directTitle: "بيانات التواصل المباشر",
    officePhotoAlt: "لوحة المكتب: «CABINET D'AVOCATE — Abir Elwaer — Avocate — CODE CIVIL»، في شارع الحرية، عمارة الميزان، الطابق الثالث",
    mapsLink: "موقع المكتب على خرائط Google",
    whatsappCta: "التواصل المباشر عبر واتساب",
    faqTitle: "أسئلة متكررة قبل التواصل",
    faqs: [
      {
        q: "كيف تتم دراسة الملف في الاستشارة الأولى؟",
        a: "تطّلع الأستاذة عبير الواعر على وقائع مسألتك والوثائق المتوفرة لديك، وتقدّم لك تشخيصًا قانونيًا صريحًا يوضح مركزك القانوني، فرص النجاح، والمسار الإجرائي أو التعاقدي الأنسب.",
      },
      {
        q: "ما المدة المتوقعة للرد على الرسائل والاستفسارات؟",
        a: "نعاود التواصل بشأن كافة الرسائل الواردة خلال 24 ساعة في أيام العمل، وتُعطى الأولوية القصوى للملفات المرتبطة بآجال طعن أو استدعاءات قضائية قريبة.",
      },
      {
        q: "هل يمكن تكليف المكتب بتحرير عقود أو النظام الأساسي للشركات عن بُعد؟",
        a: "نعم، نؤمّن خدمة صياغة ومراجعة العقود وتحرير القوانين والأنظمة الأساسية للشركات ومحاضر الجلسات عن بُعد، مع عقد اجتماعات مرئية لمناقشة كافة البنود قبل الصياغة النهائية.",
      },
    ],
    form: {
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اكتب اسمك",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "رقم الهاتف / الواتساب",
      subjectLabel: "موضوع المسألة أو العقد",
      subjectPlaceholder: "مثال: تحرير نظام أساسي لشركة / نزاع عقاري",
      messageLabel: "تفاصيل المسألة",
      messagePlaceholder: "اشرح موقفك بإيجاز: ما الذي حدث؟ منذ متى؟ وماذا تطمح أن تحقق؟",
      privacyNote:
        "بإرسالك الطلب فإنك توافق على معالجة بياناتك لغرض التواصل بشأن مسألتك فقط، وسرّية تامة مضمونة.",
      submitBtn: "أرسل رسالتك",
      sendingBtn: "جارٍ الإرسال…",
      successTitle: "شكرًا لتواصلك معنا",
      successFallback: "تم استلام رسالتك؛ سنعاود التواصل معك في أقرب وقت ممكن.",
      sendAnotherBtn: "إرسال رسالة أخرى",
      networkError: "تعذّر الإرسال. تحقق من اتصالك وحاول مجددًا.",
      validationError: "يرجى التحقق من الحقول المطلوبة والمحاولة مجددًا.",
    },
  },
  booking: {
    metaTitle: "احجز موعد استشارة",
    metaDescription:
      "احجز موعد استشارتك القانونية مع مكتب الأستاذة المحامية عبير الواعر في القضايا المدنية أو العقارية أو التجارية أو الشخصية أو الجناحية والجنائية أو تحرير العقود والأنظمة الأساسية للشركات.",
    crumb: "احجز موعدًا",
    eyebrow: "الخطوة الأولى",
    heroTitle: "احجز استشارتك القانونية اليوم.",
    heroDesc: "استشارة واحدة منظمة قد توفر عليك عامًا من التقاضي. اختر ما يناسبك، وسنتكفل بالباقي.",
    formTitle: "نموذج الحجز",
    formRequiredBefore: "الحقول المعلّمة بـ ",
    formRequiredAfter: " مطلوبة. جميع البيانات تُعامل بسرية تامة.",
    stepsTitle: "كيف تسير الخطوة؟",
    steps: [
      { n: "01", t: "اختر المجال", d: "حدّد مجال المسألة ليعي الفريق موضوع اجتماعك مسبقًا." },
      { n: "02", t: "اختر الموعد", d: "حدد التاريخ والوقت المناسبين من نافذة المواعيد المتاحة." },
      { n: "03", t: "التأكيد", d: "يتواصل معك فريق المكتب خلال يوم عمل لتأكيد الحجز نهائيًا." },
    ],
    directTitle: "تفضّل التواصل المباشر؟",
    directDesc: `اتصل بنا أو راسلنا على واتساب خلال ساعات العمل. ${SITE.hours}.`,
    whatsappBtn: "محادثة واتساب",
    urgentTitle: "تنبيه للطلبات العاجلة:",
    urgentDesc:
      "في حال وجود أمر مؤقت أو جلسة قريبة، اذكر ذلك في وصف المسألة واتصل مباشرة؛ نخصص نافذة يومية للطلبات العاجلة.",
    form: {
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اكتب اسمك",
      phoneLabel: "رقم الهاتف / الواتساب",
      emailLabel: "البريد الإلكتروني",
      areaLabel: "مجال المسألة القانونية",
      areaPlaceholder: "اختر مجال الاختصاص…",
      generalOption: "استشارة عامة / أخرى",
      dateLabel: "التاريخ المفضل",
      timeLabel: "الوقت المفضل",
      notesLabel: "وصف موجز للمسألة (اختياري)",
      notesPlaceholder: "أسطر قليلة عن موقفك لتجهيز فريق المكتب قبل الموعد.",
      disclaimer: "الموعد مبدئي حتى تأكيد فريق المكتب لك هاتفيًا أو عبر الواتساب.",
      submitBtn: "تأكيد طلب الحجز",
      sendingBtn: "جارٍ الحجز…",
      slotHint: "* اختر الوقت المفضل إكمالًا للطلب.",
      successTitle: "تم استلام طلب الحجز",
      successFallback: "تم استلام طلب الحجز؛ سيتواصل معك فريق المكتب لتأكيد الموعد نهائيًا.",
      bookAnotherBtn: "حجز موعد آخر",
      networkError: "تعذّر الإرسال. تحقق من اتصالك وحاول مجددًا.",
      validationError: "يرجى تعبئة جميع الحقول المطلوبة بشكل صحيح.",
    },
  },
  footer: {
    brandSubtitle: SITE.firmNameEn.toUpperCase(),
    description:
      "ممارسة قانونية رصينة ومتكاملة منذ عام 2010 في القضايا المدنية، العقارية، التجارية، الشخصية، الجناحية، الجنائية، تحرير العقود، وتحرير النظام الأساسي للشركات.",
    navTitle: "التنقل",
    servicesTitle: "مجالات الاختصاص",
    contactTitle: "التواصل",
    mapsLink: "موقع المكتب على خرائط Google",
    whatsappAria: "واتساب",
    mailAria: "مراسلة المكتب",
    blogAria: "المعرفة القانونية",
    rights: "جميع الحقوق محفوظة.",
    aboutLink: `عن الأستاذة ${SITE.nameAr}`,
    blogLink: "المعرفة القانونية",
    sinceBadge: "ممارسة مهنية منذ 2010",
  },
  notFound: {
    metaTitle: "الصفحة غير موجودة",
    heading: "الصفحة غير موجودة",
    description:
      "ربما نُقل الرابط أو حُذف. يمكنك العودة إلى الرئيسية، أو تصفح مقالات المعرفة القانونية.",
    homeBtn: "العودة للرئيسية",
    blogBtn: "المعرفة القانونية",
  },
};

const FR_AREAS: PracticeArea[] = [
  {
    id: "civil",
    shortBadge: "Civil",
    title: "Droit civil et contentieux",
    tagline: "Protection des droits, obligations contractuelles et réparation des préjudices",
    text: "Représentation complète dans l’ensemble des actions civiles : résolution, résiliation et nullité des contrats, responsabilité contractuelle et délictuelle, indemnisation des préjudices, recouvrement de créances et administration de la preuve devant toutes les juridictions.",
    tags: [
      "Responsabilité civile et indemnisation",
      "Résolution et nullité des contrats",
      "Recouvrement de créances",
      "Actions possessoires et pétitoires",
      "Voies de recours et appel civil",
    ],
    icon: "scales",
  },
  {
    id: "real-estate",
    shortBadge: "Immobilier",
    title: "Droit immobilier et propriété foncière",
    tagline: "Sécurisation du titre foncier dans chaque transaction ou litige immobilier",
    text: "Traitement rigoureux des dossiers immobiliers : audit du titre de propriété et du registre foncier, immatriculation, actions en revendication et trouble de jouissance, sortie d’indivision et partage, baux d’habitation et commerciaux, ainsi que sûretés et hypothèques.",
    tags: [
      "Titre foncier et immatriculation",
      "Partage et sortie d’indivision",
      "Troubles de jouissance et revendication",
      "Baux civils et commerciaux",
      "Hypothèques et droits réels",
    ],
    icon: "key",
  },
  {
    id: "commercial",
    shortBadge: "Commercial",
    title: "Droit commercial et contentieux des affaires",
    tagline: "Accompagnement stratégique protégeant vos transactions et votre fonds de commerce",
    text: "Assistance des commerçants et sociétés dans leurs litiges et opérations d’affaires : différends entre commerçants, effets de commerce (chèques et lettres de change), cession et nantissement de fonds de commerce, gérance libre, contrats de distribution et procédures de redressement.",
    tags: [
      "Litiges entre commerçants",
      "Effets de commerce et créances",
      "Fonds de commerce et bail commercial",
      "Agence commerciale et distribution",
      "Sauvegarde des entreprises",
    ],
    icon: "building",
  },
  {
    id: "personal",
    shortBadge: "Famille",
    title: "Droit de la famille, statut personnel et successions",
    tagline: "Une approche attentive préservant vos droits et l’intimité familiale",
    text: "Prise en charge des affaires familiales avec humanité et rigueur juridique : mariage, divorce, pension alimentaire, garde et droit de visite, ainsi que dévolution successorale, liquidation et partage des successions, rédaction et exécution de testaments et donations.",
    tags: [
      "Mariage et procédures de divorce",
      "Pension alimentaire et garde",
      "Successions et partage d’héritage",
      "Testaments et donations",
      "Filiation et tutelle",
    ],
    icon: "heart",
  },
  {
    id: "misdemeanor",
    shortBadge: "Correctionnel",
    title: "Affaires correctionnelles (délits)",
    tagline: "Défense vigilante et plaidoirie structurée devant les juridictions correctionnelles",
    text: "Assistance et représentation devant le tribunal correctionnel, tant en défense qu’en qualité de partie civile : délits financiers et chèques sans provision, abus de confiance, escroquerie, atteintes aux personnes, accidents de la circulation, opposition et appel correctionnel.",
    tags: [
      "Plaidoirie devant les chambres correctionnelles",
      "Constitution de partie civile",
      "Délits financiers et chèques",
      "Abus de confiance et escroquerie",
      "Opposition et appel correctionnel",
    ],
    icon: "gavel",
  },
  {
    id: "criminal",
    shortBadge: "Criminel",
    title: "Affaires criminelles majeures",
    tagline: "Présence décisive dès l’enquête préliminaire et l’instruction jusqu’aux assises",
    text: "Défense pénale rigoureuse dans les dossiers criminels sensibles : assistance lors des auditions, devant le juge d’instruction et la chambre d’accusation, rédaction de mémoires de nullités et demandes de mise en liberté provisoire, plaidoirie criminelle et pourvoi en cassation.",
    tags: [
      "Plaidoirie devant la cour criminelle",
      "Assistance devant le juge d’instruction",
      "Chambre d’accusation et liberté provisoire",
      "Exceptions de nullité procédurale",
      "Pourvoi en cassation",
    ],
    icon: "shield",
  },
  {
    id: "contracts",
    shortBadge: "Contrats",
    title: "Rédaction et audit de contrats",
    tagline: "Une ingénierie contractuelle préventive pour prévenir toute ambiguïté ou rupture",
    text: "Rédaction, révision et sécurisation de tous contrats civils, immobiliers et commerciaux : promesses et actes définitifs de vente, contrats de partenariat, de sous-traitance, de prestation de services, d’approvisionnement et de bail, avec clauses de garantie, résolution et règlement des différends.",
    tags: [
      "Promesses et actes de vente",
      "Partenariat, sous-traitance et fourniture",
      "Baux commerciaux et civils",
      "Audit et sécurisation de clauses",
      "Protocoles transactionnels et avenants",
    ],
    icon: "pen",
  },
  {
    id: "corporate-bylaws",
    shortBadge: "Statuts de sociétés",
    title: "Statuts de sociétés et droit corporatif",
    tagline: "Bâtir l’architecture juridique de votre entreprise dès sa constitution",
    text: "Rédaction des statuts constitutifs pour toutes formes sociales (SARL, SUARL, SA), organisation des pouvoirs de gérance et pactes d’associés, rédaction des procès-verbaux d’assemblées générales ordinaires et extraordinaires, augmentation de capital, cession de parts et restructuration.",
    tags: [
      "Rédaction de statuts constitutifs",
      "Formalités d’immatriculation commerciale",
      "Pactes d’associés et gouvernance",
      "Procès-verbaux d’assemblées générales",
      "Cession de parts et modification du capital",
    ],
    icon: "doc",
  },
  {
    id: "arbitration",
    shortBadge: "Arbitrage",
    title: "Arbitrage, médiation et règlement amiable",
    tagline: "Résoudre les différends avec célérité, confidentialité et maîtrise stratégique",
    text: "Rédaction de clauses compromissoires et compromis d’arbitrage, représentation devant les tribunaux arbitraux et centres de médiation, conduite de négociations transactionnelles et rédaction de protocoles d’accord revêtus de la force exécutoire.",
    tags: [
      "Rédaction de clauses compromissoires",
      "Représentation devant les tribunaux arbitraux",
      "Négociation et médiation amiable",
      "Exequatur des sentences arbitrales",
    ],
    icon: "handshake",
  },
  {
    id: "advisory",
    shortBadge: "Conseil",
    title: "Consultations juridiques et accompagnement d’entreprises",
    tagline: "Un éclairage juridique anticipatif avant toute décision stratégique ou patrimoniale",
    text: "Consultations juridiques approfondies, orales ou écrites, destinées aux particuliers et aux dirigeants, avec possibilité d’abonnement annuel d’accompagnement juridique pour le suivi quotidien des contrats, de la conformité et des relations d’affaires.",
    tags: [
      "Avis et mémorandums juridiques écrits",
      "Abonnement juridique annuel d’entreprise",
      "Analyse des risques précontractuels",
      "Suivi des procédures d’exécution",
    ],
    icon: "bulb",
  },
];

const EN_AREAS: PracticeArea[] = [
  {
    id: "civil",
    shortBadge: "Civil Law",
    title: "Civil law and litigation",
    tagline: "Protecting rights, contractual obligations and compensation with solid arguments",
    text: "Comprehensive representation across all civil proceedings: breach, termination and annulment of contracts, contractual and tort liability, damages claims, debt recovery, and evidentiary strategy before every tier of court.",
    tags: [
      "Civil liability & compensation",
      "Contract termination & annulment",
      "Debt recovery & enforcement",
      "Possessory & title claims",
      "Civil appeals & cassation",
    ],
    icon: "scales",
  },
  {
    id: "real-estate",
    shortBadge: "Real Estate",
    title: "Property and real estate law",
    tagline: "Securing property ownership across every transaction and land dispute",
    text: "Meticulous handling of real estate matters: land registry and title due diligence, property registration, ownership confirmation and nuisance actions, partition of co-owned property, residential and commercial leases, and mortgages.",
    tags: [
      "Title verification & land registration",
      "Co-ownership partition",
      "Possession & ownership disputes",
      "Residential & commercial leases",
      "Mortgages & real rights",
    ],
    icon: "key",
  },
  {
    id: "commercial",
    shortBadge: "Commercial",
    title: "Commercial law and business disputes",
    tagline: "Strategic counsel safeguarding your commercial operations and business goodwill",
    text: "Advising merchants and companies in commercial transactions and disputes: inter-business litigation, negotiable instruments (cheques and bills of exchange), protection and sale of business goodwill, management leases, distribution agreements and insolvency rescue.",
    tags: [
      "Commercial & merchant disputes",
      "Cheques, bills & payment claims",
      "Business goodwill & commercial leases",
      "Agency & distribution contracts",
      "Corporate rescue & restructuring",
    ],
    icon: "building",
  },
  {
    id: "personal",
    shortBadge: "Family Law",
    title: "Family law, personal status and inheritance",
    tagline: "Measured advocacy protecting legal entitlements and family privacy",
    text: "Dedicated handling of family and personal status matters with discretion and legal precision: marriage, divorce proceedings, spousal and child maintenance, custody and visitation rights, as well as inheritance certificates, estate liquidation, wills and gifts.",
    tags: [
      "Marriage & divorce proceedings",
      "Maintenance, custody & visitation",
      "Estates & inheritance partition",
      "Wills & lifetime gifts",
      "Filiation & guardianship",
    ],
    icon: "heart",
  },
  {
    id: "misdemeanor",
    shortBadge: "Misdemeanour",
    title: "Misdemeanour proceedings",
    tagline: "Vigilant defence and structured advocacy before criminal misdemeanour courts",
    text: "Representation and defence in misdemeanour cases for both accused individuals and civil claimants: financial and cheque offences, breach of trust, fraud, personal injury and road traffic offences, including oppositions and appeals.",
    tags: [
      "Misdemeanour court advocacy",
      "Civil party claims & damages",
      "Financial & cheque offences",
      "Breach of trust & fraud",
      "Oppositions & criminal appeals",
    ],
    icon: "gavel",
  },
  {
    id: "criminal",
    shortBadge: "Criminal Law",
    title: "Serious criminal defence",
    tagline: "Decisive representation from initial investigation through trial before criminal courts",
    text: "Rigorous criminal defence in serious proceedings: representation during police inquiries, before investigating judges and indictment chambers, procedural nullity briefs and bail applications, trial advocacy and supreme court cassation appeals.",
    tags: [
      "Criminal trial advocacy",
      "Investigating judge representation",
      "Indictment chamber & bail requests",
      "Procedural nullity challenges",
      "Cassation & supreme appeals",
    ],
    icon: "shield",
  },
  {
    id: "contracts",
    shortBadge: "Contracts",
    title: "Contract drafting and review",
    tagline: "Preventive legal drafting that eliminates ambiguity and protects contracting parties",
    text: "Drafting, reviewing and auditing civil, real estate and commercial agreements: preliminary sale agreements and final deeds, joint venture, subcontracting, supply, service and lease contracts, with airtight warranty, termination and dispute clauses.",
    tags: [
      "Sale deeds & preliminary agreements",
      "Partnership, subcontracting & supply",
      "Commercial & civil lease agreements",
      "Contractual risk & clause audits",
      "Settlement deeds & addenda",
    ],
    icon: "pen",
  },
  {
    id: "corporate-bylaws",
    shortBadge: "Corporate Bylaws",
    title: "Company articles of association and formation",
    tagline: "Building a resilient corporate governance structure from incorporation onward",
    text: "Specialised drafting of articles of association across all corporate forms (LLC, single-member LLC, joint-stock companies), governance powers and shareholder agreements, ordinary and extraordinary general meeting minutes, capital increases and share transfers.",
    tags: [
      "Articles of association drafting",
      "Incorporation & commercial registry",
      "Shareholder agreements & governance",
      "General meeting minutes & amendments",
      "Share transfers & capital changes",
    ],
    icon: "doc",
  },
  {
    id: "arbitration",
    shortBadge: "Arbitration",
    title: "Arbitration, mediation and amicable settlement",
    tagline: "Resolving disputes swiftly and confidentially on terms that protect your interests",
    text: "Drafting arbitration clauses and submission agreements, representing clients before arbitral tribunals and mediation centres, and leading settlement negotiations to achieve enforceable, final resolutions.",
    tags: [
      "Arbitration clause drafting",
      "Representation before arbitral tribunals",
      "Mediation & settlement negotiation",
      "Enforcement of arbitral awards",
    ],
    icon: "handshake",
  },
  {
    id: "advisory",
    shortBadge: "Advisory",
    title: "Legal consultations and corporate counsel",
    tagline: "Proactive legal insight before every major business or personal decision",
    text: "In-depth oral and written legal opinions for individuals and businesses, alongside annual retainer arrangements for ongoing corporate legal support covering contracts, commercial risk and daily compliance.",
    tags: [
      "Written legal opinions & memos",
      "Annual corporate legal retainers",
      "Pre-contractual risk assessment",
      "Judgment enforcement follow-through",
    ],
    icon: "bulb",
  },
];

const FR_DICTIONARY: SiteDictionary = {
  locale: "fr",
  dir: "ltr",
  ogLocale: "fr_FR",
  firm: {
    name: "Abir El Waer",
    lawyerTitle: "Maître Abir El Waer",
    firmName: "Cabinet Maître Abir El Waer · Avocate & Conseil Juridique",
    subtitle: "Cabinet d’avocate & conseil juridique · Depuis 2010",
    slogan: "Le droit exige de savoir le défendre",
    subSlogan: "Pratique juridique indépendante depuis 2010",
    address: "Avenue de la Liberté, Immeuble El Mezan, 3e étage — Bureau 302",
    hours: "Lundi – Vendredi : 09 h 00 – 18 h 00 | Samedi sur rendez-vous",
    founderBadge: "Avocate et conseil juridique · Fondatrice du cabinet",
    initials: "A.W",
  },
  nav: {
    skip: "Aller au contenu principal",
    ariaMain: "Navigation principale",
    ariaMobile: "Navigation mobile",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    bookingCta: "Prendre rendez-vous",
    items: [
      { path: "/", label: "Accueil" },
      { path: "/about", label: "Le cabinet" },
      { path: "/services", label: "Domaines d’intervention" },
      { path: "/blog", label: "Actualités juridiques" },
      { path: "/contact", label: "Contact" },
    ],
  },
  home: {
    metaTitle: "Cabinet Maître Abir El Waer | Avocate & Conseil Juridique",
    metaDescription:
      "Cabinet de Maître Abir El Waer, avocate et conseil juridique depuis 2010 : droit civil, immobilier, commercial, famille, pénal, rédaction de contrats et statuts de sociétés.",
    heroBadge: "Maître Abir El Waer · Pratique juridique depuis 2010",
    headlineLine1: "Une défense solide de vos droits.",
    headlineLine2: "Une vision claire pour vos décisions.",
    introBeforeHighlight:
      "Maître Abir El Waer vous accompagne avec un conseil indépendant et une représentation rigoureuse. De l’étude du dossier à la rédaction des actes et à la plaidoirie,",
    introHighlight: "vos intérêts guident chacune de nos démarches.",
    ctaPrimary: "Prendre rendez-vous",
    ctaSecondary: "Découvrir nos domaines",
    coreDomainsLabel: "Domaines d’intervention principaux :",
    portraitTitle: "Maître Abir El Waer",
    portraitRole: "Avocate et conseil juridique · Fondatrice",
    expSuffix: "ans d’expérience · Depuis 2010",
    scrollHint: "Découvrir",
    decisionEyebrow: "Vos intérêts sont notre priorité",
    decisionTitle: "Chaque affaire commence par une décision. Chaque droit mérite une argumentation solide.",
    decisionBody:
      "Depuis 2010, Maître Abir El Waer accompagne les particuliers et les entreprises en matière civile, immobilière, commerciale, familiale et pénale, ainsi que dans la rédaction des contrats et des statuts de sociétés. Chaque dossier bénéficie d’une analyse attentive, d’un conseil indépendant et du strict respect du secret professionnel.",
    decisionLink: "Découvrir le parcours de Maître Abir El Waer",
    decisionSteps: [
      {
        n: "01",
        title: "Comprendre les faits et leur qualification juridique",
        text: "Une étude approfondie des faits et des pièces disponibles avant d’engager toute démarche.",
      },
      {
        n: "02",
        title: "Évaluer les options et les risques",
        text: "Une présentation claire et transparente des voies judiciaires et contractuelles envisageables.",
      },
      {
        n: "03",
        title: "Vous représenter et assurer le suivi",
        text: "Un accompagnement déterminé en contentieux, en négociation et en rédaction d’actes jusqu’à l’exécution.",
      },
    ],
    statsEyebrow: "Notre parcours depuis 2010",
    statsTitle: "Une réputation bâtie sur la confiance et la rigueur, dossier après dossier.",
    stats: [
      {
        value: 16,
        suffix: "+",
        label: "Années d’expérience juridique",
        note: "Pratique continue au barreau et en conseil juridique depuis 2010",
      },
      {
        value: 1150,
        suffix: "+",
        label: "Affaires et dossiers plaidés",
        note: "Contentieux civil, immobilier, commercial, familial et pénal",
      },
      {
        value: 940,
        suffix: "+",
        label: "Contrats et statuts rédigés",
        note: "Actes sur mesure, pactes d’associés et statuts constitutifs de sociétés",
      },
      {
        value: 620,
        suffix: "+",
        label: "Clients et entreprises accompagnés",
        note: "Dirigeants, entrepreneurs et particuliers qui nous accordent leur confiance",
      },
    ],
    servicesEyebrow: "Domaines d’intervention",
    servicesTitle: "Une expertise complète couvrant le contentieux, la défense pénale et la rédaction d’actes.",
    servicesAllLink: "Explorer les dix domaines en détail",
    learnMore: "En savoir plus",
    whyEyebrow: "Pourquoi le cabinet Abir El Waer",
    whyTitle: "De la clarté quand les décisions sont difficiles, de la fermeté quand vos droits sont en jeu.",
    whySubtitle:
      "Quatre exigences professionnelles guident notre approche de l’analyse juridique, de la rédaction d’actes et de la plaidoirie.",
    whyItems: [
      {
        n: "01",
        title: "Intégrité du conseil juridique",
        text: "Nous posons un diagnostic indépendant et lucide : vous connaissez exactement votre position juridique et vos chances réelles.",
      },
      {
        n: "02",
        title: "Solidité de l’argumentation",
        text: "Nos écritures et plaidoiries s’appuient sur un raisonnement juridique approfondi et une jurisprudence maîtrisée.",
      },
      {
        n: "03",
        title: "Précision rédactionnelle",
        text: "Dans chaque contrat et statut de société, chaque clause est calibrée pour protéger vos intérêts et prévenir toute faille d’interprétation.",
      },
      {
        n: "04",
        title: "Confidentialité et suivi personnel",
        text: "Maître Abir El Waer supervise personnellement l’étude et la stratégie de chaque dossier dans le respect absolu du secret professionnel.",
      },
    ],
    methodEyebrow: "Notre méthodologie",
    methodTitle: "Nous ne précipitons jamais une réponse : la compréhension et le diagnostic priment.",
    methodItems: [
      {
        n: "01",
        title: "Écouter et analyser",
        text: "Recueil attentif des faits et examen minutieux de toutes les pièces pour cerner l’objectif réel.",
      },
      {
        n: "02",
        title: "Qualifier et évaluer",
        text: "Détermination de la qualification juridique exacte et évaluation objective des risques et options.",
      },
      {
        n: "03",
        title: "Rédiger et structurer",
        text: "Élaboration de la stratégie contentieuse ou rédaction rigoureuse des contrats et statuts de sociétés.",
      },
      {
        n: "04",
        title: "Plaider et représenter",
        text: "Défense résolue devant l’ensemble des juridictions ou conduite stratégique des négociations amiables.",
      },
      {
        n: "05",
        title: "Suivre l’exécution",
        text: "Accompagnement constant jusqu’au prononcé de la décision définitive et à son exécution effective.",
      },
    ],
    blogEyebrow: "Actualités juridiques",
    blogTitle: "Des éclairages juridiques préventifs pour anticiper le litige.",
    blogSubtitle:
      "Analyses pratiques et guides rédigés par Maître Abir El Waer en droit civil, immobilier, commercial, familial, pénal, rédaction de contrats et droit des sociétés.",
    blogAllLink: "Parcourir toutes les analyses juridiques",
    ctaEyebrow: "Échanger avec l’avocate",
    ctaTitle: "Lorsque votre situation prend une dimension juridique, nous sommes à vos côtés.",
    ctaBody:
      "Que vous souhaitiez rédiger un contrat ou des statuts de société, ou faire face à un litige civil, immobilier, commercial, familial ou pénal, prenez rendez-vous dès aujourd’hui.",
    ctaBookNow: "Prendre rendez-vous maintenant",
  },
  about: {
    metaTitle: "Le cabinet & Maître Abir El Waer",
    metaDescription:
      "Découvrez le cabinet de Maître Abir El Waer, avocate et conseil juridique depuis 2010 : parcours, engagements déontologiques et domaines d’expertise.",
    crumb: "Le cabinet",
    eyebrow: "À propos · Depuis 2010",
    heroTitle: "Cabinet Maître Abir El Waer · Avocate & Conseil Juridique",
    heroDesc:
      "Une pratique fondée sur la rigueur, l’indépendance et la maîtrise de la plaidoirie comme de la rédaction d’actes ; plus de seize ans au service des particuliers et des entreprises.",
    portraitAlt: "Maître Abir El Waer dans son cabinet",
    expCardTitle: "ans de pratique professionnelle (depuis 2010)",
    expCardDesc:
      "Expérience éprouvée en contentieux, défense pénale, rédaction de contrats et statuts de sociétés.",
    founderEyebrow: "La fondatrice et avocate",
    founderTitle: "Maître Abir El Waer — étudier chaque dossier en profondeur avant de conclure.",
    bioParagraphs: [
      "Maître Abir El Waer exerce la profession d’avocate depuis 2010 avec une conviction constante : l’excellence juridique allie exigence déontologique et rigueur méthodologique. En plus de seize années de barreau, elle a développé une pratique reconnue devant les juridictions civiles, immobilières, commerciales, familiales, correctionnelles et criminelles.",
      "Parallèlement à son activité contentieuse, Maître Abir El Waer accorde une place centrale au droit préventif, à travers la rédaction de contrats civils, immobiliers et commerciaux ainsi que la rédaction des statuts de sociétés et l’accompagnement de leur gouvernance — convaincue qu’un acte solidement rédigé prévient les litiges les plus coûteux.",
      "Parce qu’un client pleinement éclairé sur sa position juridique prend de meilleures décisions, Maître Abir El Waer supervise personnellement l’analyse de chaque dossier, la construction de l’argumentaire et l’exposé franc des perspectives et des options les plus adaptées.",
    ],
    credentials: [
      "Exercice continu au barreau depuis 2010",
      "Plaidoirie en droit civil, immobilier et commercial",
      "Représentation en droit de la famille et successions",
      "Assistance et défense en matière correctionnelle et criminelle",
      "Expertise pointue en rédaction et audit de contrats",
      "Rédaction de statuts de sociétés et modifications statutaires",
    ],
    commitEyebrow: "Nos engagements",
    commitTitle: "Notre nom est le gage de notre exigence sur chaque dossier.",
    commitments: [
      "Un avis juridique franc et structuré exposant fidèlement vos droits, les risques et les options disponibles.",
      "Un interlocuteur direct et une supervision personnelle de Maître Abir El Waer sur la stratégie et les actes.",
      "Une confidentialité absolue protégeant chaque pièce, information et échange confiés au cabinet.",
      "Un suivi rigoureux et continu de l’ouverture du dossier jusqu’à l’exécution effective des décisions.",
    ],
    pillarsEyebrow: "Piliers de notre pratique",
    pillarsTitle: "Quatre principes directeurs qui gouvernent chaque dossier confié au cabinet.",
    pillars: [
      {
        title: "Une pratique établie depuis 2010",
        text: "Plus de seize années d’expérience en plaidoirie, conseil et rédaction d’actes dans le respect des traditions du barreau.",
      },
      {
        title: "Secret professionnel absolu",
        text: "L’ensemble de vos documents et échanges demeure strictement protégé par la confidentialité du cabinet, sans exception.",
      },
      {
        title: "Maîtrise pluridisciplinaire",
        text: "Une compétence intégrée en droit civil, immobilier, commercial, familial, pénal et droit des sociétés.",
      },
      {
        title: "Rédaction précise et avis éclairé",
        text: "Nous vous situons avec exactitude face à vos droits et sécurisons vos contrats et statuts avant tout litige.",
      },
    ],
    timelineEyebrow: "Parcours du cabinet (2010 – 2026)",
    timelineTitle: "Étape après étape… seize années d’engagement juridique exigeant.",
    timeline: [
      {
        year: "2010",
        title: "Fondation et début de pratique",
        text: "Lancement de la pratique professionnelle au barreau et devant les tribunaux sur des bases de probité, d’indépendance et d’exigence.",
      },
      {
        year: "2014",
        title: "Consolidation contentieuse",
        text: "Développement soutenu des dossiers civils et immobiliers complexes, du droit de la famille et de la défense pénale.",
      },
      {
        year: "2019",
        title: "Pôle contrats et sociétés",
        text: "Structuration d’une pratique dédiée à la rédaction de contrats d’affaires, de statuts de sociétés et à l’accompagnement des dirigeants.",
      },
      {
        year: "2026",
        title: "Plus de 16 ans de confiance",
        text: "Un cabinet de référence alliant fermeté devant les juridictions et vision préventive en ingénierie contractuelle.",
      },
    ],
    quoteText:
      "« Une argumentation solide ne naît pas de l’abondance des mots, mais de la justesse de la qualification, de la clarté d’analyse et de la précision de l’acte. »",
    quoteAuthor: "— Maître Abir El Waer, Fondatrice du cabinet",
    quoteBook: "Prendre rendez-vous",
    quoteServices: "Découvrir nos domaines",
  },
  services: {
    metaTitle: "Domaines d’intervention",
    metaDescription:
      "Découvrez les dix domaines d’intervention du cabinet Maître Abir El Waer : droit civil, immobilier, commercial, famille, correctionnel, criminel, contrats et statuts de sociétés.",
    crumb: "Domaines d’intervention",
    eyebrow: "Expertises du cabinet · Depuis 2010",
    heroTitle: "Dix domaines d’intervention spécialisés, réunis autour d’un impératif : défendre vos droits.",
    heroDesc:
      "Le cabinet Maître Abir El Waer assure le conseil, la rédaction d’actes et la représentation judiciaire en droit civil, immobilier, commercial, familial, pénal et en droit des sociétés.",
    jumpLabel: "Accès rapide :",
    areaLabelPrefix: "Domaine",
    bookAreaCta: "Prendre rendez-vous pour ce domaine",
    discussMatterCta: "Exposer votre situation",
    scopeLabel: "Périmètre d’intervention et de représentation :",
    methodEyebrow: "Notre méthode de travail",
    methodTitle: "Un processus rigoureux en cinq étapes appliqué à chaque dossier et chaque contrat.",
    methodNote: "Vous restez informé avec précision de l’avancement de votre dossier à chaque étape.",
    crossTitle: "Votre situation relève de plusieurs branches du droit ?",
    crossDesc:
      "De nombreux dossiers mêlent enjeux civils, immobiliers, commerciaux, pénaux ou contractuels. Présentez votre situation à Maître Abir El Waer pour bâtir une stratégie cohérente.",
    crossCta: "Prendre rendez-vous maintenant",
    areas: FR_AREAS,
  },
  blog: {
    metaTitle: "Actualités juridiques",
    metaDescription:
      "Articles et analyses juridiques par Maître Abir El Waer en droit civil, immobilier, commercial, famille, pénal, rédaction de contrats et statuts de sociétés.",
    crumb: "Actualités juridiques",
    eyebrow: "Actualités juridiques · Par Maître Abir El Waer",
    heroTitle: "Des analyses juridiques anticipatives pour prévenir les litiges.",
    heroDesc:
      "Décryptages pratiques, repères législatifs et guides issus de la pratique du cabinet depuis 2010, rédigés avec clarté pour les particuliers et les entreprises.",
    ctaTitle: "Vous avez une question juridique ou un contrat à faire relire ?",
    ctaDesc:
      "Contactez directement le cabinet Maître Abir El Waer pour obtenir une évaluation précise de votre situation.",
    ctaBook: "Prendre rendez-vous",
    ctaContact: "Envoyer un message",
    searchPlaceholder: "Rechercher dans les publications…",
    searchAria: "Rechercher dans les publications juridiques",
    browsePrefix: "Parcourir par domaine",
    browseUnitSingular: "article juridique",
    browseUnitPlural: "articles juridiques",
    allCategory: "Tous",
    featuredBadge: "Article à la une",
    readArticle: "Lire l’analyse",
    minReadSuffix: "min de lecture",
    noResults: "Aucun article ne correspond à votre recherche actuelle.",
    resetFilters: "Afficher tous les articles",
    emptyPlaceholder: "Préparation des publications juridiques…",
    disclaimerTitle: "Avertissement professionnel :",
    disclaimerBody:
      "Cet article a une vocation d’information juridique générale et ne remplace pas une consultation personnalisée ; chaque dossier comporte des faits et pièces propres qui requièrent un examen individuel.",
    authorRole:
      "Avocate et conseil juridique depuis 2010, fondatrice du cabinet Maître Abir El Waer. Spécialisée en droit civil, immobilier, commercial, familial, pénal, rédaction de contrats et statuts de sociétés.",
    consultBtn: "Consulter le cabinet",
    relatedTitle: "Articles juridiques connexes",
    notFoundTitle: "Article introuvable",
    readOriginalArabic: "Lire la version originale en arabe",
    arabicOnlyBanner:
      "Cet article a été publié en langue arabe. Consultez ci-dessous la version originale complète.",
  },
  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Contactez le cabinet de Maître Abir El Waer pour toute question juridique, demande de conseil ou rédaction de contrats et statuts de sociétés.",
    crumb: "Contact",
    eyebrow: "Contacter le cabinet",
    heroTitle: "Exposez-nous votre question juridique… nous en assurons l’analyse et la rédaction.",
    heroDesc:
      "Transmettez les éléments essentiels de votre dossier ou projet contractuel ; le cabinet Maître Abir El Waer vous répondra en toute confidentialité.",
    formTitle: "Envoyer les détails de votre demande",
    formSubtitle: "Toutes les informations et pièces transmises sont couvertes par le secret professionnel de l’avocat.",
    directTitle: "Coordonnées directes",
    officePhotoAlt: "Plaque du cabinet : « CABINET D'AVOCATE — Abir Elwaer — Avocate — CODE CIVIL », rue de la Liberté, bâtiment Le Balance, 3e étage",
    mapsLink: "Localiser le cabinet sur Google Maps",
    whatsappCta: "Écrire directement sur WhatsApp",
    faqTitle: "Questions fréquentes avant de nous contacter",
    faqs: [
      {
        q: "Comment se déroule l’analyse lors de la première consultation ?",
        a: "Maître Abir El Waer examine les faits et les documents disponibles afin de vous fournir un diagnostic juridique clair, exposant votre situation, les chances de succès et la voie procédurale ou contractuelle la plus adaptée.",
      },
      {
        q: "Sous quel délai le cabinet répond-il aux demandes en ligne ?",
        a: "Nous répondons à toutes les demandes sous 24 heures ouvrées. Une priorité immédiate est accordée aux dossiers comportant des délais de recours ou des convocations imminentes.",
      },
      {
        q: "Est-il possible de confier au cabinet la rédaction de contrats ou de statuts à distance ?",
        a: "Oui. Nous assurons la rédaction et l’audit de contrats, de statuts de sociétés et de procès-verbaux à distance, avec des échanges en visioconférence pour valider chaque clause avant finalisation.",
      },
    ],
    form: {
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom et prénom",
      emailLabel: "Adresse e-mail",
      phoneLabel: "Téléphone / WhatsApp",
      subjectLabel: "Objet de la demande ou du contrat",
      subjectPlaceholder: "Ex. : Rédaction de statuts de société / Litige immobilier",
      messageLabel: "Exposé de la situation",
      messagePlaceholder: "Décrivez brièvement votre situation, son contexte et l’objectif recherché.",
      privacyNote:
        "En envoyant ce formulaire, vous acceptez le traitement de vos données uniquement pour l’étude de votre demande, sous couvert du secret professionnel.",
      submitBtn: "Envoyer votre demande",
      sendingBtn: "Envoi en cours…",
      successTitle: "Merci pour votre message",
      successFallback: "Votre demande a bien été reçue. Le cabinet vous recontactera dans les plus brefs délais.",
      sendAnotherBtn: "Envoyer une autre demande",
      networkError: "Envoi impossible. Vérifiez votre connexion et réessayez.",
      validationError: "Veuillez vérifier les champs obligatoires et réessayer.",
    },
  },
  booking: {
    metaTitle: "Prendre rendez-vous",
    metaDescription:
      "Réservez une consultation juridique auprès du cabinet Maître Abir El Waer en droit civil, immobilier, commercial, familial, pénal, contrats ou droit des sociétés.",
    crumb: "Rendez-vous",
    eyebrow: "Première étape",
    heroTitle: "Planifiez votre consultation juridique dès aujourd’hui.",
    heroDesc: "Une consultation structurée peut vous épargner de longs mois de procédure. Choisissez votre créneau, nous préparons la suite.",
    formTitle: "Formulaire de rendez-vous",
    formRequiredBefore: "Les champs marqués d’un ",
    formRequiredAfter: " sont obligatoires. Vos données demeurent strictement confidentielles.",
    stepsTitle: "Comment se déroule la réservation ?",
    steps: [
      { n: "01", t: "Choisir le domaine", d: "Indiquez la matière concernée pour préparer l’entretien en amont." },
      { n: "02", t: "Sélectionner le créneau", d: "Choisissez la date et l’heure qui vous conviennent parmi les plages disponibles." },
      { n: "03", t: "Confirmation du cabinet", d: "Notre équipe vous recontacte sous un jour ouvré pour confirmer le rendez-vous." },
    ],
    directTitle: "Vous préférez un contact direct ?",
    directDesc: "Appelez-nous ou écrivez-nous sur WhatsApp aux horaires d’ouverture. Lundi – Vendredi : 09 h 00 – 18 h 00 | Samedi sur rendez-vous.",
    whatsappBtn: "Discussion WhatsApp",
    urgentTitle: "Demandes urgentes :",
    urgentDesc:
      "En cas de mesure conservatoire, délai de recours proche ou convocation imminente, précisez-le dans votre message et contactez-nous directement par téléphone.",
    form: {
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom et prénom",
      phoneLabel: "Téléphone / WhatsApp",
      emailLabel: "Adresse e-mail",
      areaLabel: "Domaine juridique concerné",
      areaPlaceholder: "Sélectionnez un domaine…",
      generalOption: "Consultation générale / Autre",
      dateLabel: "Date souhaitée",
      timeLabel: "Horaire souhaité",
      notesLabel: "Résumé succinct de votre dossier (optionnel)",
      notesPlaceholder: "Quelques lignes sur votre situation pour préparer l’entretien.",
      disclaimer: "La demande de rendez-vous reste soumise à confirmation par téléphone ou WhatsApp.",
      submitBtn: "Confirmer la demande de rendez-vous",
      sendingBtn: "Enregistrement…",
      slotHint: "* Sélectionnez un créneau horaire pour finaliser votre demande.",
      successTitle: "Demande de rendez-vous enregistrée",
      successFallback:
        "Votre demande a bien été reçue. Notre équipe vous contactera prochainement pour confirmer définitivement le rendez-vous.",
      bookAnotherBtn: "Demander un autre rendez-vous",
      networkError: "Envoi impossible. Vérifiez votre connexion et réessayez.",
      validationError: "Veuillez renseigner correctement tous les champs obligatoires.",
    },
  },
  footer: {
    brandSubtitle: "ABIR EL WAER LAW FIRM",
    description:
      "Pratique juridique indépendante et rigoureuse depuis 2010 en droit civil, immobilier, commercial, familial, correctionnel, criminel, rédaction de contrats et statuts de sociétés.",
    navTitle: "Navigation",
    servicesTitle: "Domaines d’intervention",
    contactTitle: "Contact",
    mapsLink: "Localiser sur Google Maps",
    whatsappAria: "WhatsApp",
    mailAria: "Contacter le cabinet par e-mail",
    blogAria: "Actualités juridiques",
    rights: "Tous droits réservés.",
    aboutLink: "À propos de Maître Abir El Waer",
    blogLink: "Actualités juridiques",
    sinceBadge: "Cabinet établi depuis 2010",
  },
  notFound: {
    metaTitle: "Page introuvable",
    heading: "Page introuvable",
    description:
      "Ce lien a peut-être été déplacé ou supprimé. Vous pouvez revenir à l’accueil ou consulter nos analyses juridiques.",
    homeBtn: "Retour à l’accueil",
    blogBtn: "Actualités juridiques",
  },
};

const EN_DICTIONARY: SiteDictionary = {
  locale: "en",
  dir: "ltr",
  ogLocale: "en_GB",
  firm: {
    name: "Abir El Waer",
    lawyerTitle: "Abir El Waer, Attorney at Law",
    firmName: "Abir El Waer Law Firm & Legal Consultations",
    subtitle: "Law firm & legal consultations · Since 2010",
    slogan: "Justice demands skilled advocacy",
    subSlogan: "Independent legal practice since 2010",
    address: "Avenue de la Liberté, El Mezan Building, 3rd Floor — Office 302",
    hours: "Monday – Friday: 09:00 – 18:00 | Saturday by appointment",
    founderBadge: "Attorney at Law & Legal Counsel · Founder",
    initials: "A.W",
  },
  nav: {
    skip: "Skip to main content",
    ariaMain: "Main navigation",
    ariaMobile: "Mobile navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    bookingCta: "Book a consultation",
    items: [
      { path: "/", label: "Home" },
      { path: "/about", label: "About the firm" },
      { path: "/services", label: "Practice areas" },
      { path: "/blog", label: "Legal insights" },
      { path: "/contact", label: "Contact" },
    ],
  },
  home: {
    metaTitle: "Abir El Waer Law Firm | Legal Consultations & Advocacy",
    metaDescription:
      "Abir El Waer Law Firm & Legal Consultations — independent advocacy and legal drafting since 2010 across civil, real estate, commercial, family, criminal law, contracts and corporate bylaws.",
    heroBadge: "Abir El Waer · Independent legal practice since 2010",
    headlineLine1: "Steadfast defence of your rights.",
    headlineLine2: "Clarity for every decision.",
    introBeforeHighlight:
      "Abir El Waer provides independent advice and careful legal representation. From reviewing your case to drafting agreements and appearing in court,",
    introHighlight: "your interests guide every step.",
    ctaPrimary: "Book a consultation",
    ctaSecondary: "Explore practice areas",
    coreDomainsLabel: "Core practice areas:",
    portraitTitle: "Abir El Waer",
    portraitRole: "Attorney at Law & Legal Counsel · Founder",
    expSuffix: "years of experience · Since 2010",
    scrollHint: "Explore",
    decisionEyebrow: "Your interests come first",
    decisionTitle: "Every legal matter starts with a decision. Every right deserves a sound argument.",
    decisionBody:
      "Since 2010, Abir El Waer has assisted individuals and businesses with civil, property, commercial, family and criminal matters, as well as contracts and company formation documents. Each case receives careful assessment, independent advice and strict professional confidentiality.",
    decisionLink: "Discover Abir El Waer’s legal practice",
    decisionSteps: [
      {
        n: "01",
        title: "Understand the facts and legal framework",
        text: "A careful review of the facts and available documents before taking any legal step.",
      },
      {
        n: "02",
        title: "Assess options and risks",
        text: "A clear, candid explanation of the available judicial and contractual pathways.",
      },
      {
        n: "03",
        title: "Represent you and follow through",
        text: "Dedicated support across litigation, negotiations and drafting through final enforcement.",
      },
    ],
    statsEyebrow: "Track record since 2010",
    statsTitle: "A professional record built on trust and rigour, matter by matter.",
    stats: [
      {
        value: 16,
        suffix: "+",
        label: "Years of legal experience",
        note: "Continuous practice in advocacy and legal counsel since 2010",
      },
      {
        value: 1150,
        suffix: "+",
        label: "Cases & litigation files",
        note: "Representation across civil, property, commercial, family and criminal courts",
      },
      {
        value: 940,
        suffix: "+",
        label: "Contracts & corporate bylaws drafted",
        note: "Tailored commercial agreements, shareholder pacts and articles of association",
      },
      {
        value: 620,
        suffix: "+",
        label: "Clients & businesses advised",
        note: "Companies, entrepreneurs and individuals who trust our firm",
      },
    ],
    servicesEyebrow: "Practice areas",
    servicesTitle: "Comprehensive counsel spanning litigation, criminal defence, contracts and corporate law.",
    servicesAllLink: "Explore all ten practice areas",
    learnMore: "Learn more",
    whyEyebrow: "Why Abir El Waer Law Firm",
    whyTitle: "Clarity when decisions are hard; strength when your rights are on the line.",
    whySubtitle:
      "Four professional standards govern how we evaluate files, draft agreements and argue before the courts.",
    whyItems: [
      {
        n: "01",
        title: "Candid legal judgment",
        text: "We deliver an independent, honest assessment — telling you where you truly stand rather than offering empty reassurance.",
      },
      {
        n: "02",
        title: "Rigorous courtroom advocacy",
        text: "Every brief and oral argument is grounded in thorough statutory analysis and established case law.",
      },
      {
        n: "03",
        title: "Precision contract drafting",
        text: "In contracts and corporate bylaws, every word and clause is calibrated to protect your interests and eliminate loopholes.",
      },
      {
        n: "04",
        title: "Confidentiality & personal oversight",
        text: "Abir El Waer personally oversees the strategy and drafting of each matter under strict professional secrecy.",
      },
    ],
    methodEyebrow: "Our methodology",
    methodTitle: "We never rush an answer; deep understanding and accurate diagnosis come first.",
    methodItems: [
      {
        n: "01",
        title: "Listen & gather",
        text: "Careful review of the facts and supporting evidence to grasp the full context and goal.",
      },
      {
        n: "02",
        title: "Qualify & assess",
        text: "Establishing the exact legal framework and objectively weighing risks and options.",
      },
      {
        n: "03",
        title: "Draft & structure",
        text: "Building the litigation strategy or drafting airtight contracts and company bylaws.",
      },
      {
        n: "04",
        title: "Advocate & represent",
        text: "Resolute representation before the courts or strategic leadership in settlement talks.",
      },
      {
        n: "05",
        title: "Follow through",
        text: "Standing beside you until final judgment and practical enforcement of your rights.",
      },
    ],
    blogEyebrow: "Legal insights",
    blogTitle: "Preventive legal perspectives to resolve disputes before they arise.",
    blogSubtitle:
      "Practical analysis and guides authored by Abir El Waer across civil, real estate, commercial, family, criminal law, contract drafting and corporate governance.",
    blogAllLink: "Browse all legal insights",
    ctaEyebrow: "Speak with counsel",
    ctaTitle: "When your matter takes a legal turn, we stand firmly beside you.",
    ctaBody:
      "Whether you are drafting a contract or corporate bylaws, or facing a civil, property, commercial, family or criminal dispute, book a consultation today.",
    ctaBookNow: "Book a consultation now",
  },
  about: {
    metaTitle: "About the firm & Abir El Waer",
    metaDescription:
      "Learn about Abir El Waer Law Firm & Legal Consultations — independent advocacy, preventive contract drafting and corporate counsel since 2010.",
    crumb: "About the firm",
    eyebrow: "About us · Since 2010",
    heroTitle: "Abir El Waer Law Firm & Legal Consultations",
    heroDesc:
      "A legal practice anchored in integrity, independence and mastery of both courtroom advocacy and preventive drafting — serving individuals and businesses for over sixteen years.",
    portraitAlt: "Abir El Waer in her law office",
    expCardTitle: "years in legal practice (since 2010)",
    expCardDesc:
      "Proven experience across civil litigation, criminal defence, contract drafting and corporate bylaws.",
    founderEyebrow: "Founder & Principal Attorney",
    founderTitle: "Abir El Waer — examining every file in depth before offering counsel.",
    bioParagraphs: [
      "Abir El Waer began her legal practice in 2010 guided by a clear principle: true advocacy unites ethical integrity with analytical rigour. Over more than sixteen years at the Bar, she has built a respected track record representing clients in civil, real estate, commercial, family, misdemeanour and serious criminal matters.",
      "Alongside courtroom litigation across every tier of jurisdiction, Abir El Waer places dedicated emphasis on preventive law — drafting and auditing civil, property and commercial contracts as well as company articles of association and corporate governance structures, knowing that airtight agreements prevent costly disputes.",
      "Believing that well-informed clients make stronger decisions, Abir El Waer personally supervises the assessment of every matter, crafts the legal strategy, and provides candid advice on prospects and the most effective path forward.",
    ],
    credentials: [
      "Continuous legal practice at the Bar since 2010",
      "Litigation across civil, property and commercial courts",
      "Dedicated family law and estate settlement counsel",
      "Defence & representation in misdemeanour and criminal trials",
      "Specialised drafting and audit of complex contracts",
      "Company articles of association and corporate restructuring",
    ],
    commitEyebrow: "Our commitments",
    commitTitle: "Our name is the benchmark for every case and contract we handle.",
    commitments: [
      "Candid, structured legal opinions explaining your actual legal standing, risks and viable routes.",
      "Direct communication and personal oversight by Abir El Waer over strategy, pleadings and deeds.",
      "Absolute professional confidentiality surrounding every document and detail entrusted to the firm.",
      "Consistent follow-through from initial file intake to final judgment and enforcement.",
    ],
    pillarsEyebrow: "Pillars of practice",
    pillarsTitle: "Four enduring principles that govern every matter entrusted to our firm.",
    pillars: [
      {
        title: "Established practice since 2010",
        text: "Over sixteen years of litigation, advisory and drafting grounded in the highest standards of the legal profession.",
      },
      {
        title: "Strict professional secrecy",
        text: "Every fact, file and document shared with our firm remains safeguarded under absolute confidentiality.",
      },
      {
        title: "Integrated multi-disciplinary scope",
        text: "Coordinated representation spanning civil, real estate, commercial, family, criminal and corporate law.",
      },
      {
        title: "Precision drafting & sound counsel",
        text: "Clear assessment of your position alongside airtight contracts and bylaws that pre-empt disputes.",
      },
    ],
    timelineEyebrow: "Firm milestones (2010 – 2026)",
    timelineTitle: "Milestone by milestone… sixteen years of dedicated legal craftsmanship.",
    timeline: [
      {
        year: "2010",
        title: "Founding & admission to practice",
        text: "Establishment of the law office grounded in independence, integrity and meticulous legal research.",
      },
      {
        year: "2014",
        title: "Expansion across litigation tiers",
        text: "Broadening courtroom advocacy into complex real estate and civil disputes, family estates, and criminal defence.",
      },
      {
        year: "2019",
        title: "Contracts & corporate desk",
        text: "Dedicated focus on preventive contract drafting, company articles of association and ongoing corporate counsel.",
      },
      {
        year: "2026",
        title: "16+ years of client trust",
        text: "A full-service law firm balancing decisive courtroom advocacy with forward-looking contractual clarity.",
      },
    ],
    quoteText:
      "“A persuasive argument is never built on excess words, but on precise understanding, sound legal framing and disciplined drafting.”",
    quoteAuthor: "— Abir El Waer, Founder & Attorney at Law",
    quoteBook: "Book a consultation",
    quoteServices: "Explore practice areas",
  },
  services: {
    metaTitle: "Practice areas",
    metaDescription:
      "Explore the ten practice areas of Abir El Waer Law Firm: civil, real estate, commercial, family, misdemeanour, criminal defence, contracts and corporate bylaws.",
    crumb: "Practice areas",
    eyebrow: "Areas of expertise · Since 2010",
    heroTitle: "Ten specialised practice areas united by one priority: protecting your legal position.",
    heroDesc:
      "Abir El Waer Law Firm provides litigation, advisory and legal drafting services across civil, property, commercial, family, criminal and corporate law.",
    jumpLabel: "Jump to area:",
    areaLabelPrefix: "Practice",
    bookAreaCta: "Book a consultation in this area",
    discussMatterCta: "Discuss your matter with us",
    scopeLabel: "Scope of representation & counsel:",
    methodEyebrow: "How we work",
    methodTitle: "A disciplined five-stage methodology applied to every case and agreement.",
    methodNote: "You remain clearly informed of your file’s progress at every stage.",
    crossTitle: "Does your matter span multiple areas of law?",
    crossDesc:
      "Many legal matters involve overlapping civil, commercial, real estate, criminal or contractual issues. Present your file to Abir El Waer to build a unified strategy.",
    crossCta: "Book a consultation now",
    areas: EN_AREAS,
  },
  blog: {
    metaTitle: "Legal insights",
    metaDescription:
      "Legal articles and practical guides by Abir El Waer covering civil law, real estate, commerce, family estates, criminal defence, contracts and corporate bylaws.",
    crumb: "Legal insights",
    eyebrow: "Legal insights · By Abir El Waer",
    heroTitle: "Proactive legal perspectives to prevent disputes before they arise.",
    heroDesc:
      "Rigorous analysis, statutory guidance and practical checklists drawn from the firm’s experience since 2010, written clearly for clients and businesses.",
    ctaTitle: "Have a legal question or an agreement to review?",
    ctaDesc:
      "Reach out directly to Abir El Waer Law Firm for a thorough assessment of your legal position.",
    ctaBook: "Book a consultation",
    ctaContact: "Send an inquiry",
    searchPlaceholder: "Search legal insights…",
    searchAria: "Search legal insights",
    browsePrefix: "Browse by practice area",
    browseUnitSingular: "legal insight",
    browseUnitPlural: "legal insights",
    allCategory: "All",
    featuredBadge: "Featured insight",
    readArticle: "Read analysis",
    minReadSuffix: "min read",
    noResults: "No insights match your current search.",
    resetFilters: "Show all insights",
    emptyPlaceholder: "Preparing legal insights…",
    disclaimerTitle: "Professional notice:",
    disclaimerBody:
      "This article is provided for general legal information only and does not substitute for direct legal advice; every matter turns on its own specific facts and evidence.",
    authorRole:
      "Attorney at Law & Legal Counsel since 2010, founder of Abir El Waer Law Firm. Specialising in civil, property, commercial, family, criminal law, contracts and corporate bylaws.",
    consultBtn: "Consult the firm",
    relatedTitle: "Related legal insights",
    notFoundTitle: "Article not found",
    readOriginalArabic: "Read the original Arabic article",
    arabicOnlyBanner:
      "This article was published in Arabic. You can read the complete original text below.",
  },
  contact: {
    metaTitle: "Contact",
    metaDescription:
      "Contact Abir El Waer Law Firm & Legal Consultations regarding civil, real estate, commercial, family or criminal matters, contract drafting or company formation.",
    crumb: "Contact",
    eyebrow: "Get in touch",
    heroTitle: "Share your legal matter… leave the legal framing and drafting to us.",
    heroDesc:
      "Submit the key details of your case or drafting request, and Abir El Waer Law Firm will respond in strict professional confidence.",
    formTitle: "Send details of your matter",
    formSubtitle: "All details and documents submitted are protected by attorney–client confidentiality.",
    directTitle: "Direct contact details",
    officePhotoAlt: "Office sign reading “CABINET D'AVOCATE — Abir Elwaer — Avocate — CODE CIVIL”, on Liberty Street, The Balance Building, third floor",
    mapsLink: "View office on Google Maps",
    whatsappCta: "Message directly on WhatsApp",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "How is a case assessed during the first consultation?",
        a: "Abir El Waer reviews your facts and available documents to give you a candid legal diagnosis covering your legal position, realistic prospects and the most effective procedural or contractual route.",
      },
      {
        q: "How quickly does the firm reply to messages and inquiries?",
        a: "We respond to all inquiries within 24 business hours, giving immediate priority to matters involving urgent filing deadlines or upcoming court hearings.",
      },
      {
        q: "Can I instruct the firm remotely to draft contracts or corporate bylaws?",
        a: "Yes. We provide remote drafting and review of contracts, company articles of association and general meeting minutes, supported by video consultations to align on every clause before finalisation.",
      },
    ],
    form: {
      nameLabel: "Full name",
      namePlaceholder: "Your full name",
      emailLabel: "Email address",
      phoneLabel: "Phone / WhatsApp",
      subjectLabel: "Subject or contract type",
      subjectPlaceholder: "e.g. Company bylaws drafting / Property dispute",
      messageLabel: "Details of your matter",
      messagePlaceholder: "Briefly outline what happened, when it occurred, and the outcome you are seeking.",
      privacyNote:
        "By submitting this form, you consent to the processing of your information solely to respond to your inquiry, under strict confidentiality.",
      submitBtn: "Send your inquiry",
      sendingBtn: "Sending…",
      successTitle: "Thank you for contacting us",
      successFallback: "Your inquiry has been received. Our firm will get back to you shortly.",
      sendAnotherBtn: "Send another message",
      networkError: "Unable to send. Please check your connection and try again.",
      validationError: "Please check all required fields and try again.",
    },
  },
  booking: {
    metaTitle: "Book a consultation",
    metaDescription:
      "Schedule a legal consultation with Abir El Waer Law Firm for civil, property, commercial, family, criminal matters, contract drafting or corporate bylaws.",
    crumb: "Book consultation",
    eyebrow: "First step",
    heroTitle: "Book your legal consultation today.",
    heroDesc: "One structured consultation can spare you months of avoidable litigation. Choose your preferred slot and we will handle the rest.",
    formTitle: "Consultation request",
    formRequiredBefore: "Fields marked with ",
    formRequiredAfter: " are required. All information is handled in strict confidence.",
    stepsTitle: "How booking works",
    steps: [
      { n: "01", t: "Select practice area", d: "Identify your legal topic so our team can prepare in advance." },
      { n: "02", t: "Pick date & time", d: "Choose a convenient date and time slot from our availability." },
      { n: "03", t: "Confirmation", d: "Our team contacts you within one business day to confirm your slot." },
    ],
    directTitle: "Prefer direct contact?",
    directDesc: "Call us or message us on WhatsApp during office hours. Monday – Friday: 09:00 – 18:00 | Saturday by appointment.",
    whatsappBtn: "Chat on WhatsApp",
    urgentTitle: "Urgent matters:",
    urgentDesc:
      "If your matter involves an imminent hearing, interim order or statutory deadline, note this in your summary and call us directly.",
    form: {
      nameLabel: "Full name",
      namePlaceholder: "Your full name",
      phoneLabel: "Phone / WhatsApp",
      emailLabel: "Email address",
      areaLabel: "Practice area",
      areaPlaceholder: "Select a practice area…",
      generalOption: "General consultation / Other",
      dateLabel: "Preferred date",
      timeLabel: "Preferred time",
      notesLabel: "Brief summary of your matter (optional)",
      notesPlaceholder: "A few lines about your matter so our team can prepare ahead of your meeting.",
      disclaimer: "Appointment requests remain provisional until confirmed by phone or WhatsApp.",
      submitBtn: "Confirm consultation request",
      sendingBtn: "Booking…",
      slotHint: "* Please select a preferred time slot to complete your request.",
      successTitle: "Consultation request received",
      successFallback:
        "Your request has been received. Our team will contact you shortly to confirm your appointment.",
      bookAnotherBtn: "Book another appointment",
      networkError: "Unable to submit. Please check your connection and try again.",
      validationError: "Please fill in all required fields accurately.",
    },
  },
  footer: {
    brandSubtitle: "ABIR EL WAER LAW FIRM",
    description:
      "Independent legal practice since 2010 spanning civil, property, commercial, family, misdemeanour and criminal law, contract drafting and company articles of association.",
    navTitle: "Navigation",
    servicesTitle: "Practice areas",
    contactTitle: "Contact",
    mapsLink: "View office on Google Maps",
    whatsappAria: "WhatsApp",
    mailAria: "Email the firm",
    blogAria: "Legal insights",
    rights: "All rights reserved.",
    aboutLink: "About Abir El Waer",
    blogLink: "Legal insights",
    sinceBadge: "Practising since 2010",
  },
  notFound: {
    metaTitle: "Page not found",
    heading: "Page not found",
    description:
      "This link may have been moved or removed. You can return to the home page or browse our legal insights.",
    homeBtn: "Back to home",
    blogBtn: "Legal insights",
  },
};

export function getDictionary(locale: SiteLocale): SiteDictionary {
  if (locale === "fr") return FR_DICTIONARY;
  if (locale === "en") return EN_DICTIONARY;
  return AR_DICTIONARY;
}
