import type { Language } from '../types/portfolio';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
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
    scrollCue: string;
    plaqueTitle: string;
    plaqueMeta: string;
    availabilityBadge: string;
  };
  services: {
    title: string;
    description: string;
    viewAll: string;
    turnaroundLabel: string;
    requestService: string;
  };
  comparison: {
    title: string;
    description: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    inspectProject: string;
    selectStudy: string;
  };
  work: {
    title: string;
    description: string;
    allFilter: string;
    openCase: string;
    viewPortfolio: string;
    itemsCount: string;
  };
  process: {
    title: string;
    description: string;
    toolsHeading: string;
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
    footerTagline: string;
    rights: string;
  };
  lightbox: {
    close: string;
    before: string;
    after: string;
    compareMode: string;
    sideBySideMode: string;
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
  };
  quoteModal: {
    title: string;
    subtitle: string;
    tabFreelance: string;
    tabRemote: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabelFreelance: string;
    companyLabelRemote: string;
    companyPlaceholder: string;
    serviceLabel: string;
    roleLabel: string;
    budgetLabel: string;
    compensationLabel: string;
    timelineLabel: string;
    startDateLabel: string;
    messageLabelFreelance: string;
    messageLabelRemote: string;
    messagePlaceholder: string;
    submitFreelance: string;
    submitRemote: string;
    submitting: string;
    errorRequired: string;
    errorEmail: string;
    errorSubmit: string;
    successTitle: string;
    successMessage: string;
    successMailtoHint: string;
    openMailClient: string;
    close: string;
    sendAnother: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    meta: {
      title: 'Starry Art — Photo Editing & Color Grading Portfolio',
      description:
        'High-end photo retouching, color grading, and restoration portfolio by Mohamed Emad. Available for freelance commissions and remote roles.',
    },
    nav: {
      home: 'Home',
      services: 'Services',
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
        'A dedicated retouching and color studio for photographers, agencies, and brands—crafting luminous skin, sculptural light, and timeless color.',
      primaryCta: 'Explore Services',
      secondaryCta: 'Before & After',
      scrollCue: 'Scroll to step back into the gallery',
      plaqueTitle: 'Starry Art · Gallery Plate I',
      plaqueMeta: 'Mohamed Emad — Photo Editor & Colorist · Digital Post-Production',
      availabilityBadge: 'Available for Freelance & Remote Roles',
    },
    services: {
      title: 'Services',
      description:
        'Precision retouching and color grading tailored for photographers, editorial publications, and commercial brands.',
      viewAll: 'View Selected Work',
      turnaroundLabel: 'Typical delivery',
      requestService: 'Book this pillar',
    },
    comparison: {
      title: 'Featured Before & After',
      description:
        'Drag the divider across each plate to inspect raw capture versus finished retouching and color calibration.',
      beforeLabel: 'Original RAW',
      afterLabel: 'Final Grade',
      dragHint: 'Drag slider or use arrow keys',
      inspectProject: 'Inspect full breakdown',
      selectStudy: 'Select featured plate',
    },
    work: {
      title: 'Selected Work',
      description:
        'Curated retouching and color grading commissions arranged by discipline. Select any frame to open the full lightbox breakdown.',
      allFilter: 'All Plates',
      openCase: 'Open Lightbox',
      viewPortfolio: 'View on Adobe Portfolio',
      itemsCount: 'plates',
    },
    process: {
      title: 'How Every Frame Is Graded',
      description:
        'A calm, repeatable four-stage pipeline built for color accuracy, natural texture, and predictable remote delivery.',
      toolsHeading: 'Color-Calibrated Toolkit',
    },
    about: {
      title: 'Behind the Brush',
      lead: 'I am Mohamed Emad, the photo editor and colorist behind Starry Art—treating every photograph with the restraint and lighting sense of a classical painting.',
      body1:
        'Over the past seven years I have collaborated remotely with portrait photographers, luxury product studios, wedding houses, and creative directors across Europe and the Middle East. My work balances invisible cleanup, true-to-life skin texture, and evocative tonal palettes tailored to print and digital campaigns.',
      body2:
        'Whether you need consistent per-project outsourcing or a dedicated remote editor embedded in your production team, I work asynchronously in calibrated color spaces with clear turnaround windows.',
      availabilityFreelance: 'Open for Freelance Commissions',
      availabilityRemote: 'Open for Full-Time / Part-Time Remote Roles',
      downloadCv: 'Download CV',
      hireBtn: 'Start a Conversation',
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
      footerTagline: 'Fine-Art Photo Editing, Retouching & Color Grading · Worldwide Remote',
      rights: 'All rights reserved.',
    },
    lightbox: {
      close: 'Close lightbox',
      before: 'Before',
      after: 'After',
      compareMode: 'Slider Compare',
      sideBySideMode: 'Side by Side',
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
    },
    quoteModal: {
      title: 'Work With Starry Art',
      subtitle: 'Choose a freelance commission quote or send details about a remote photo editing role.',
      tabFreelance: 'Freelance Quote',
      tabRemote: 'Remote Role Inquiry',
      nameLabel: 'Your Name',
      namePlaceholder: 'Nadia Mansour',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@studio.com',
      companyLabelFreelance: 'Studio / Brand (optional)',
      companyLabelRemote: 'Company / Team Name',
      companyPlaceholder: 'Atelier North',
      serviceLabel: 'Service Pillar',
      roleLabel: 'Role Type',
      budgetLabel: 'Estimated Budget / Volume',
      compensationLabel: 'Compensation Range (optional)',
      timelineLabel: 'Preferred Turnaround',
      startDateLabel: 'Target Start Date',
      messageLabelFreelance: 'Project Brief & Mood References',
      messageLabelRemote: 'Role Overview, Workflow & Timezone',
      messagePlaceholder: 'Share image count, color direction, links to references, or team details…',
      submitFreelance: 'Send Quote Request',
      submitRemote: 'Send Role Inquiry',
      submitting: 'Sending…',
      errorRequired: 'Please complete your name, email, and brief message.',
      errorEmail: 'Please enter a valid email address.',
      errorSubmit: 'Submission failed. Please try again or use the direct email option below.',
      successTitle: 'Inquiry Received',
      successMessage:
        'Thank you for reaching out. Your brief has been prepared and Mohamed will respond within 24 hours.',
      successMailtoHint: 'No backend webhook is connected yet—open your mail client to deliver a copy directly.',
      openMailClient: 'Open in Email Client',
      close: 'Close',
      sendAnother: 'Send Another Inquiry',
    },
  },

  ar: {
    meta: {
      title: 'ستاري آرت — معرض تحرير الصور وتصحيح الألوان',
      description:
        'معرض أعمال محمد عماد في تحرير الصور وتعديل البورتريه وتصحيح الألوان والترميم. متاح للمشاريع الحرة والعمل عن بُعد.',
    },
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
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
        'استوديو متخصص في التعديل الدقيق وتدريج الألوان للمصورين والعلامات التجارية—بشرة طبيعية مضيئة، إضاءة منحوتة، وألوان خالدة.',
      primaryCta: 'استكشف الخدمات',
      secondaryCta: 'قبل وبعد',
      scrollCue: 'مرر للأسفل لتتراجع إلى قلب المتحف',
      plaqueTitle: 'ستاري آرت · اللوحة الأولى',
      plaqueMeta: 'محمد عماد — محرر صور ومصحح ألوان · ما بعد الإنتاج الرقمي',
      availabilityBadge: 'متاح للعمل الحر والوظائف عن بُعد',
    },
    services: {
      title: 'الخدمات',
      description:
        'معالجة صور دقيقة وتصحيح ألوان مخصص للمصورين، المجلات التحريرية، والعلامات التجارية.',
      viewAll: 'تصفح الأعمال المختارة',
      turnaroundLabel: 'مدة التسليم المعتادة',
      requestService: 'اطلب هذه الخدمة',
    },
    comparison: {
      title: 'مقارنة قبل وبعد',
      description:
        'اسحب الفاصل عبر كل لوحة لمشاهدة الفرق بين الملف الخام والنتيجة النهائية بعد التعديل وتصحيح الألوان.',
      beforeLabel: 'الأصل الخام',
      afterLabel: 'التلوين النهائي',
      dragHint: 'اسحب المؤشر أو استخدم الأسهم',
      inspectProject: 'عرض التفاصيل الكاملة',
      selectStudy: 'اختر اللوحة المميزة',
    },
    work: {
      title: 'أعمال مختارة',
      description:
        'مجموعة من مشاريع التعديل وتصحيح الألوان مرتبة حسب التخصص. اضغط على أي عمل لفتح تفاصيله ومقارنته.',
      allFilter: 'كل اللوحات',
      openCase: 'فتح المعرض',
      viewPortfolio: 'المعرض الكامل على Adobe Portfolio',
      itemsCount: 'لوحات',
    },
    process: {
      title: 'مراحل معالجة كل صورة',
      description:
        'خط عمل هادئ ومنظم من أربع خطوات يضمن دقة الألوان، الحفاظ على الملمس الطبيعي، والتسليم الملتزم عن بُعد.',
      toolsHeading: 'الأدوات المعايرة لونياً',
    },
    about: {
      title: 'خلف الفرشاة',
      lead: 'أنا محمد عماد، محرر الصور ومصحح الألوان خلف Starry Art—أعامل كل لقطة بعناية الإضاءة والتوازن كما لو كانت لوحة متحفية.',
      body1:
        'على مدار سبع سنوات عملت عن بُعد مع مصوري البورتريه، استوديوهات المنتجات الفاخرة، دور الزفاف، والمديرين الإبداعيين في أوروبا والشرق الأوسط. يرتكز أسلوبي على التنظيف غير المرئي، ملمس البشرة الحقيقي، وباليت ألوان مدروسة للطباعة والنشر الرقمي.',
      body2:
        'سواء كنت تبحث عن شريك مستقل لكل مشروع أو محرر صور عن بُعد ضمن فريق الإنتاج الخاص بك، أعمل بوضوح تام داخل فضاءات لونية معايرة وبمواعيد تسليم دقيقة.',
      availabilityFreelance: 'متاح لمشاريع العمل الحر',
      availabilityRemote: 'متاح لوظائف عن بُعد بدوام كامل أو جزئي',
      downloadCv: 'تحميل السيرة الذاتية',
      hireBtn: 'ابدأ المحادثة',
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
      footerTagline: 'تحرير الصور وتصحيح الألوان الفني · عمل عن بُعد حول العالم',
      rights: 'جميع الحقوق محفوظة.',
    },
    lightbox: {
      close: 'إغلاق العارض',
      before: 'قبل',
      after: 'بعد',
      compareMode: 'شريط مقارنة',
      sideBySideMode: 'جنباً إلى جنب',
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
    },
    quoteModal: {
      title: 'تعاون مع Starry Art',
      subtitle: 'اختر طلب عرض سعر لمشروع حر أو أرسل تفاصيل فرصة عمل عن بُعد.',
      tabFreelance: 'عرض سعر مشروع',
      tabRemote: 'فرصة عمل عن بُعد',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'نادية منصور',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@studio.com',
      companyLabelFreelance: 'الاستوديو / العلامة (اختياري)',
      companyLabelRemote: 'اسم الشركة / الفريق',
      companyPlaceholder: 'Atelier North',
      serviceLabel: 'نوع الخدمة',
      roleLabel: 'نوع الوظيفة',
      budgetLabel: 'الميزانية التقديرية / عدد الصور',
      compensationLabel: 'نطاق الراتب (اختياري)',
      timelineLabel: 'موعد التسليم المفضل',
      startDateLabel: 'تاريخ البدء المتوقع',
      messageLabelFreelance: 'تفاصيل المشروع والمرجع البصري',
      messageLabelRemote: 'نبذة عن الدور وسير العمل والمنطقة الزمنية',
      messagePlaceholder: 'شارك عدد الصور، الاتجاه اللوني، أو تفاصيل الفريق…',
      submitFreelance: 'إرسال طلب العرض',
      submitRemote: 'إرسال تفاصيل الوظيفة',
      submitting: 'جارٍ الإرسال…',
      errorRequired: 'يرجى تعبئة الاسم والبريد الإلكتروني والرسالة.',
      errorEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errorSubmit: 'تعذر الإرسال حالياً. يمكنك استخدام خيار البريد المباشر أدناه.',
      successTitle: 'تم استلام طلبك',
      successMessage: 'شكراً لتواصلك. تم تجهيز رسالتك وسيرد محمد خلال 24 ساعة.',
      successMailtoHint: 'لا يوجد خادم بريد مرتبط حالياً—يمكنك فتح برنامج البريد لإرسال نسخة مباشرة.',
      openMailClient: 'فتح تطبيق البريد',
      close: 'إغلاق',
      sendAnother: 'إرسال طلب آخر',
    },
  },

  de: {
    meta: {
      title: 'Starry Art — Portfolio für Bildbearbeitung & Color Grading',
      description:
        'High-End-Retusche, Color Grading und Bildrestaurierung von Mohamed Emad. Verfügbar für Freelance-Aufträge und Remote-Positionen.',
    },
    nav: {
      home: 'Start',
      services: 'Leistungen',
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
        'Ein spezialisiertes Retusche- und Farbstudio für Fotografen, Agenturen und Marken—für natürliche Haut, plastisches Licht und zeitlose Farbwelten.',
      primaryCta: 'Leistungen entdecken',
      secondaryCta: 'Vorher & Nachher',
      scrollCue: 'Scrollen, um ins Museum zurückzutreten',
      plaqueTitle: 'Starry Art · Tafel I',
      plaqueMeta: 'Mohamed Emad — Photo Editor & Colorist · Digitale Postproduktion',
      availabilityBadge: 'Verfügbar für Freelance & Remote-Jobs',
    },
    services: {
      title: 'Leistungen',
      description:
        'Präzise Retusche und kalibriertes Color Grading für Fotografie, Editorial-Produktionen und kommerzielle Kampagnen.',
      viewAll: 'Ausgewählte Arbeiten ansehen',
      turnaroundLabel: 'Typische Lieferzeit',
      requestService: 'Bereich anfragen',
    },
    comparison: {
      title: 'Vorher & Nachher',
      description:
        'Ziehen Sie den Regler über jede Aufnahme, um Rohdatei und fertige Retusche mit Color Grading direkt zu vergleichen.',
      beforeLabel: 'RAW Original',
      afterLabel: 'Finales Grading',
      dragHint: 'Regler ziehen oder Pfeiltasten nutzen',
      inspectProject: 'Vollständige Analyse öffnen',
      selectStudy: 'Beispiel auswählen',
    },
    work: {
      title: 'Ausgewählte Arbeiten',
      description:
        'Kuratierte Retusche- und Farbarbeiten nach Disziplin. Klicken Sie auf eine Arbeit für das vollständige Lightbox-Profil.',
      allFilter: 'Alle Arbeiten',
      openCase: 'Lightbox öffnen',
      viewPortfolio: 'Auf Adobe Portfolio ansehen',
      itemsCount: 'Tafeln',
    },
    process: {
      title: 'Wie jedes Bild entsteht',
      description:
        'Ein ruhiger, wiederholbarer Vier-Stufen-Prozess für Farbtreue, natürliche Texturen und verlässliche Remote-Lieferung.',
      toolsHeading: 'Farbkalibrierte Werkzeuge',
    },
    about: {
      title: 'Hinter dem Pinsel',
      lead: 'Ich bin Mohamed Emad, Photo Editor und Colorist hinter Starry Art—jedes Bild behandle ich mit der Lichtführung und Zurückhaltung eines Gemäldes.',
      body1:
        'Seit über sieben Jahren arbeite ich remote mit Porträtfotografen, Luxus-Produktstudios, Hochzeitsagenturen und Creative Directors in Europa und dem Nahen Osten. Mein Fokus liegt auf unsichtbarer Retusche, echter Hauttextur und stimmigen Farbwelten für Print und Digital.',
      body2:
        'Ob projektweise Freelance-Unterstützung oder langfristige Einbindung in Ihr Remote-Team: Ich liefere in kalibrierten Farbräumen mit klaren Zeitfenstern.',
      availabilityFreelance: 'Offen für Freelance-Aufträge',
      availabilityRemote: 'Offen für Vollzeit-/Teilzeit-Remote-Rollen',
      downloadCv: 'Lebenslauf laden',
      hireBtn: 'Gespräch starten',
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
      footerTagline: 'Fine-Art Bildbearbeitung, Retusche & Color Grading · Weltweit Remote',
      rights: 'Alle Rechte vorbehalten.',
    },
    lightbox: {
      close: 'Lightbox schließen',
      before: 'Vorher',
      after: 'Nachher',
      compareMode: 'Slider-Vergleich',
      sideBySideMode: 'Nebeneinander',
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
    },
    quoteModal: {
      title: 'Mit Starry Art arbeiten',
      subtitle: 'Wählen Sie ein Freelance-Angebot oder senden Sie Details zu einer Remote-Position.',
      tabFreelance: 'Freelance-Angebot',
      tabRemote: 'Remote-Stelle',
      nameLabel: 'Ihr Name',
      namePlaceholder: 'Nadia Mansour',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'sie@studio.de',
      companyLabelFreelance: 'Studio / Marke (optional)',
      companyLabelRemote: 'Unternehmen / Team',
      companyPlaceholder: 'Atelier Nord',
      serviceLabel: 'Leistungsbereich',
      roleLabel: 'Art der Stelle',
      budgetLabel: 'Budget / Bildumfang',
      compensationLabel: 'Gehaltsrahmen (optional)',
      timelineLabel: 'Gewünschte Lieferzeit',
      startDateLabel: 'Gewünschter Starttermin',
      messageLabelFreelance: 'Projektbrief & Referenzen',
      messageLabelRemote: 'Rollenbeschreibung, Workflow & Zeitzone',
      messagePlaceholder: 'Bildanzahl, Farbstimmung, Referenzlinks oder Teamdetails…',
      submitFreelance: 'Anfrage senden',
      submitRemote: 'Stellenanfrage senden',
      submitting: 'Wird gesendet…',
      errorRequired: 'Bitte füllen Sie Name, E-Mail und Nachricht aus.',
      errorEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      errorSubmit: 'Versand fehlgeschlagen. Nutzen Sie die direkte E-Mail-Option unten.',
      successTitle: 'Anfrage erhalten',
      successMessage:
        'Vielen Dank für Ihre Nachricht. Ihr Briefing wurde vorbereitet und Mohamed meldet sich innerhalb von 24 Stunden.',
      successMailtoHint: 'Kein Backend-Webhook hinterlegt—öffnen Sie Ihr E-Mail-Programm für den direkten Versand.',
      openMailClient: 'Im E-Mail-Programm öffnen',
      close: 'Schließen',
      sendAnother: 'Weitere Anfrage senden',
    },
  },
};
