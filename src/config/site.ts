export const siteConfig = {
  name: 'Andicha Eka Prastya',
  role: 'Software Engineer',
  title: 'Andicha Eka Prastya | Software Engineer — System Analysis & Design',
  description:
    'Andicha Eka Prastya (andichapras) is a Software Engineer in Jakarta with experience in banking systems, requirements analysis, API design, and technical leadership.',
  language: 'en',
  locale: 'en_US',
  location: 'Jakarta, Indonesia',
  email: 'andichapras@gmail.com',
  whatsapp: 'https://wa.me/6282140477200',
  socials: {
    github: 'https://github.com/andichapras',
    linkedin: 'https://www.linkedin.com/in/andichapras',
  },
} as const;

export type SiteConfig = typeof siteConfig;
