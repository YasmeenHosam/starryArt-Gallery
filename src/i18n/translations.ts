import type { Language } from '../types/portfolio';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    skipToContent: string;
    primaryLabel: string;
    mobileLabel: string;
    langSwitcherLabel: string;
    langNames: Record<Language, string>;
    home: string;
    services: string;
    beforeAfter: string;
    work: string;
    about: string;
    contact: string;
    getQuote: string;
    menu: string;
    closeMenu: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    hireLink: string;
    proofStripLabel: string;
    scrollCue: string;
    artworkAlt: string;
    plaqueTitle: string;
    plaqueMeta: string;
    availabilityBadge: string;
    plaqueBeforeAfterCta: string;
    plaqueQuoteCta: string;
    plaqueRemoteCta: string;
  };
  services: {
    title: string;
    description: string;
    viewAll: string;
    turnaroundLabel: string;
    requestService: string;
    viewCategoryWork: string;
  };
  comparison: {
    title: string;
    description: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    dragHintTouch: string;
    inspectProject: string;
    selectStudy: string;
    platePrefix: string;
    sliderValueText: string;
    imageLoading: string;
    imageError: string;
  };
  work: {
    title: string;
    description: string;
    allFilter: string;
    openCase: string;
    compareBadge: string;
    viewPortfolio: string;
    itemsCount: string;
    plateLabel: string;
    emptyTitle: string;
    emptyReset: string;
    filterShort: Record<'portrait' | 'commercial' | 'wedding' | 'color', string>;
  };
  process: {
    title: string;
    description: string;
    stepPrefix: string;
    toolsHeading: string;
    toolsSoftwareHeading: string;
    toolsCraftHeading: string;
    extraStandards: string[];
    faqHeading: string;
    faqs: { q: string; a: string }[];
  };
  about: {
    title: string;
    lead: string;
    body1: string;
    body2: string;
    availabilityFreelance: string;
    availabilityRemote: string;
    downloadCv: string;
    hireBtn: string;
    freelanceBtn: string;
    photoAlt: string;
    yearsLabel: string;
    projectsLabel: string;
    turnaroundLabel: string;
    retentionLabel: string;
    testimonialsTitle: string;
  };
  contact: {
    title: string;
    description: string;
    ctaQuote: string;
    ctaRemote: string;
    copyEmail: string;
    emailCopied: string;
    copyFallback: string;
    newTabLabel: string;
    footerTagline: string;
    rights: string;
  };
  lightbox: {
    close: string;
    before: string;
    after: string;
    compareMode: string;
    compareShort: string;
    sideBySideMode: string;
    sideBySideShort: string;
    keysHint: string;
    clientLabel: string;
    yearLabel: string;
    profileLabel: string;
    temperatureLabel: string;
    dynamicRangeLabel: string;
    hoursLabel: string;
    hoursUnit: string;
    gradingNotesTitle: string;
    deliverablesTitle: string;
    softwareTitle: string;
    inquireSimilar: string;
    externalLink: string;
    previous: string;
    next: string;
    counterLabel: string;
  };
  quoteModal: {
    title: string;
    subtitle: string;
    tabFreelance: string;
    tabRemote: string;
    referencePlateLabel: string;
    optionalTag: string;
    requiredLegend: string;
    preSubmitNote: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabelFreelance: string;
    companyLabelRemote: string;
    companyPlaceholder: string;
    serviceLabel: string;
    roleLabel: string;
    serviceOptions: {
      custom: string;
    };
    roleOptions: {
      fullTime: string;
      partTime: string;
      retainer: string;
    };
    budgetLabel: string;
    budgetPlaceholder: string;
    compensationLabel: string;
    compensationPlaceholder: string;
    timelineLabel: string;
    timelinePlaceholder: string;
    startDateLabel: string;
    startDatePlaceholder: string;
    messageLabelFreelance: string;
    messageLabelRemote: string;
    messagePlaceholder: string;
    messagePlaceholderRemote: string;
    briefPreviewLabel: string;
    clearAndClose: string;
    downloadCv: string;
    briefLabels: {
      subjectFreelance: string;
      subjectRemote: string;
      typeLabel: string;
      typeFreelance: string;
      typeRemote: string;
      nameLabel: string;
      emailLabel: string;
      companyLabel: string;
      serviceLabel: string;
      roleLabel: string;
      budgetLabel: string;
      compensationLabel: string;
      timelineLabel: string;
      startDateLabel: string;
      referenceLabel: string;
    };
    submitFreelance: string;
    submitRemote: string;
    submitting: string;
    errorName: string;
    errorMessage: string;
    errorRequired: string;
    errorEmail: string;
    errorSubmit: string;
    successTitle: string;
    successMessage: string;
    readyTitle: string;
    readyMessage: string;
    successMailtoHint: string;
    openMailClient: string;
    copyBrief: string;
    briefCopied: string;
    copyEmail: string;
    emailCopied: string;
    copyFallback: string;
    discardConfirm: string;
    discardKeep: string;
    discardDrop: string;
    close: string;
    sendAnother: string;
  };
}

export function formatPlateCount(lang: Language, count: number): string {
  const rule = new Intl.PluralRules(lang).select(count);
  if (lang === 'ar') {
    if (count === 0) return 'لا توجد لوحات';
    if (rule === 'one') return 'لوحة واحدة';
    if (rule === 'two') return 'لوحتان';
    if (rule === 'few') return `${count} لوحات`;
    return `${count} لوحة`;
  }
  if (lang === 'de') {
    return `${count} ${rule === 'one' ? 'Tafel' : 'Tafeln'}`;
  }
  return `${count} ${rule === 'one' ? 'plate' : 'plates'}`;
}

export const translations: Record<Language, Translations> = {
  en: {
    meta: {
      title: 'Starry Art — Photo Editing & Color Grading Portfolio',
      description:
        'High-end photo retouching, color grading, and restoration portfolio by Mohamed Emad. Available for freelance commissions and remote roles.',
    },
    nav: {
      skipToContent: 'Skip to main content',
      primaryLabel: 'Primary navigation',
      mobileLabel: 'Mobile navigation',
      langSwitcherLabel: 'Language switcher',
      langNames: { en: 'English', ar: 'العربية', de: 'Deutsch' },
      home: 'Home',
      services: 'Services',
      beforeAfter: 'Before & After',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      getQuote: 'Get a Quote',
      menu: 'Menu',
      closeMenu: 'Close',
    },
    hero: {
      headline: 'Starry Art',
      subtitle: 'Fine-Art Photo Editing & Color Grading',
      description:
        'A dedicated retouching and color studio for photographers, agencies, and brands — crafting luminous skin, sculptural light, and timeless color.',
      primaryCta: 'Before & After',
      secondaryCta: 'Explore Services',
      hireLink: 'Hiring remotely? Role inquiry & CV',
      proofStripLabel: 'Recent studies',
      scrollCue: 'Scroll to step back into the gallery',
      artworkAlt:
        'Starry Night-inspired oil painting with Vincent van Gogh portrait inside the Starry Art gallery',
      plaqueTitle: 'Starry Art · Gallery Study',
      plaqueMeta: 'Mohamed Emad — Photo Editor & Colorist · Digital Post-Production',
      availabilityBadge: 'Available for Freelance & Remote Roles',
      plaqueBeforeAfterCta: 'Inspect Before & After',
      plaqueQuoteCta: 'Get a Quote',
      plaqueRemoteCta: 'Remote Role & CV',
    },
    services: {
      title: 'Services',
      description:
        'Precision retouching and color grading tailored for photographers, editorial publications, and commercial brands.',
      viewAll: 'View Selected Work',
      turnaroundLabel: 'Typical delivery',
      requestService: 'Request this service',
      viewCategoryWork: 'View {service} plates',
    },
    comparison: {
      title: 'Featured Before & After',
      description:
        'Move the divider across each study to inspect raw capture versus finished retouching and color calibration.',
      beforeLabel: 'Original RAW',
      afterLabel: 'Final Grade',
      dragHint: 'Drag slider or use arrow keys',
      dragHintTouch: 'Swipe across image to compare',
      inspectProject: 'Inspect full breakdown',
      selectStudy: 'Select featured study',
      platePrefix: 'Study',
      sliderValueText: '{pct}% {before} visible',
      imageLoading: 'Loading comparison plate…',
      imageError: 'Comparison image unavailable.',
    },
    work: {
      title: 'Selected Work',
      description:
        'Curated retouching and color grading commissions arranged by discipline. Select any frame to open the full lightbox breakdown.',
      allFilter: 'All Plates',
      openCase: 'Open Lightbox',
      compareBadge: 'Compare',
      viewPortfolio: 'View on Adobe Portfolio',
      itemsCount: 'plates',
      plateLabel: 'Plate',
      emptyTitle: 'No plates in this category yet.',
      emptyReset: 'Show all plates',
      filterShort: {
        portrait: 'Portrait',
        commercial: 'Commercial',
        wedding: 'Wedding',
        color: 'Color',
      },
    },
    process: {
      title: 'How Every Frame Is Graded',
      description:
        'A calm, repeatable four-stage pipeline built for color accuracy, natural texture, and predictable remote delivery.',
      stepPrefix: 'Step',
      toolsHeading: 'Color-Calibrated Toolkit',
      toolsSoftwareHeading: 'Software Suite',
      toolsCraftHeading: 'Standards & Technique',
      extraStandards: [
        'CMYK / sRGB Soft-Proofing',
        'Non-Destructive Layers',
        '16-Bit TIFF Archives',
      ],
      faqHeading: 'Working Details & FAQ',
      faqs: [
        {
          q: 'Accepted files & transfer',
          a: 'RAW, DNG, 16-bit TIFF, or layered PSD via WeTransfer, Dropbox, or Google Drive. Masters return in print CMYK / AdobeRGB and web sRGB.',
        },
        {
          q: 'Turnaround & revisions',
          a: 'Most retouching sets deliver in 24–48 hours; full wedding galleries in 3–5 days. Minor tone or cleanup refinements are included after delivery.',
        },
        {
          q: 'What do D65 & EV mean?',
          a: 'D65 is the standard daylight display calibration target for accurate color across screens and print; EV reflects recovered exposure dynamic range.',
        },
      ],
    },
    about: {
      title: 'Behind the Brush',
      lead: 'I am Mohamed Emad, the photo editor and colorist behind Starry Art — treating every photograph with the restraint and lighting sense of a classical painting.',
      body1:
        'Over the past seven years I have collaborated remotely with portrait photographers, luxury product studios, wedding houses, and creative directors across Europe and the Middle East. My work balances invisible cleanup, true-to-life skin texture, and evocative tonal palettes tailored to print and digital campaigns.',
      body2:
        'Whether you need consistent per-project outsourcing or a dedicated remote editor embedded in your production team, I work asynchronously in calibrated color spaces with clear turnaround windows.',
      availabilityFreelance: 'Open for Freelance Commissions',
      availabilityRemote: 'Open for Full-Time / Part-Time Remote Roles',
      downloadCv: 'Download CV',
      hireBtn: 'Discuss a Remote Role',
      freelanceBtn: 'Request a Quote',
      photoAlt: 'Fine-art twilight alpine mountain color grading study representing Starry Art craft',
      yearsLabel: 'Years Editing',
      projectsLabel: 'Projects Graded',
      turnaroundLabel: 'Standard Turnaround',
      retentionLabel: 'Repeat Clients',
      testimonialsTitle: 'Client Impressions',
    },
    contact: {
      title: 'Ready to Frame Your Next Series?',
      description:
        'Available immediately for freelance retouching, campaign color grading, and long-term remote post-production roles.',
      ctaQuote: 'Request Project Quote',
      ctaRemote: 'Inquire About a Remote Role',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied',
      copyFallback: 'Copy blocked — select address to copy',
      newTabLabel: '(opens in new tab)',
      footerTagline: 'Fine-Art Photo Editing, Retouching & Color Grading · Worldwide Remote',
      rights: 'All rights reserved.',
    },
    lightbox: {
      close: 'Close lightbox',
      before: 'Before',
      after: 'After',
      compareMode: 'Slider Compare',
      compareShort: 'Slider',
      sideBySideMode: 'Side by Side',
      sideBySideShort: 'Side',
      keysHint: '← → keys',
      clientLabel: 'Client',
      yearLabel: 'Year',
      profileLabel: 'Color Profile',
      temperatureLabel: 'Temp / Tint',
      dynamicRangeLabel: 'Dynamic Range',
      hoursLabel: 'Edit Time',
      hoursUnit: 'hrs',
      gradingNotesTitle: 'Color & Retouching Notes',
      deliverablesTitle: 'Deliverables',
      softwareTitle: 'Tools Used',
      inquireSimilar: 'Request Similar Grade',
      externalLink: 'View on Adobe Portfolio',
      previous: 'Previous plate',
      next: 'Next plate',
      counterLabel: '{current} / {total}',
    },
    quoteModal: {
      title: 'Work With Starry Art',
      subtitle: 'Choose a freelance commission quote or send details about a remote photo editing role.',
      tabFreelance: 'Freelance Quote',
      tabRemote: 'Remote Role Inquiry',
      referencePlateLabel: 'Reference plate',
      optionalTag: '(optional)',
      requiredLegend: '* Required fields',
      preSubmitNote: 'Prepares a formatted email or copyable brief — no server form is connected yet.',
      nameLabel: 'Your Name',
      namePlaceholder: 'Nadia Mansour',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@studio.com',
      companyLabelFreelance: 'Studio / Brand',
      companyLabelRemote: 'Company / Team Name',
      companyPlaceholder: 'Atelier North',
      serviceLabel: 'Service',
      roleLabel: 'Role Type',
      serviceOptions: {
        custom: 'Custom Campaign / Retainer',
      },
      roleOptions: {
        fullTime: 'Full-Time Remote Photo Editor',
        partTime: 'Part-Time Retoucher / Colorist',
        retainer: 'Ongoing Studio Retainer',
      },
      budgetLabel: 'Estimated Budget / Volume',
      budgetPlaceholder: 'e.g. $500 / 20 photos',
      compensationLabel: 'Compensation Range',
      compensationPlaceholder: 'e.g. $3,000–$4,500 / mo or day rate',
      timelineLabel: 'Preferred Turnaround',
      timelinePlaceholder: 'e.g. 48 hours / next Friday',
      startDateLabel: 'Target Start Date',
      startDatePlaceholder: 'e.g. Immediate / next month',
      messageLabelFreelance: 'Project Brief & Mood References',
      messageLabelRemote: 'Role Overview, Workflow & Timezone',
      messagePlaceholder: 'Share image count, color direction, links to references, or team details…',
      messagePlaceholderRemote: 'Share role scope, typical weekly volume, tools used, and team timezone…',
      briefPreviewLabel: 'Formatted brief preview',
      clearAndClose: 'Clear draft & close',
      downloadCv: 'Download CV',
      briefLabels: {
        subjectFreelance: 'Starry Art — Project Quote',
        subjectRemote: 'Starry Art — Remote Role',
        typeLabel: 'Type',
        typeFreelance: 'Freelance Commission',
        typeRemote: 'Remote Role Inquiry',
        nameLabel: 'Name',
        emailLabel: 'Email',
        companyLabel: 'Studio / Company',
        serviceLabel: 'Service',
        roleLabel: 'Role',
        budgetLabel: 'Budget / Volume',
        compensationLabel: 'Compensation',
        timelineLabel: 'Turnaround',
        startDateLabel: 'Start Date',
        referenceLabel: 'Reference Plate',
      },
      submitFreelance: 'Prepare Quote Brief',
      submitRemote: 'Prepare Role Inquiry',
      submitting: 'Sending…',
      errorName: 'Please enter your name.',
      errorMessage: 'Please share a short brief or role summary.',
      errorRequired: 'Please complete your name, email, and brief message.',
      errorEmail: 'Please enter a valid email address (for example name@studio.com).',
      errorSubmit: 'Submission failed. Please try again or copy/email your brief below.',
      successTitle: 'Inquiry Sent',
      successMessage:
        'Thank you for reaching out. Your message has been sent and Mohamed will reply within 24 hours.',
      readyTitle: 'Brief Ready to Send',
      readyMessage:
        'Direct web submissions are not connected yet, so nothing has been sent automatically. Use your email app or copy the formatted brief below to send it straight to Mohamed.',
      successMailtoHint: 'No backend webhook is connected yet — nothing was sent automatically.',
      openMailClient: 'Open in Email Client',
      copyBrief: 'Copy Full Brief',
      briefCopied: 'Brief Copied',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied',
      copyFallback: 'Copy blocked — select email to copy',
      discardConfirm: 'You have an unsaved draft. Discard it and close?',
      discardKeep: 'Keep Editing',
      discardDrop: 'Discard Draft',
      close: 'Close',
      sendAnother: 'Edit or Start Another',
    },
  },

  ar: {
    meta: {
      title: 'ستاري آرت — معرض تحرير الصور وتصحيح الألوان',
      description:
        'معرض أعمال محمد عماد في تحرير الصور وتعديل البورتريه وتصحيح الألوان والترميم. متاح للمشاريع الحرة والعمل عن بُعد.',
    },
    nav: {
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      primaryLabel: 'التنقل الرئيسي',
      mobileLabel: 'قائمة الجوال',
      langSwitcherLabel: 'مبدل اللغة',
      langNames: { en: 'English', ar: 'العربية', de: 'Deutsch' },
      home: 'الرئيسية',
      services: 'الخدمات',
      beforeAfter: 'قبل وبعد',
      work: 'الأعمال',
      about: 'عني',
      contact: 'تواصل',
      getQuote: 'اطلب عرض سعر',
      menu: 'القائمة',
      closeMenu: 'إغلاق',
    },
    hero: {
      headline: 'Starry Art',
      subtitle: 'تحرير صور احترافي وتصحيح ألوان فني',
      description:
        'استوديو متخصص في التعديل الدقيق وتدريج الألوان للمصورين والعلامات التجارية — بشرة طبيعية مضيئة، إضاءة منحوتة، وألوان خالدة.',
      primaryCta: 'قبل وبعد',
      secondaryCta: 'استكشف الخدمات',
      hireLink: 'توظيف عن بُعد؟ استفسر وحمّل السيرة',
      proofStripLabel: 'دراسات مختارة',
      scrollCue: 'مرر للأسفل لتتراجع إلى قلب المتحف',
      artworkAlt: 'لوحة ليلة النجوم مع بورتريه فينسنت فان جوخ داخل معرض Starry Art',
      plaqueTitle: 'Starry Art · دراسة المعرض',
      plaqueMeta: 'محمد عماد — محرر صور ومصحح ألوان · ما بعد الإنتاج الرقمي',
      availabilityBadge: 'متاح للعمل الحر والوظائف عن بُعد',
      plaqueBeforeAfterCta: 'شاهد قبل وبعد',
      plaqueQuoteCta: 'اطلب عرض سعر',
      plaqueRemoteCta: 'وظيفة عن بُعد والسيرة',
    },
    services: {
      title: 'الخدمات',
      description:
        'معالجة صور دقيقة وتصحيح ألوان مخصص للمصورين، المجلات التحريرية، والعلامات التجارية.',
      viewAll: 'تصفح الأعمال المختارة',
      turnaroundLabel: 'مدة التسليم المعتادة',
      requestService: 'اطلب هذه الخدمة',
      viewCategoryWork: 'عرض أعمال {service}',
    },
    comparison: {
      title: 'مقارنة قبل وبعد',
      description:
        'حرّك الفاصل عبر كل دراسة لمشاهدة الفرق بين الملف الخام والنتيجة النهائية بعد التعديل وتصحيح الألوان.',
      beforeLabel: 'الأصل الخام',
      afterLabel: 'التلوين النهائي',
      dragHint: 'اسحب المؤشر أو استخدم الأسهم',
      dragHintTouch: 'اسحب بإصبعك فوق الصورة للمقارنة',
      inspectProject: 'عرض التفاصيل الكاملة',
      selectStudy: 'اختر الدراسة المميزة',
      platePrefix: 'دراسة',
      sliderValueText: '{pct}% من {before} ظاهر',
      imageLoading: 'جارٍ تحميل لوحة المقارنة…',
      imageError: 'تعذر تحميل صورة المقارنة.',
    },
    work: {
      title: 'أعمال مختارة',
      description:
        'مجموعة من مشاريع التعديل وتصحيح الألوان مرتبة حسب التخصص. اضغط على أي عمل لفتح تفاصيله ومقارنته.',
      allFilter: 'كل اللوحات',
      openCase: 'فتح المعرض',
      compareBadge: 'مقارنة',
      viewPortfolio: 'المعرض الكامل على Adobe Portfolio',
      itemsCount: 'لوحات',
      plateLabel: 'لوحة',
      emptyTitle: 'لا توجد لوحات في هذا التصنيف حالياً.',
      emptyReset: 'عرض كل اللوحات',
      filterShort: {
        portrait: 'البورتريه',
        commercial: 'المنتجات',
        wedding: 'الأعراس',
        color: 'الألوان',
      },
    },
    process: {
      title: 'مراحل معالجة كل صورة',
      description:
        'خط عمل هادئ ومنظم من أربع خطوات يضمن دقة الألوان، الحفاظ على الملمس الطبيعي، والتسليم الملتزم عن بُعد.',
      stepPrefix: 'خطوة',
      toolsHeading: 'الأدوات المعايرة لونياً',
      toolsSoftwareHeading: 'البرامج المستخدمة',
      toolsCraftHeading: 'المعايير والتقنيات',
      extraStandards: [
        'معاينة طباعة CMYK / sRGB',
        'طبقات غير إتلافية',
        'أرشيف TIFF بعمق 16-bit',
      ],
      faqHeading: 'تفاصيل العمل والأسئلة الشائعة',
      faqs: [
        {
          q: 'صيغ الملفات المقبولة والنقل',
          a: 'RAW أو DNG أو TIFF بعمق 16-bit أو PSD عبر WeTransfer أو Dropbox أو Google Drive، وتُسلّم النسخ جاهزة للطباعة والويب.',
        },
        {
          q: 'مدة التسليم والتعديلات',
          a: 'تُنجز معظم مجموعات التعديل خلال 24–48 ساعة، وألبومات الزفاف خلال 3–5 أيام، وتشمل مراجعات لونية وتنظيفية خفيفة بعد التسليم.',
        },
        {
          q: 'ما معنى D65 و EV؟',
          a: 'D65 معيار معايرة إضاءة الشاشة لدقة الألوان بين العرض والطباعة، و EV يعكس المدى الديناميكي المستعاد في الإضاءة والظلال.',
        },
      ],
    },
    about: {
      title: 'خلف الفرشاة',
      lead: 'أنا محمد عماد، محرر الصور ومصحح الألوان خلف Starry Art — أعامل كل لقطة بعناية الإضاءة والتوازن كما لو كانت لوحة متحفية.',
      body1:
        'على مدار سبع سنوات عملت عن بُعد مع مصوري البورتريه، استوديوهات المنتجات الفاخرة، دور الزفاف، والمديرين الإبداعيين في أوروبا والشرق الأوسط. يرتكز أسلوبي على التنظيف غير المرئي، ملمس البشرة الحقيقي، وباليت ألوان مدروسة للطباعة والنشر الرقمي.',
      body2:
        'سواء كنت تبحث عن شريك مستقل لكل مشروع أو محرر صور عن بُعد ضمن فريق الإنتاج الخاص بك، أعمل بوضوح تام داخل فضاءات لونية معايرة وبمواعيد تسليم دقيقة.',
      availabilityFreelance: 'متاح لمشاريع العمل الحر',
      availabilityRemote: 'متاح لوظائف عن بُعد بدوام كامل أو جزئي',
      downloadCv: 'تحميل السيرة الذاتية',
      hireBtn: 'تواصل بشأن وظيفة عن بُعد',
      freelanceBtn: 'اطلب عرض سعر',
      photoAlt: 'دراسة تصحيح ألوان لغسق جبال الألب تمثل حرفة Starry Art',
      yearsLabel: 'سنوات الخبرة',
      projectsLabel: 'مشروعاً منجزاً',
      turnaroundLabel: 'متوسط التسليم',
      retentionLabel: 'عملاء متكررون',
      testimonialsTitle: 'آراء العملاء',
    },
    contact: {
      title: 'هل أنت مستعد لتأطير مشروعك القادم؟',
      description:
        'متاح الآن لمشاريع التعديل الحر، تصحيح ألوان الحملات، والانضمام إلى فرق العمل عن بُعد.',
      ctaQuote: 'اطلب عرض سعر مشروع',
      ctaRemote: 'تواصل بشأن وظيفة عن بُعد',
      copyEmail: 'نسخ البريد',
      emailCopied: 'تم النسخ',
      copyFallback: 'تعذر النسخ التلقائي — حدد البريد للنسخ',
      newTabLabel: '(يفتح في نافذة جديدة)',
      footerTagline: 'تحرير الصور وتصحيح الألوان الفني · عمل عن بُعد حول العالم',
      rights: 'جميع الحقوق محفوظة.',
    },
    lightbox: {
      close: 'إغلاق العارض',
      before: 'قبل',
      after: 'بعد',
      compareMode: 'شريط مقارنة',
      compareShort: 'شريط',
      sideBySideMode: 'جنباً إلى جنب',
      sideBySideShort: 'مقارنة',
      keysHint: 'أسهم ← →',
      clientLabel: 'العميل',
      yearLabel: 'السنة',
      profileLabel: 'ملف الألوان',
      temperatureLabel: 'الحرارة / الصبغة',
      dynamicRangeLabel: 'المدى الديناميكي',
      hoursLabel: 'زمن المعالجة',
      hoursUnit: 'ساعة',
      gradingNotesTitle: 'ملاحظات التعديل والألوان',
      deliverablesTitle: 'المخرجات',
      softwareTitle: 'البرامج المستخدمة',
      inquireSimilar: 'اطلب أسلوباً مشابهاً',
      externalLink: 'عرض على Adobe Portfolio',
      previous: 'اللوحة السابقة',
      next: 'اللوحة التالية',
      counterLabel: '{current} / {total}',
    },
    quoteModal: {
      title: 'تعاون مع Starry Art',
      subtitle: 'اختر طلب عرض سعر لمشروع حر أو أرسل تفاصيل فرصة عمل عن بُعد.',
      tabFreelance: 'عرض سعر مشروع',
      tabRemote: 'فرصة عمل عن بُعد',
      referencePlateLabel: 'اللوحة المرجعية',
      optionalTag: '(اختياري)',
      requiredLegend: '* حقول مطلوبة',
      preSubmitNote: 'يجهّز ملخصاً منسقاً للنسخ أو البريد — لا يوجد خادم إرسال مرتبط بالموقع حالياً.',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'نادية منصور',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@studio.com',
      companyLabelFreelance: 'الاستوديو / العلامة',
      companyLabelRemote: 'اسم الشركة / الفريق',
      companyPlaceholder: 'Atelier North',
      serviceLabel: 'نوع الخدمة',
      roleLabel: 'نوع الوظيفة',
      serviceOptions: {
        custom: 'حملة مخصصة / تعاقد مستمر',
      },
      roleOptions: {
        fullTime: 'محرر صور عن بُعد بدوام كامل',
        partTime: 'معدل صور ومصحح ألوان بدوام جزئي',
        retainer: 'تعاقد مستمر للاستوديو',
      },
      budgetLabel: 'الميزانية التقديرية / عدد الصور',
      budgetPlaceholder: 'مثال: 500$ / 20 صورة',
      compensationLabel: 'نطاق الراتب',
      compensationPlaceholder: 'مثال: 3,000–4,500$ شهرياً',
      timelineLabel: 'موعد التسليم المفضل',
      timelinePlaceholder: 'مثال: خلال 48 ساعة',
      startDateLabel: 'تاريخ البدء المتوقع',
      startDatePlaceholder: 'مثال: فوراً / الشهر القادم',
      messageLabelFreelance: 'تفاصيل المشروع والمرجع البصري',
      messageLabelRemote: 'نبذة عن الدور وسير العمل والمنطقة الزمنية',
      messagePlaceholder: 'شارك عدد الصور، الاتجاه اللوني، أو تفاصيل الفريق…',
      messagePlaceholderRemote: 'شارك نطاق الوظيفة، حجم العمل الأسبوعي، البرامج المستخدمة والمنطقة الزمنية…',
      briefPreviewLabel: 'معاينة الملخص المنسق',
      clearAndClose: 'مسح المسودة والإغلاق',
      downloadCv: 'تحميل السيرة الذاتية',
      briefLabels: {
        subjectFreelance: 'Starry Art — طلب عرض سعر',
        subjectRemote: 'Starry Art — فرصة عمل عن بُعد',
        typeLabel: 'النوع',
        typeFreelance: 'مشروع حر',
        typeRemote: 'استفسار وظيفة عن بُعد',
        nameLabel: 'الاسم',
        emailLabel: 'البريد الإلكتروني',
        companyLabel: 'الاستوديو / الشركة',
        serviceLabel: 'الخدمة',
        roleLabel: 'الوظيفة',
        budgetLabel: 'الميزانية / العدد',
        compensationLabel: 'نطاق الراتب',
        timelineLabel: 'موعد التسليم',
        startDateLabel: 'تاريخ البدء',
        referenceLabel: 'اللوحة المرجعية',
      },
      submitFreelance: 'تجهيز طلب العرض',
      submitRemote: 'تجهيز تفاصيل الوظيفة',
      submitting: 'جارٍ الإرسال…',
      errorName: 'يرجى إدخال اسمك الكامل.',
      errorMessage: 'يرجى كتابة نبذة مختصرة عن المشروع أو الوظيفة.',
      errorRequired: 'يرجى تعبئة الاسم والبريد الإلكتروني والرسالة.',
      errorEmail: 'يرجى إدخال بريد إلكتروني صحيح (مثال: name@studio.com).',
      errorSubmit: 'تعذر الإرسال حالياً. يمكنك نسخ الملخص أو الإرسال عبر البريد أدناه.',
      successTitle: 'تم إرسال طلبك',
      successMessage: 'شكراً لتواصلك. تم إرسال رسالتك وسيرد محمد خلال 24 ساعة.',
      readyTitle: 'الملخص جاهز للإرسال',
      readyMessage:
        'لا يوجد خادم إرسال مرتبط بالموقع حالياً، لذلك لم يُرسل شيء تلقائياً. افتح تطبيق البريد أو انسخ الملخص أدناه لإرساله مباشرة إلى محمد.',
      successMailtoHint: 'لا يوجد خادم بريد مرتبط حالياً — لم يُرسل شيء تلقائياً.',
      openMailClient: 'فتح تطبيق البريد',
      copyBrief: 'نسخ الملخص كاملاً',
      briefCopied: 'تم نسخ الملخص',
      copyEmail: 'نسخ البريد',
      emailCopied: 'تم النسخ',
      copyFallback: 'تعذر النسخ التلقائي — حدد البريد للنسخ',
      discardConfirm: 'لديك مسودة غير محفوظة. هل تريد تجاهلها والإغلاق؟',
      discardKeep: 'متابعة التعديل',
      discardDrop: 'تجاهل المسودة',
      close: 'إغلاق',
      sendAnother: 'تعديل أو بدء طلب آخر',
    },
  },

  de: {
    meta: {
      title: 'Starry Art — Portfolio für Bildbearbeitung & Color Grading',
      description:
        'High-End-Retusche, Color Grading und Bildrestaurierung von Mohamed Emad. Verfügbar für Freelance-Aufträge und Remote-Positionen.',
    },
    nav: {
      skipToContent: 'Zum Hauptinhalt springen',
      primaryLabel: 'Hauptnavigation',
      mobileLabel: 'Mobile Navigation',
      langSwitcherLabel: 'Sprachauswahl',
      langNames: { en: 'English', ar: 'العربية', de: 'Deutsch' },
      home: 'Start',
      services: 'Leistungen',
      beforeAfter: 'Vorher & Nachher',
      work: 'Arbeiten',
      about: 'Über mich',
      contact: 'Kontakt',
      getQuote: 'Angebot anfordern',
      menu: 'Menü',
      closeMenu: 'Schließen',
    },
    hero: {
      headline: 'Starry Art',
      subtitle: 'Fine-Art Bildbearbeitung & Color Grading',
      description:
        'Ein spezialisiertes Retusche- und Farbstudio für Fotografen, Agenturen und Marken — für natürliche Haut, plastisches Licht und zeitlose Farbwelten.',
      primaryCta: 'Vorher & Nachher',
      secondaryCta: 'Leistungen entdecken',
      hireLink: 'Remote-Stelle? Anfrage & Lebenslauf',
      proofStripLabel: 'Aktuelle Studien',
      scrollCue: 'Scrollen, um ins Museum zurückzutreten',
      artworkAlt:
        'Von Sternennacht inspiriertes Ölgemälde mit Vincent van Gogh Porträt in der Starry Art Galerie',
      plaqueTitle: 'Starry Art · Galerietafel',
      plaqueMeta: 'Mohamed Emad — Photo Editor & Colorist · Digitale Postproduktion',
      availabilityBadge: 'Verfügbar für Freelance & Remote-Jobs',
      plaqueBeforeAfterCta: 'Vorher & Nachher ansehen',
      plaqueQuoteCta: 'Angebot anfordern',
      plaqueRemoteCta: 'Remote-Stelle & CV',
    },
    services: {
      title: 'Leistungen',
      description:
        'Präzise Retusche und kalibriertes Color Grading für Fotografie, Editorial-Produktionen und kommerzielle Kampagnen.',
      viewAll: 'Ausgewählte Arbeiten ansehen',
      turnaroundLabel: 'Typische Lieferzeit',
      requestService: 'Anfragen',
      viewCategoryWork: '{service}-Tafeln ansehen',
    },
    comparison: {
      title: 'Vorher & Nachher',
      description:
        'Bewegen Sie den Regler über jede Studie, um Rohdatei und fertige Retusche mit Color Grading direkt zu vergleichen.',
      beforeLabel: 'RAW Original',
      afterLabel: 'Finales Grading',
      dragHint: 'Regler ziehen oder Pfeiltasten nutzen',
      dragHintTouch: 'Über das Bild wischen zum Vergleichen',
      inspectProject: 'Vollständige Analyse öffnen',
      selectStudy: 'Studie auswählen',
      platePrefix: 'Studie',
      sliderValueText: '{pct}% {before} sichtbar',
      imageLoading: 'Vergleichstafel wird geladen…',
      imageError: 'Vergleichsbild nicht verfügbar.',
    },
    work: {
      title: 'Ausgewählte Arbeiten',
      description:
        'Kuratierte Retusche- und Farbarbeiten nach Disziplin. Klicken Sie auf eine Arbeit für das vollständige Lightbox-Profil.',
      allFilter: 'Alle Arbeiten',
      openCase: 'Lightbox öffnen',
      compareBadge: 'Vergleich',
      viewPortfolio: 'Auf Adobe Portfolio ansehen',
      itemsCount: 'Tafeln',
      plateLabel: 'Tafel',
      emptyTitle: 'In dieser Kategorie sind noch keine Tafeln hinterlegt.',
      emptyReset: 'Alle Arbeiten zeigen',
      filterShort: {
        portrait: 'Porträt',
        commercial: 'Produkt',
        wedding: 'Hochzeit',
        color: 'Farbe',
      },
    },
    process: {
      title: 'Wie jedes Bild entsteht',
      description:
        'Ein ruhiger, wiederholbarer Vier-Stufen-Prozess für Farbtreue, natürliche Texturen und verlässliche Remote-Lieferung.',
      stepPrefix: 'Schritt',
      toolsHeading: 'Farbkalibrierte Werkzeuge',
      toolsSoftwareHeading: 'Software-Suite',
      toolsCraftHeading: 'Standards & Technik',
      extraStandards: [
        'CMYK / sRGB Soft-Proofing',
        'Non-destruktive Ebenen',
        '16-Bit-TIFF-Archive',
      ],
      faqHeading: 'Ablauf & häufige Fragen',
      faqs: [
        {
          q: 'Akzeptierte Dateiformate & Transfer',
          a: 'RAW, DNG, 16-Bit-TIFF oder offene PSDs über WeTransfer, Dropbox oder Google Drive. Auslieferung in CMYK / AdobeRGB und Web-sRGB.',
        },
        {
          q: 'Lieferzeit & Korrekturschleifen',
          a: 'Einzelserien meist in 24–48 Std., Hochzeitsgalerien in 3–5 Tagen. Feine Tonwert- und Retuscheanpassungen nach Abnahme sind enthalten.',
        },
        {
          q: 'Was bedeuten D65 & EV?',
          a: 'D65 ist der Tageslicht-Kalibrierungsstandard für farbtreue Monitore und Druck; EV beschreibt den erhaltenen Dynamikumfang.',
        },
      ],
    },
    about: {
      title: 'Hinter dem Pinsel',
      lead: 'Ich bin Mohamed Emad, Photo Editor und Colorist hinter Starry Art — jedes Bild behandle ich mit der Lichtführung und Zurückhaltung eines Gemäldes.',
      body1:
        'Seit über sieben Jahren arbeite ich remote mit Porträtfotografen, Luxus-Produktstudios, Hochzeitsagenturen und Creative Directors in Europa und dem Nahen Osten. Mein Fokus liegt auf unsichtbarer Retusche, echter Hauttextur und stimmigen Farbwelten für Print und Digital.',
      body2:
        'Ob projektweise Freelance-Unterstützung oder langfristige Einbindung in Ihr Remote-Team: Ich liefere in kalibrierten Farbräumen mit klaren Zeitfenstern.',
      availabilityFreelance: 'Offen für Freelance-Aufträge',
      availabilityRemote: 'Offen für Vollzeit-/Teilzeit-Remote-Rollen',
      downloadCv: 'Lebenslauf laden',
      hireBtn: 'Remote-Position anfragen',
      freelanceBtn: 'Projektangebot anfordern',
      photoAlt: 'Alpines Dämmerungs-Color-Grading als Beispiel für die Arbeit von Starry Art',
      yearsLabel: 'Jahre Erfahrung',
      projectsLabel: 'Bearbeitete Projekte',
      turnaroundLabel: 'Standard-Lieferzeit',
      retentionLabel: 'Stammkunden',
      testimonialsTitle: 'Kundenstimmen',
    },
    contact: {
      title: 'Bereit für Ihre nächste Serie?',
      description:
        'Sofort verfügbar für Freelance-Retusche, Kampagnen-Color-Grading und langfristige Remote-Postproduktion.',
      ctaQuote: 'Projektangebot anfordern',
      ctaRemote: 'Remote-Position anfragen',
      copyEmail: 'E-Mail kopieren',
      emailCopied: 'Kopiert',
      copyFallback: 'Kopieren blockiert — Adresse markieren',
      newTabLabel: '(öffnet in neuem Tab)',
      footerTagline: 'Fine-Art Bildbearbeitung, Retusche & Color Grading · Weltweit Remote',
      rights: 'Alle Rechte vorbehalten.',
    },
    lightbox: {
      close: 'Lightbox schließen',
      before: 'Vorher',
      after: 'Nachher',
      compareMode: 'Slider-Vergleich',
      compareShort: 'Slider',
      sideBySideMode: 'Nebeneinander',
      sideBySideShort: 'Geteilt',
      keysHint: '← → Tasten',
      clientLabel: 'Kunde',
      yearLabel: 'Jahr',
      profileLabel: 'Farbprofil',
      temperatureLabel: 'Temp / Tint',
      dynamicRangeLabel: 'Dynamikumfang',
      hoursLabel: 'Bearbeitungszeit',
      hoursUnit: 'Std.',
      gradingNotesTitle: 'Farb- & Retuschenotizen',
      deliverablesTitle: 'Lieferumfang',
      softwareTitle: 'Eingesetzte Software',
      inquireSimilar: 'Ähnliches Grading anfragen',
      externalLink: 'Auf Adobe Portfolio ansehen',
      previous: 'Vorherige Tafel',
      next: 'Nächste Tafel',
      counterLabel: '{current} / {total}',
    },
    quoteModal: {
      title: 'Mit Starry Art arbeiten',
      subtitle: 'Wählen Sie ein Freelance-Angebot oder senden Sie Details zu einer Remote-Position.',
      tabFreelance: 'Freelance-Angebot',
      tabRemote: 'Remote-Stelle',
      referencePlateLabel: 'Referenztafel',
      optionalTag: '(optional)',
      requiredLegend: '* Pflichtfelder',
      preSubmitNote: 'Erstellt ein formatiertes E-Mail- oder Kopier-Briefing — noch kein Server-Formular verbunden.',
      nameLabel: 'Ihr Name',
      namePlaceholder: 'Nadia Mansour',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'sie@studio.de',
      companyLabelFreelance: 'Studio / Marke',
      companyLabelRemote: 'Unternehmen / Team',
      companyPlaceholder: 'Atelier Nord',
      serviceLabel: 'Leistung',
      roleLabel: 'Art der Stelle',
      serviceOptions: {
        custom: 'Individuelle Kampagne / Retainer',
      },
      roleOptions: {
        fullTime: 'Vollzeit Remote Photo Editor',
        partTime: 'Teilzeit Retuscheur / Colorist',
        retainer: 'Laufender Studio-Retainer',
      },
      budgetLabel: 'Budget / Bildumfang',
      budgetPlaceholder: 'z. B. 500 € / 20 Bilder',
      compensationLabel: 'Gehaltsrahmen',
      compensationPlaceholder: 'z. B. 3.000–4.500 € / Monat',
      timelineLabel: 'Gewünschte Lieferzeit',
      timelinePlaceholder: 'z. B. 48 Std. / nächsten Freitag',
      startDateLabel: 'Gewünschter Starttermin',
      startDatePlaceholder: 'z. B. Sofort / nächster Monat',
      messageLabelFreelance: 'Projektbrief & Referenzen',
      messageLabelRemote: 'Rollenbeschreibung, Workflow & Zeitzone',
      messagePlaceholder: 'Bildanzahl, Farbstimmung, Referenzlinks oder Teamdetails…',
      messagePlaceholderRemote: 'Aufgabenbereich, wöchentlicher Umfang, Software-Stack und Zeitzone…',
      briefPreviewLabel: 'Vorschau des formatierten Briefings',
      clearAndClose: 'Entwurf verwerfen & schließen',
      downloadCv: 'Lebenslauf laden',
      briefLabels: {
        subjectFreelance: 'Starry Art — Projektangebot',
        subjectRemote: 'Starry Art — Remote-Stelle',
        typeLabel: 'Art',
        typeFreelance: 'Freelance-Auftrag',
        typeRemote: 'Remote-Stellenanfrage',
        nameLabel: 'Name',
        emailLabel: 'E-Mail',
        companyLabel: 'Studio / Unternehmen',
        serviceLabel: 'Leistung',
        roleLabel: 'Stelle',
        budgetLabel: 'Budget / Umfang',
        compensationLabel: 'Gehaltsrahmen',
        timelineLabel: 'Lieferzeit',
        startDateLabel: 'Starttermin',
        referenceLabel: 'Referenztafel',
      },
      submitFreelance: 'Briefing vorbereiten',
      submitRemote: 'Stellenanfrage vorbereiten',
      submitting: 'Wird gesendet…',
      errorName: 'Bitte geben Sie Ihren Namen ein.',
      errorMessage: 'Bitte fügen Sie eine kurze Beschreibung hinzu.',
      errorRequired: 'Bitte füllen Sie Name, E-Mail und Nachricht aus.',
      errorEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein (z. B. name@studio.de).',
      errorSubmit: 'Versand fehlgeschlagen. Bitte kopieren oder mailen Sie das Briefing unten.',
      successTitle: 'Anfrage gesendet',
      successMessage:
        'Vielen Dank für Ihre Nachricht. Ihre Anfrage wurde versendet und Mohamed meldet sich innerhalb von 24 Stunden.',
      readyTitle: 'Briefing bereit zum Versand',
      readyMessage:
        'Es ist noch kein Formular-Server verbunden, daher wurde nichts automatisch gesendet. Öffnen Sie Ihr E-Mail-Programm oder kopieren Sie das formatierte Briefing unten.',
      successMailtoHint: 'Kein Backend-Webhook hinterlegt — nichts wurde automatisch gesendet.',
      openMailClient: 'Im E-Mail-Programm öffnen',
      copyBrief: 'Briefing kopieren',
      briefCopied: 'Briefing kopiert',
      copyEmail: 'E-Mail kopieren',
      emailCopied: 'Kopiert',
      copyFallback: 'Kopieren blockiert — Adresse markieren',
      discardConfirm: 'Sie haben einen ungespeicherten Entwurf. Verwerfen und schließen?',
      discardKeep: 'Weiter bearbeiten',
      discardDrop: 'Verwerfen',
      close: 'Schließen',
      sendAnother: 'Bearbeiten oder neu starten',
    },
  },
};
