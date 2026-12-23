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
   * CV download. Leave a language as `null` until an approved, current PDF exists:
   * the "Download CV" buttons only render when a path is set.
   */
  cv: {
    en: null,
    ro: null,
  } as Record<Lang, string | null>,
};

export const t = (value: Localized, lang: Lang) => value[lang];
