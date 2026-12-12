import { LocalizedText, ProfileLink } from '../types/portfolio';

export const RESEARCH_INTERESTS: LocalizedText[] = [
  { tr: 'Pediatri', en: 'Pediatrics' },
  {
    tr: 'Tıp Bilişimi & Sağlık 4.0',
    en: 'Medical Informatics & Pediatrics 4.0',
  },
  {
    tr: 'Açıklanabilir Yapay Zekâ & KKD',
    en: 'Explainable AI & Clinical Decision Support',
  },
  { tr: 'Pediatrik Palyatif Bakım', en: 'Pediatric Palliative Care' },
  { tr: 'Çocuk Acil Tıbbı', en: 'Pediatric Emergency Medicine' },
  { tr: 'Bibliyometri', en: 'Bibliometrics' },
];

export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: 'orcid',
    label: { tr: 'ORCID', en: 'ORCID' },
    value: '0000-0002-8152-3043',
    href: 'https://orcid.org/0000-0002-8152-3043',
    external: true,
  },
  {
    id: 'scopus',
    label: { tr: 'Scopus', en: 'Scopus' },
    value: '59216263700',
    href: 'https://www.scopus.com/authid/detail.uri?authorId=59216263700',
    external: true,
  },
  {
    id: 'researchgate',
    label: { tr: 'ResearchGate', en: 'ResearchGate' },
    value: 'dersan-onur',
    href: 'https://www.researchgate.net/profile/dersan-onur',
    external: true,
  },
  {
    id: 'github',
    label: { tr: 'GitHub', en: 'GitHub' },
    value: 'onurdersan',
    href: 'https://github.com/onurdersan',
    external: true,
  },
  {
    id: 'linkedin',
    label: { tr: 'LinkedIn', en: 'LinkedIn' },
    value: 'dersanonur',
    href: 'https://www.linkedin.com/in/dersanonur',
    external: true,
  },
  {
    id: 'x',
    label: { tr: 'X', en: 'X' },
    value: '@dersanonur',
    href: 'https://x.com/dersanonur',
    external: true,
  },
  {
    id: 'mail',
    label: { tr: 'E-posta', en: 'Email' },
    value: 'info@dijitalpediatri.com',
    href: 'mailto:info@dijitalpediatri.com',
    external: false,
  },
];
