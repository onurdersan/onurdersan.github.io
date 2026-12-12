import { SkillGroup } from '../types/portfolio';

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
