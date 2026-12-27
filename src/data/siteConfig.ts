/**
 * Centralized personal, contact, Adobe Portfolio, and social configuration.
 * Edit these placeholders once to customize the entire published website.
 */
export const siteConfig = {
  brandName: 'Starry Art',
  founderName: 'Mohamed Emad',
  role: {
    en: 'Senior Photo Editor & Colorist',
    ar: 'محرر صور ومصحح ألوان محترف',
    de: 'Senior Photo Editor & Colorist',
  },
  location: {
    en: 'Remote Worldwide · Cairo (UTC+2)',
    ar: 'عن بُعد حول العالم · القاهرة (UTC+2)',
    de: 'Weltweit remote · Kairo (UTC+2)',
  },
  availability: {
    openForFreelance: true,
    openForRemoteRoles: true,
    responseWindow: {
      en: 'Replies within 24 hours',
      ar: 'الرد خلال 24 ساعة',
      de: 'Antwort innerhalb von 24 Stunden',
    },
  },
  stats: {
    yearsExperience: '7+',
    projectsDelivered: '420+',
    avgTurnaround: '24–48h',
    avgTurnaroundLocalized: {
      en: '24–48h',
      ar: '24–48 ساعة',
      de: '24–48 Std.',
    },
    clientRetention: '94%',
  },
  contact: {
    email: 'hello@starryart.studio',
    phoneDisplay: '+20 100 000 0000',
    /**
     * Optional Formspree or webhook endpoint for contact form submissions.
     * Example: 'https://formspree.io/f/yourFormId'
     */
    formEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? '',
    cvUrl: '/Mohamed-Emad-CV-Placeholder.txt',
  },
  adobePortfolio: {
    /**
     * Local JSON feed loaded silently at startup.
     * Edit public/data/adobe-portfolio.json to add/update your Adobe Portfolio projects.
     */
    jsonPath: '/data/adobe-portfolio.json',
    profileUrl: 'https://starryart.myportfolio.com',
  },
  socials: {
    adobePortfolio: 'https://starryart.myportfolio.com',
    instagram: 'https://instagram.com',
    behance: 'https://behance.net',
    linkedin: 'https://linkedin.com',
  },
  toolGroups: {
    software: [
      'Adobe Photoshop',
      'Lightroom Classic',
      'Capture One Pro',
      'Camera Raw',
      'Color.io',
    ],
    standards: [
      'Frequency Separation',
      'Calibrated Display (D65)',
    ],
  },
  tools: [
    'Adobe Photoshop',
    'Lightroom Classic',
    'Capture One Pro',
    'Camera Raw',
    'Color.io',
    'Frequency Separation',
    'Calibrated Display (D65)',
  ],
};
