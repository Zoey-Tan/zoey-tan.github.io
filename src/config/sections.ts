export type SectionKey =
  | 'about'
  | 'research'
  | 'publications'
  | 'projects'
  | 'presentations'
  | 'teaching'
  | 'service'
  | 'cv'
  | 'notes'
  | 'fun'
  | 'contact';

export type SectionMode =
  | 'homepage-only'
  | 'page-only'
  | 'featured-and-page'
  | 'hidden';

export type SectionConfig = {
  key: SectionKey;
  label: string;
  href?: string;
  mode: SectionMode;
  nav: boolean;
  homepageOrder?: number;
};

export const sections: Record<SectionKey, SectionConfig> = {
  about: {
    key: 'about',
    label: 'About',
    href: '/about',
    mode: 'featured-and-page',
    nav: true,
    homepageOrder: 10
  },
  research: {
    key: 'research',
    label: 'Research',
    href: '/#research',
    mode: 'homepage-only',
    nav: true,
    homepageOrder: 20
  },
  publications: {
    key: 'publications',
    label: 'Publications',
    href: '/publications',
    mode: 'featured-and-page',
    nav: true,
    homepageOrder: 30
  },
  projects: {
    key: 'projects',
    label: 'Projects',
    href: '/projects',
    mode: 'featured-and-page',
    nav: true,
    homepageOrder: 40
  },
  presentations: {
    key: 'presentations',
    label: 'Talks',
    href: '/presentations',
    mode: 'featured-and-page',
    nav: true,
    homepageOrder: 50
  },
  teaching: {
    key: 'teaching',
    label: 'Teaching',
    href: '/teaching',
    mode: 'featured-and-page',
    nav: true,
    homepageOrder: 60
  },
  service: {
    key: 'service',
    label: 'Service',
    href: '/#service',
    mode: 'homepage-only',
    nav: false,
    homepageOrder: 70
  },
  cv: {
    key: 'cv',
    label: 'CV',
    href: '/cv',
    mode: 'page-only',
    nav: true
  },
  notes: {
    key: 'notes',
    label: 'Notes',
    href: '/notes',
    mode: 'hidden',
    nav: false
  },
  fun: {
    key: 'fun',
    label: 'Geek Corner',
    href: '/#fun',
    mode: 'homepage-only',
    nav: false,
    homepageOrder: 80
  },
  contact: {
    key: 'contact',
    label: 'Contact',
    href: '/#contact',
    mode: 'homepage-only',
    nav: true,
    homepageOrder: 90
  }
};

export function isVisibleOnHomepage(key: SectionKey) {
  const mode = sections[key].mode;
  return mode === 'homepage-only' || mode === 'featured-and-page';
}

export function isVisibleAsPage(key: SectionKey) {
  const mode = sections[key].mode;
  return mode === 'page-only' || mode === 'featured-and-page';
}

export const navSections = Object.values(sections).filter(
  (section) => section.nav && section.mode !== 'hidden'
);
