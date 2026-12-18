export const site = {
  name: 'Egemen Özen',
  // Matches the CV headline finalised by the owner on 2026-12-17.
  role: 'AI Engineer · Applied AI, Agentic Systems & AI Automation',
  title: 'Egemen Özen — AI Engineer · Applied AI, Agentic Systems & AI Automation',
  description: 'Berlin-based AI engineer. Independent projects since 10/2026: agent systems, AI automation, live data products and open-source developer tools that show their evidence.',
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
  { href: '/#work', label: 'Projects' },
  { href: '/#open-source', label: 'Open source' },
  { href: '/#story', label: 'Path' },
] as const;
