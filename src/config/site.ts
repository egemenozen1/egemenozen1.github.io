export const site = {
  name: 'Egemen Özen',
  // Owner decision 2026-12-22: one message, two role families (AI quality; automation in small firms).
  role: 'AI quality & automation · Berlin',
  title: 'Egemen Özen — AI quality & automation, Berlin',
  description: 'I speak German, build AI and automation, and prove that it works correctly. Looking for roles in AI quality and LLM evaluation, or automation in small firms. Berlin, available now.',
  github: 'https://github.com/egemenozen1',
  linkedin: 'https://www.linkedin.com/in/egemen-ozen', // From the owner's CV.
  email: 'egemen.oezen@gmail.com', // Confirmed by the owner for public portfolio contact.
  url: 'https://egemenozen1.github.io',
  // Web copies of the owner's general CVs (2026-12-17) without phone number or date of birth; files chosen by the owner.
  cv: {
    en: '/cv/Egemen_Oezen_CV_EN.pdf',
    de: '/cv/Egemen_Oezen_Lebenslauf_DE.pdf',
  },
};

export const nav = [
  { href: '/#proof', label: 'Proof' },
  { href: '/#work', label: 'Projects' },
  { href: '/#about', label: 'Experience' },
  { href: '/de/', label: 'Deutsch', lang: 'de' },
] as const;
