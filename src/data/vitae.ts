import {
  PeerReviewJournal,
  SkillGroup,
  TimelineEntry,
} from '../types/portfolio';

export const APPOINTMENTS: TimelineEntry[] = [
  {
    id: 'tepecik',
    period: { tr: '2023 – Günümüz', en: '2023 – Present' },
    role: {
      tr: 'Çocuk Sağlığı ve Hastalıkları Uzmanı',
      en: 'Pediatrician (Specialist in Pediatrics)',
    },
    institution: {
      tr: 'SBÜ İzmir Tepecik Eğitim ve Araştırma Hastanesi',
      en: 'University of Health Sciences, İzmir Tepecik Training and Research Hospital',
    },
    href: 'https://tepecikeah.saglik.gov.tr/',
  },
  {
    id: 'behcet-uz-specialist',
    period: { tr: '2023 – 2024', en: '2023 – 2024' },
    role: {
      tr: 'Çocuk Sağlığı ve Hastalıkları Uzmanı',
      en: 'Pediatrician',
    },
    institution: {
      tr: 'SBÜ İzmir Dr. Behçet Uz Çocuk Hastalıkları ve Cerrahisi EAH',
      en: "University of Health Sciences, Dr. Behçet Uz Children's Hospital",
    },
    href: 'https://behcetuzch.saglik.gov.tr/',
  },
];

export const EDUCATIONS: TimelineEntry[] = [
  {
    id: 'residency',
    period: { tr: '2016 – 2020', en: '2016 – 2020' },
    role: {
      tr: 'Çocuk Sağlığı ve Hastalıkları Uzmanlık Eğitimi',
      en: 'Pediatric Residency',
    },
    institution: {
      tr: 'SBÜ İzmir Dr. Behçet Uz Çocuk Hastalıkları ve Cerrahisi EAH',
      en: "University of Health Sciences, Dr. Behçet Uz Children's Hospital",
    },
  },
  {
    id: 'md',
    period: { tr: '2008 – 2015', en: '2008 – 2015' },
    role: {
      tr: 'Tıp Doktoru (M.D.)',
      en: 'Doctor of Medicine (M.D.)',
    },
    institution: {
      tr: 'Dokuz Eylül Üniversitesi Tıp Fakültesi',
      en: 'Dokuz Eylül University, Faculty of Medicine',
    },
  },
];

export const PEER_REVIEW_JOURNALS: PeerReviewJournal[] = [
  {
    id: 'jmir',
    name: 'Journal of Medical Internet Research (JMIR)',
    issn: '1438-8871',
  },
  {
    id: 'jmir-pediatrics',
    name: 'JMIR Pediatrics and Parenting',
    issn: '2561-6722',
  },
  {
    id: 'jmir-formative',
    name: 'JMIR Formative Research',
    issn: '2561-326X',
  },
  {
    id: 'hca',
    name: 'Health Care Analysis',
    issn: '1573-3394',
  },
  {
    id: 'bmc-pediatrics',
    name: 'BMC Pediatrics',
    issn: '1471-2431',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'biostatistics',
    title: {
      tr: 'Biyoistatistik & Veri Analizi',
      en: 'Biostatistics & Data Analysis',
    },
    items: [
      { tr: 'R', en: 'R' },
      { tr: 'jamovi', en: 'jamovi' },
      { tr: 'SPSS', en: 'SPSS' },
      { tr: 'G*Power', en: 'G*Power' },
      { tr: 'Karma Yöntem', en: 'Mixed Methods' },
    ],
  },
  {
    id: 'methodology',
    title: {
      tr: 'Metodoloji & Araştırma Etiği',
      en: 'Methodology & Research Ethics',
    },
    items: [
      { tr: 'ICH-GCP', en: 'ICH-GCP' },
      {
        tr: 'Ölçek Geliştirme ve Uyarlama',
        en: 'Scale Development & Adaptation',
      },
      { tr: 'Bibliyometri', en: 'Bibliometrics' },
      { tr: 'Araştırma Etiği', en: 'Research Ethics' },
    ],
  },
  {
    id: 'project-writing',
    title: {
      tr: 'Bilimsel Proje Yönetimi',
      en: 'Scientific Grant Writing',
    },
    items: [
      {
        tr: 'TÜBİTAK ARDEB 1001/1002/3501 Proje Yazımı',
        en: 'TÜBİTAK ARDEB 1001/1002/3501 Grant Writing',
      },
      {
        tr: 'Sağlık Bilimlerinde Proje Yazımı',
        en: 'Applied Project Writing in Health Sciences',
      },
    ],
  },
  {
    id: 'software',
    title: {
      tr: 'Klinik Yazılım Geliştirme',
      en: 'Clinical Software Development',
    },
    items: [
      { tr: 'TypeScript', en: 'TypeScript' },
      { tr: 'React', en: 'React' },
      { tr: 'Next.js', en: 'Next.js' },
      { tr: 'Tailwind CSS', en: 'Tailwind CSS' },
      { tr: 'Flutter', en: 'Flutter' },
      { tr: 'Git', en: 'Git' },
    ],
  },
];
