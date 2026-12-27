import type {
  PortfolioProject,
  ProcessStep,
  ServicePillar,
  Testimonial,
} from '../types/portfolio';

export const HERO_ARTWORK_SRC = '/images/hero-starry-portrait.jpg';

export const servicePillars: ServicePillar[] = [
  {
    id: 'portrait',
    image: '/images/service-portrait.jpg',
    objectPosition: '50% 12%',
    title: {
      en: 'Portrait & Fashion Retouching',
      ar: 'تعديل البورتريه والأزياء',
      de: 'Porträt- & Fashion-Retusche',
    },
    shortDescription: {
      en: 'Frequency separation, micro-dodge & burn, stray hair cleanup, and true-to-life skin texture built for editorial print.',
      ar: 'فصل الترددات، نحت الإضاءة والظلال، تنظيف الشعر المتطاير، والحفاظ على ملمس البشرة الطبيعي للنشر التحريري.',
      de: 'Frequenztrennung, feines Dodge & Burn, Haarbereinigung und authentische Hauttextur für Editorial-Print.',
    },
    deliverables: {
      en: ['Natural skin texture preservation', 'Garment sculpting & crease control', 'High-res CMYK / sRGB print masters'],
      ar: ['حفظ ملمس البشرة الطبيعي', 'تشكيل الملابس وإزالة التجاعيد', 'نسخ عالية الدقة للطباعة والنشر'],
      de: ['Erhalt natürlicher Hauttextur', 'Kleidungs- & Faltenretusche', 'Hochauflösende CMYK-/sRGB-Master'],
    },
    turnaround: {
      en: '24–48h',
      ar: '24–48 ساعة',
      de: '24–48 Std.',
    },
  },
  {
    id: 'commercial',
    image: '/images/service-commercial.jpg',
    title: {
      en: 'Commercial & Product',
      ar: 'المنتجات والإعلانات',
      de: 'Produkt- & Werberetusche',
    },
    shortDescription: {
      en: 'Specular polish for jewelry, glass, watches, and packaging with dust removal, composite reflections, and crisp material accuracy.',
      ar: 'تلميع انعكاسات المجوهرات والزجاج والساعات وإزالة الغبار وبناء إضاءة نظيفة ودقة ألوان عالية للمنتجات.',
      de: 'Hochglanz-Retusche für Schmuck, Glas, Uhren und Packaging inklusive Staubentfernung und exakter Materialtreue.',
    },
    deliverables: {
      en: ['Glass, metal & gemstone reconstruction', 'Clipping paths & shadow compositing', 'Multi-ratio campaign exports'],
      ar: ['إعادة بناء انعكاسات الزجاج والمعادن', 'مسارات القص ودمج الظلال', 'تصدير بمقاسات الحملات المتعددة'],
      de: ['Glas-, Metall- & Edelstein-Veredelung', 'Freisteller & Schatten-Compositing', 'Multi-Format-Kampagnenexporte'],
    },
    turnaround: {
      en: '24–48h',
      ar: '24–48 ساعة',
      de: '24–48 Std.',
    },
  },
  {
    id: 'wedding',
    image: '/images/service-wedding.jpg',
    objectPosition: '50% 35%',
    title: {
      en: 'Wedding & Editorial',
      ar: 'الأعراس واللقطات التحريرية',
      de: 'Hochzeit & Editorial',
    },
    shortDescription: {
      en: 'Consistent film-inspired culling and tonal grading across full wedding galleries and architectural stories without muddy highlights.',
      ar: 'فرز وتنسيق لوني متناسق بروح الأفلام الكلاسيكية عبر ألبومات الزفاف الكاملة والقصص المعمارية دون فقدان الإضاءة.',
      de: 'Konsistente, filmisch inspirierte Ausarbeitung kompletter Hochzeitsgalerien und Architekturserien mit sanften Lichtern.',
    },
    deliverables: {
      en: ['Full-gallery tonal matching', 'Architectural vertical alignment', 'Custom Lightroom catalog delivery'],
      ar: ['توحيد التوازن اللوني للألبوم', 'ضبط استقامة الخطوط المعمارية', 'تسليم كتالوج Lightroom مخصص'],
      de: ['Durchgängiger Galerie-Look', 'Architektonische Perspektivkorrektur', 'Individueller Lightroom-Katalog'],
    },
    turnaround: {
      en: '3–5 days',
      ar: '3–5 أيام',
      de: '3–5 Tage',
    },
  },
  {
    id: 'color',
    image: '/images/service-color.jpg',
    title: {
      en: 'Color Grading & Restoration',
      ar: 'تصحيح الألوان والترميم',
      de: 'Color Grading & Restaurierung',
    },
    shortDescription: {
      en: 'Signature look development, bespoke LUT creation, color-cast neutralization, and careful archival restoration of vintage prints.',
      ar: 'بناء هويات لونية مميزة، تصميم ملفات LUT مخصصة، معادلة الانحرافات اللونية، وترميم الصور الأرشيفية القديمة.',
      de: 'Individuelle Look-Entwicklung, maßgeschneiderte LUTs, Farbstichkorrektur und feinfühlige Restaurierung historischer Drucke.',
    },
    deliverables: {
      en: ['Bespoke campaign LUT & preset packs', 'Print-calibrated soft proofing', 'Damage, crease & fade restoration'],
      ar: ['حزم LUT وبريسيت مخصصة للحملات', 'معاينة ألوان دقيقة للطباعة', 'ترميم الخدوش والبهتان والتلف'],
      de: ['Maßgeschneiderte LUT- & Preset-Pakete', 'Druckkalibriertes Soft-Proofing', 'Riss-, Kratzer- & Farbverfall-Restaurierung'],
    },
    turnaround: {
      en: '24–72h',
      ar: '24–72 ساعة',
      de: '24–72 Std.',
    },
  },
];

export const curatedProjects: PortfolioProject[] = [
  {
    id: 'nocturne-atelier-portrait',
    title: {
      en: 'Nocturne Silk — Beauty Editorial',
      ar: 'حرير الليل — بورتريه تحريري',
      de: 'Nocturne Silk — Beauty-Editorial',
    },
    category: 'portrait',
    client: 'Atelier Vance Paris',
    year: '2026',
    location: 'Paris · Remote',
    locationLocalized: {
      en: 'Paris · Remote',
      ar: 'باريس · عن بُعد',
      de: 'Paris · Remote',
    },
    beforeImage: '/images/work-fashion-before.jpg',
    afterImage: '/images/work-fashion-after.jpg',
    objectPosition: '50% 18%',
    summary: {
      en: 'Sculpted chiaroscuro beauty retouch pairing warm ochre skin luminance against a refined midnight-slate studio shadow curve.',
      ar: 'تعديل جمال تحريري متوازن يبرز دفء البشرة الطبيعي أمام ظلال استوديو زرقاء داكنة ناعمة.',
      de: 'Plastische Beauty-Retusche mit warmen Hautlichtern im Kontrast zu kühlen Mitternachtstönen im Hintergrund.',
    },
    gradingNotes: {
      en: 'Neutralized a +9 green fluorescent cast, preserved pore micro-contrast via two-band frequency separation, and balanced a +420K key warmth against cool cobalt shadows in the blazer.',
      ar: 'معادلة انحراف لوني أخضر بمقدار +9، والحفاظ على مسام البشرة بفصل الترددات، وموازنة إضاءة دافئة مع ظلال كوبالت باردة في المعطف.',
      de: 'Grünstich (+9) neutralisiert, Hautporen per Frequenztrennung erhalten und eine +420K-Lichtwärme gegen kühle Kobaltschatten gesetzt.',
    },
    deliverables: ['16-bit TIFF Print Master', 'Web sRGB Suite', 'Before/After Client Proof'],
    deliverablesLocalized: {
      en: ['16-bit TIFF Print Master', 'Web sRGB Suite', 'Before/After Client Proof'],
      ar: ['ماستر طباعة 16-bit TIFF', 'نسخ ويب sRGB', 'مقارنة قبل/بعد للعميل'],
      de: ['16-Bit-TIFF-Druckmaster', 'Web-sRGB-Export', 'Vorher/Nachher-Abnahme'],
    },
    featured: true,
    adobeUrl: 'https://starryart.myportfolio.com/nocturne-silk',
    meta: {
      profile: 'Starry Ochre Print v3',
      temperatureShift: '+420K / −6 Tint',
      dynamicRange: '13.4 EV retained',
      dynamicRangeLocalized: {
        en: '13.4 EV retained',
        ar: '13.4 EV محفوظة',
        de: '13,4 EV erhalten',
      },
      retouchHours: 3.5,
      software: ['Photoshop', 'Capture One Pro'],
    },
  },
  {
    id: 'obsidian-horology-macro',
    title: {
      en: 'Obsidian & Solitaire — Macro Campaign',
      ar: 'أوبسيديان وسوليتير — حملة مجوهرات',
      de: 'Obsidian & Solitaire — Makro-Kampagne',
    },
    category: 'commercial',
    client: 'Maison Kaelen Geneva',
    year: '2026',
    location: 'Geneva · Remote',
    locationLocalized: {
      en: 'Geneva · Remote',
      ar: 'جنيف · عن بُعد',
      de: 'Genf · Remote',
    },
    beforeImage: '/images/work-product-before.jpg',
    afterImage: '/images/work-product-after.jpg',
    objectPosition: '50% 50%',
    summary: {
      en: 'Precision dust removal, crystal reflection reconstruction, and dramatic specular grading for a timepiece and solitaire launch.',
      ar: 'إزالة دقيقة للغبار وإعادة بناء انعكاسات الزجاج وتدريج لمعان الماس لحملة إطلاق ساعة وخاتم فاخر.',
      de: 'Präzise Staubentfernung, Glasreflex-Rekonstruktion und dramatische Glanzlichtführung für Uhren- und Schmuckmakros.',
    },
    gradingNotes: {
      en: 'Eliminated 140+ micro-dust specs across the watch bezel and slate rock, deepened obsidian blacks without crushing wet stone texture, and introduced subtle warm bounce accents across the gold prongs.',
      ar: 'إزالة أكثر من 140 ذرة غبار عن إطار الساعة والصخر، وتعميق الأسود دون فقدان ملمس البلل، مع إبراز بريق دافئ طفيف على المخالب.',
      de: 'Über 140 Mikropartikel entfernt, Obsidianschwarz vertieft ohne Steinzeichnung zu verlieren und feine warme Akzente gesetzt.',
    },
    deliverables: ['Layered PSD Archive', 'E-commerce Clean Cutout', 'Billboard TIFF'],
    deliverablesLocalized: {
      en: ['Layered PSD Archive', 'E-commerce Clean Cutout', 'Billboard TIFF'],
      ar: ['أرشيف PSD بطبقات مفتوحة', 'قص نظيف للمتاجر الإلكترونية', 'ملف TIFF للوحات الإعلانية'],
      de: ['Ebenen-PSD-Archiv', 'E-Commerce-Freisteller', 'Billboard-TIFF'],
    },
    featured: true,
    adobeUrl: 'https://starryart.myportfolio.com/obsidian-solitaire',
    meta: {
      profile: 'Jewel Specular D65',
      temperatureShift: '+180K / Neutral',
      temperatureShiftLocalized: {
        en: '+180K / Neutral',
        ar: '+180K / محايد',
        de: '+180K / Neutral',
      },
      dynamicRange: '14.0 EV controlled',
      dynamicRangeLocalized: {
        en: '14.0 EV controlled',
        ar: '14.0 EV متوازنة',
        de: '14,0 EV kontrolliert',
      },
      retouchHours: 5.0,
      software: ['Photoshop', 'Camera Raw'],
    },
  },
  {
    id: 'colonnade-golden-vows',
    title: {
      en: 'Colonnade Vows — Destination Wedding',
      ar: 'عهود الأعمدة — زفاف كلاسيكي',
      de: 'Colonnade Vows — Destination-Hochzeit',
    },
    category: 'wedding',
    client: 'Lina & Marco Studio',
    year: '2025',
    location: 'Florence · Remote',
    locationLocalized: {
      en: 'Florence · Remote',
      ar: 'فلورنسا · عن بُعد',
      de: 'Florenz · Remote',
    },
    beforeImage: '/images/work-wedding-before.jpg',
    afterImage: '/images/work-wedding-after.jpg',
    objectPosition: '50% 42%',
    summary: {
      en: 'Full 680-frame editorial wedding gallery unified under warm stone highlights and soft cool museum shadows.',
      ar: 'توحيد ألبوم زفاف كامل من 680 صورة بإضاءة ذهبية دافئة وظلال حجرية باردة بطابع متحفي.',
      de: 'Einheitliches Grading einer 680-Bilder-Hochzeitsserie mit warmem Abendlicht und ruhigen Architekturschatten.',
    },
    gradingNotes: {
      en: 'Built a bespoke Kodak Portra-inspired tone curve to keep wedding dress lace crisp inside diagonal sunlight while cooling stone shadows gently toward slate blue for sculptural depth.',
      ar: 'تصميم منحنى لوني مستوحى من Kodak Portra لحفظ تفاصيل الفستان داخل ضوء الشمس المائل مع تبريد ظلال الأعمدة لإضافة عمق.',
      de: 'Maßgeschneiderte Portra-inspirierte Gradationskurve bewahrt Spitzenzeichnung im Gegenlicht und kühlt die Kolonnadenschatten sanft ab.',
    },
    deliverables: ['680-Image Lightroom Catalog', '45 Hero Retouched Prints', 'Album Spread Color Proofs'],
    deliverablesLocalized: {
      en: ['680-Image Lightroom Catalog', '45 Hero Retouched Prints', 'Album Spread Color Proofs'],
      ar: ['كتالوج Lightroom لـ 680 صورة', '45 صورة رئيسية معدّلة للطباعة', 'بروفات ألوان لصفحات الألبوم'],
      de: ['Lightroom-Katalog (680 Bilder)', '45 retuschierte Print-Motive', 'Album-Farbproofs'],
    },
    featured: true,
    adobeUrl: 'https://starryart.myportfolio.com/colonnade-vows',
    meta: {
      profile: 'Florentine Film Warmth',
      temperatureShift: '+650K / +4 Tint',
      dynamicRange: '12.8 EV film curve',
      dynamicRangeLocalized: {
        en: '12.8 EV film curve',
        ar: '12.8 EV منحنى فيلم',
        de: '12,8 EV Filmkurve',
      },
      retouchHours: 2.5,
      software: ['Lightroom Classic', 'Photoshop'],
    },
  },
  {
    id: 'blue-hour-coastal-villa',
    title: {
      en: 'Blue Hour Villa — Architectural Twilight',
      ar: 'فيلا الساعة الزرقاء — تصوير معماري',
      de: 'Blue Hour Villa — Architektur im Zwielicht',
    },
    category: 'color',
    client: 'Helios Architectural Press',
    year: '2026',
    location: 'Mallorca · Remote',
    locationLocalized: {
      en: 'Mallorca · Remote',
      ar: 'مايوركا · عن بُعد',
      de: 'Mallorca · Remote',
    },
    beforeImage: '/images/work-estate-before.jpg',
    afterImage: '/images/work-estate-after.jpg',
    objectPosition: '50% 50%',
    summary: {
      en: 'Balanced exposure blending and twilight sky grading transforming flat dusk brackets into a rich interior-exterior study.',
      ar: 'دمج تعريضات الإضاءة وتصحيح سماء الغسق لتحويل لقطة معمارية مسطحة إلى صورة متوازنة بين الداخل والخارج.',
      de: 'Präzises Exposure-Blending und Dämmerungs-Grading für einen ausgewogenen Dialog zwischen Architektur und Innenlicht.',
    },
    gradingNotes: {
      en: 'Harmonized 2700K interior tungsten glow with a deep sapphire sky gradient, straightened lens convergence, and refined infinity-pool reflections for uninterrupted symmetry.',
      ar: 'موازنة إضاءة داخلية دافئة بدرجة 2700K مع سماء ياقوتية عميقة وضبط المنظور المعماري وصقل انعكاس المسبح.',
      de: '2700K-Innenbeleuchtung mit tiefblauem Abendhimmel abgestimmt, stürzende Linien korrigiert und Poolreflexionen beruhigt.',
    },
    deliverables: ['Editorial Spread TIFF', 'Web Gallery Exports', 'HDR Blending Master'],
    deliverablesLocalized: {
      en: ['Editorial Spread TIFF', 'Web Gallery Exports', 'HDR Blending Master'],
      ar: ['ملف TIFF للنشر التحريري', 'نسخ جاهزة لمعارض الويب', 'ماستر دمج HDR'],
      de: ['Editorial-Doppelseite (TIFF)', 'Webgalerie-Exporte', 'HDR-Blending-Master'],
    },
    featured: true,
    adobeUrl: 'https://starryart.myportfolio.com/blue-hour-villa',
    meta: {
      profile: 'Midnight Azure Arch LUT',
      temperatureShift: 'Split 2700K / 7100K',
      dynamicRange: '15.2 EV blended',
      dynamicRangeLocalized: {
        en: '15.2 EV blended',
        ar: '15.2 EV مدمجة',
        de: '15,2 EV geblendet',
      },
      retouchHours: 4.0,
      software: ['Photoshop', 'Lightroom Classic', 'Color.io'],
    },
  },
  {
    id: 'saffron-table-chiaroscuro',
    title: {
      en: 'Saffron & Slate — Culinary Study',
      ar: 'الزعفران واللوح الداكن — تصوير طعام',
      de: 'Safran & Schiefer — Kulinarische Serie',
    },
    category: 'commercial',
    client: 'Osteria Solis',
    year: '2026',
    location: 'Milan · Remote',
    locationLocalized: {
      en: 'Milan · Remote',
      ar: 'ميلانو · عن بُعد',
      de: 'Mailand · Remote',
    },
    beforeImage: '/images/work-food-before.jpg',
    afterImage: '/images/work-food-after.jpg',
    objectPosition: '50% 50%',
    summary: {
      en: 'Rich candlelit dining color grade enhancing warm sauce gloss and handmade pasta texture against matte dark stone.',
      ar: 'تصحيح ألوان سينمائي بإضاءة الشموع يبرز لمعان الصلصة وملمس المعكرونة اليدوية فوق حجر داكن مطفي.',
      de: 'Stimmungsvolles Kerzenlicht-Grading mit satter Soßentextur und edlem Kontrast auf mattem Schiefer.',
    },
    gradingNotes: {
      en: 'Shaped directional falloff around the ceramic rim, lifted golden saffron saturation selectively without warming neutral stoneware, and cleaned stray crumbs for print menu clarity.',
      ar: 'توجيه سقوط الضوء حول الإناء الخزفي وتعزيز تشبع الزعفران الذهبي انتقائياً دون التأثير على حيادية الطبق الداكن.',
      de: 'Gerichteter Lichtabfall um den Tellerrand, selektive Safran-Sättigung und feine Reinigung für den hochwertigen Menüdruck.',
    },
    deliverables: ['Menu Print Masters', 'Social Editorial Crops', 'Warm Candlelight Preset'],
    deliverablesLocalized: {
      en: ['Menu Print Masters', 'Social Editorial Crops', 'Warm Candlelight Preset'],
      ar: ['ماستر طباعة القوائم', 'مقاسات مخصصة للشبكات', 'بريسيت إضاءة الشموع الدافئة'],
      de: ['Menü-Druckmaster', 'Social-Editorial-Crops', 'Warmes Kerzenlicht-Preset'],
    },
    featured: false,
    adobeUrl: 'https://starryart.myportfolio.com/saffron-slate',
    meta: {
      profile: 'Chiaroscuro Table v2',
      temperatureShift: '+310K / −2 Tint',
      dynamicRange: '12.1 EV rich shadows',
      dynamicRangeLocalized: {
        en: '12.1 EV rich shadows',
        ar: '12.1 EV ظلال غنية',
        de: '12,1 EV satte Tiefen',
      },
      retouchHours: 2.0,
      software: ['Capture One Pro', 'Photoshop'],
    },
  },
  {
    id: 'alpine-twilight-study',
    title: {
      en: 'Alpine Silence — Twilight Color Grade',
      ar: 'صمت الألب — تصحيح ألوان الغسق',
      de: 'Alpines Schweigen — Dämmerungs-Grading',
    },
    category: 'color',
    client: 'Northlight Travel Quarterly',
    year: '2026',
    location: 'Dolomites · Remote',
    locationLocalized: {
      en: 'Dolomites · Remote',
      ar: 'الدولوميت · عن بُعد',
      de: 'Dolomiten · Remote',
    },
    beforeImage: '/images/work-alpine-before.jpg',
    afterImage: '/images/service-color.jpg',
    objectPosition: '50% 45%',
    summary: {
      en: 'Teal-and-ochre split toning bringing atmospheric separation to misty twilight peaks reflected in glacial water.',
      ar: 'تدرج لوني متوازن بين الأزرق العميق والعنبر يبرز ضباب القمم الجبلية وانعكاسها فوق البحيرة.',
      de: 'Ausgewogenes Petrol-Ocker-Split-Toning für tiefe Lichtstimmung zwischen Gipfelnebel und Bergsee.',
    },
    gradingNotes: {
      en: 'Recovered clipped mist highlights, sculpted ridge micro-contrast, deepened midnight-teal shadow planes, and kissed the peak line with subtle warm rose-gold horizon luminance.',
      ar: 'استعادة تفاصيل الضباب في الإضاءة العالية، إبراز تباين الحواف الصخرية، وتعميق ظلال المياه مع لمسة دفء وردية ذهبية على الأفق.',
      de: 'Nebellichter zurückgeholt, Gratkontraste herausgearbeitet, tiefe Petrolschatten geformt und einen sanften Roségold-Horizont gesetzt.',
    },
    deliverables: ['Large-Format Print TIFF', 'Custom Mountain LUT', 'Web Editorial Suite'],
    deliverablesLocalized: {
      en: ['Large-Format Print TIFF', 'Custom Mountain LUT', 'Web Editorial Suite'],
      ar: ['ملف TIFF للطباعة الكبيرة', 'ملف LUT مخصص للمشاهد الجبلية', 'حزمة النشر التحريري للويب'],
      de: ['Großformat-Druck-TIFF', 'Individuelles Mountain-LUT', 'Web-Editorial-Suite'],
    },
    featured: false,
    adobeUrl: 'https://starryart.myportfolio.com/alpine-silence',
    meta: {
      profile: 'Dolomite Twilight LUT',
      temperatureShift: 'Split 3400K / 6800K',
      dynamicRange: '14.3 EV recovered',
      dynamicRangeLocalized: {
        en: '14.3 EV recovered',
        ar: '14.3 EV مستعادة',
        de: '14,3 EV wiederhergestellt',
      },
      retouchHours: 3.0,
      software: ['Lightroom Classic', 'Color.io', 'Photoshop'],
    },
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 'I',
    title: {
      en: 'Raw Assessment',
      ar: 'تقييم الملفات الخام',
      de: 'RAW-Analyse',
    },
    description: {
      en: 'Review exposure latitudes, white-balance drift, lens geometry, and reference moodboards before making a single global edit.',
      ar: 'فحص المدى الديناميكي وتوازن اللون الأبيض والعدسة والمراجع البصرية قبل البدء بأي تعديل شامل.',
      de: 'Prüfung von Belichtung, Weißabgleich, Objektivgeometrie und Moodboards vor der ersten Korrektur.',
    },
  },
  {
    step: 'II',
    title: {
      en: 'Retouch & Cleanup',
      ar: 'التنظيف والتعديل الدقيق',
      de: 'Retusche & Bereinigung',
    },
    description: {
      en: 'Non-destructive dust removal, skin frequency separation, garment smoothing, and distraction cleanup preserving organic grain and texture.',
      ar: 'إزالة غير إتلافية للغبار والشوائب وفصل الترددات للبشرة وتنظيم الملابس مع الحفاظ على الملمس الطبيعي.',
      de: 'Non-destruktive Staubentfernung, Frequenztrennung und Faltenkorrektur bei vollem Strukturerhalt.',
    },
  },
  {
    step: 'III',
    title: {
      en: 'Color Grading',
      ar: 'تصحيح وتدريج الألوان',
      de: 'Color Grading',
    },
    description: {
      en: 'Sculpt light ratios, split-tone highlights and shadows harmoniously, and match every plate across a cohesive museum-ready palette.',
      ar: 'نحت توازن الإضاءة وموازنة الظلال والإضاءات ومطابقة جميع صور السلسلة ضمن لوحة لونية واحدة متجانسة.',
      de: 'Lichtkontraste formen, Lichter und Schatten harmonisch tonen und jede Serie farblich exakt angleichen.',
    },
  },
  {
    step: 'IV',
    title: {
      en: 'Calibrated Delivery',
      ar: 'التسليم المعاير',
      de: 'Kalibrierte Auslieferung',
    },
    description: {
      en: 'Soft-proofed exports in CMYK, AdobeRGB, and sRGB delivered with crisp naming, layered archives, and revision flexibility.',
      ar: 'تصدير معاير بصيغ الطباعة والويب مع تسمية منظمة وملفات طبقات مفتوحة ومرونة كاملة في المراجعات.',
      de: 'Soft-geprüfte Exporte in CMYK, AdobeRGB und sRGB inklusive sauberer Benennung und offener Ebenen.',
    },
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: {
      en: 'Mohamed understands skin and light better than any remote retoucher we have worked with. Every editorial plate comes back looking effortlessly untouched — only luminous.',
      ar: 'يفهم محمد البشرة والإضاءة بدقة نادرة. تعود كل صورة تحريرية بمظهر طبيعي تماماً لكنها مشرقة ومصقولة كلوحة فنية.',
      de: 'Mohamed versteht Haut und Licht besser als jeder andere Remote-Retuscheur, mit dem wir gearbeitet haben. Jede Serie wirkt völlig natürlich und dennoch strahlend.',
    },
    author: 'Claire Delacroix',
    role: {
      en: 'Creative Producer, Atelier Vance',
      ar: 'منتجة إبداعية، Atelier Vance',
      de: 'Creative Producer, Atelier Vance',
    },
    projectType: {
      en: 'Fashion Campaign',
      ar: 'حملة أزياء',
      de: 'Modekampagne',
    },
  },
  {
    id: 't2',
    quote: {
      en: 'Our 680-image Florence wedding gallery felt like one unified film print from dawn ceremony to midnight dinner, delivered two days ahead of schedule.',
      ar: 'ظهر ألبوم الزفاف الكامل في فلورنسا كفيلم واحد متجانس من الصباح حتى منتصف الليل، وتم التسليم قبل الموعد بيومين.',
      de: 'Unsere Hochzeitsgalerie aus Florenz wirkte wie aus einem Guss — geliefert zwei Tage vor dem vereinbarten Termin.',
    },
    author: 'Marco Bellini',
    role: {
      en: 'Lead Photographer, Lina & Marco',
      ar: 'مصور رئيسي، Lina & Marco',
      de: 'Hauptfotograf, Lina & Marco',
    },
    projectType: {
      en: 'Wedding Gallery',
      ar: 'ألبوم زفاف',
      de: 'Hochzeitsgalerie',
    },
  },
  {
    id: 't3',
    quote: {
      en: 'His calm async communication and razor-sharp eye for glass and sapphire reflections made him our go-to partner for seasonal luxury launches.',
      ar: 'تواصله الهادئ وعينه الدقيقة في انعكاسات الزجاج والأحجار الكريمة جعلاه شريكنا المعتمد لكل إطلاقاتنا الموسمية.',
      de: 'Seine ruhige Kommunikation und der sichere Blick für Glas- und Saphirreflexionen machen ihn zu unserem festen Partner für Produktlaunches.',
    },
    author: 'Hendrik Baumann',
    role: {
      en: 'Art Director, Maison Kaelen',
      ar: 'مدير فني، Maison Kaelen',
      de: 'Art Director, Maison Kaelen',
    },
    projectType: {
      en: 'Macro Product Series',
      ar: 'سلسلة منتجات ماكرو',
      de: 'Makro-Produktserie',
    },
  },
];
