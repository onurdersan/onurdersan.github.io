export type Lang = 'tr' | 'en';

export type Theme = 'light' | 'dark';

export type PublicationScope = 'all' | 'international' | 'national';

export type LocalizedText = Record<Lang, string>;

export type ProfileIconId =
  | 'orcid'
  | 'scopus'
  | 'researchgate'
  | 'github'
  | 'linkedin'
  | 'x'
  | 'mail';

export interface ProfileLink {
  id: ProfileIconId;
  label: LocalizedText;
  value: string;
  href: string;
  external: boolean;
}

export interface ToolActionLink {
  label: LocalizedText;
  href: string;
  kind: 'primary' | 'secondary' | 'doi';
  monospace?: boolean;
}

export interface SoftwareTool {
  id: string;
  name: string;
  category: LocalizedText;
  description: LocalizedText;
  guidelineNote: LocalizedText;
  links: ToolActionLink[];
}

export interface Publication {
  id: string;
  year: number;
  scope: Exclude<PublicationScope, 'all'>;
  indexLabel: LocalizedText;
  authors: string[];
  title: string;
  journal: string;
  citationDetails?: string;
  doi: string;
}

export interface TimelineEntry {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  institution: LocalizedText;
  href?: string;
}

export interface PeerReviewJournal {
  id: string;
  name: string;
  issn: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: LocalizedText[];
}
