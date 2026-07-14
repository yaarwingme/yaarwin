export const REGISTER_URL = 'https://4yaarwin.com/#/register?invitationCode=52323138615';

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Disclaimer', path: '/disclaimer' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
];

export const FOOTER_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Disclaimer', path: '/disclaimer' },
  { label: 'Contact Us', path: '/contact' },
];

export type PageSEO = {
  title: string;
  description: string;
  slug: string;
  focusKeyword: string;
};

export const PAGE_SEO: Record<string, PageSEO> = {
  home: {
    title: 'YaarWin Game APK Download, Login & Register Guide',
    description:
      'Download YaarWin Game APK, complete registration process, login guide, features, and latest app information for users.',
    slug: '/',
    focusKeyword: 'YaarWin Game',
  },
  about: {
    title: 'About YaarWin Game – Platform Overview & Mission',
    description:
      'Learn about YaarWin Game, our mission to deliver a secure and entertaining gaming platform, and what makes the YaarWin app experience unique.',
    slug: '/about',
    focusKeyword: 'YaarWin Game',
  },
  disclaimer: {
    title: 'Disclaimer – YaarWin Game Informational Notice',
    description:
      'Read the YaarWin Game disclaimer. This site is for informational purposes only. Understand the terms, limitations, and responsible-use guidelines.',
    slug: '/disclaimer',
    focusKeyword: 'YaarWin Game',
  },
  contact: {
    title: 'Contact Us – YaarWin Game Support & Inquiries',
    description:
      'Get in touch with the YaarWin Game team for support, questions, or inquiries. Use our contact form for a prompt response.',
    slug: '/contact',
    focusKeyword: 'YaarWin Game',
  },
  privacy: {
    title: 'Privacy Policy – YaarWin Game Data Protection',
    description:
      'Review the YaarWin Game Privacy Policy to understand how we collect, use, and protect your personal data and information.',
    slug: '/privacy-policy',
    focusKeyword: 'YaarWin Game',
  },
  terms: {
    title: 'Terms & Conditions – YaarWin Game Usage Agreement',
    description:
      'Read the YaarWin Game Terms & Conditions governing the use of our platform, app, and services. Know your rights and responsibilities.',
    slug: '/terms-and-conditions',
    focusKeyword: 'YaarWin Game',
  },
};
