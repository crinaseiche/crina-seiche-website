export type Lang = 'en' | 'ro';
export type Localized = Record<Lang, string>;

export const site = {
  name: 'Crina Seiche',
  url: 'https://crinaseiche.pages.dev',
  email: 'crina.seiche@gmail.com',
  phone: '+40744878670',
  phoneDisplay: '+40 744 878 670',
  github: 'https://github.com/crinaseiche',
  linkedin: 'https://www.linkedin.com/in/crinaseiche/',
  ogImage: '/og-image.png',

  /**
   * CV download: the approved English PDF in `public/`, offered on both language versions.
   * Set a language to `null` to hide its "Download CV" buttons. When the CV changes,
   * replace public/Crina_Seiche_CV.pdf with the new approved PDF (same file name).
   */
  cv: {
    en: '/Crina_Seiche_CV.pdf',
    ro: '/Crina_Seiche_CV.pdf',
  } as Record<Lang, string | null>,
};

export const t = (value: Localized, lang: Lang) => value[lang];
