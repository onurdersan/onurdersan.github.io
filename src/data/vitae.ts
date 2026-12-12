import { SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'clinical-pediatrics',
    title: {
      tr: 'Klinik Pediatri & Bakım Alanları',
      en: 'Clinical Pediatrics & Care Domains',
    },
    summary: {
      tr: 'Yatak başı pediatrik izlem, akut acil yönetim ve tıbbi karmaşık çocukların çok disiplinli bakımı.',
      en: 'Bedside pediatric care, acute emergency management, and multidisciplinary care for children with medical complexity.',
    },
    items: [
      { tr: 'Genel Pediatri', en: 'General Pediatrics' },
      { tr: 'Pediatrik Palyatif Bakım', en: 'Pediatric Palliative Care' },
      { tr: 'Çocuk Acil Tıbbı', en: 'Pediatric Emergency Medicine' },
      {
        tr: 'Tıbbi Karmaşık Çocuklar (CMC & CCC v3)',
        en: 'Children with Medical Complexity (CMC & CCC v3)',
      },
      {
        tr: 'Büyüme ve Mikrobesin Değerlendirmesi',
        en: 'Growth & Micronutrient Assessment',
      },
    ],
  },
  {
    id: 'medical-informatics-ai',
    title: {
      tr: 'Tıp Bilişimi & Açıklanabilir Yapay Zekâ',
      en: 'Medical Informatics & Explainable AI',
    },
    summary: {
      tr: 'Pediatri 4.0 çerçevesinde kılavuza izlenebilir klinik karar destek sistemleri ve yorumlanabilir makine öğrenmesi.',
      en: 'Guideline-traceable clinical decision support and interpretable machine learning under the Pediatrics 4.0 framework.',
    },
    items: [
      {
        tr: 'Klinik Karar Destek Sistemleri (KKDS)',
        en: 'Clinical Decision Support Systems (CDSS)',
      },
      {
        tr: 'Açıklanabilir Yapay Zekâ (XAI)',
        en: 'Explainable AI (XAI)',
      },
      {
        tr: 'Denetimli Makine Öğrenmesi',
        en: 'Supervised Machine Learning',
      },
      {
        tr: 'Sağlıkta Büyük Dil Modelleri (LLM)',
        en: 'Large Language Models in Healthcare',
      },
      {
        tr: 'ICD-10-CM Sınıflandırma Algoritmaları',
        en: 'ICD-10-CM Classification Algorithms',
      },
    ],
  },
  {
    id: 'biostatistics',
    title: {
      tr: 'Biyoistatistik & Nicel Modelleme',
      en: 'Biostatistics & Quantitative Modeling',
    },
    summary: {
      tr: 'Klinik kohort ve kesitsel çalışmalarda çıkarımsal analiz, çok değişkenli regresyon ve örneklem gücü planlaması.',
      en: 'Inferential analysis, multivariable regression, and sample-size planning across clinical cohort and cross-sectional studies.',
    },
    items: [
      { tr: 'R', en: 'R' },
      { tr: 'Python', en: 'Python' },
      { tr: 'jamovi', en: 'jamovi' },
      { tr: 'IBM SPSS', en: 'IBM SPSS' },
      {
        tr: 'G*Power (Güç ve Örneklem Analizi)',
        en: 'G*Power (Power & Sample Size Analysis)',
      },
      {
        tr: 'Çok Değişkenli Regresyon ve Sağkalım Analizi',
        en: 'Multivariable Regression & Survival Analysis',
      },
    ],
  },
  {
    id: 'methodology',
    title: {
      tr: 'Araştırma Metodolojisi & Kanıt Sentezi',
      en: 'Research Methodology & Evidence Synthesis',
    },
    summary: {
      tr: 'Ölçek uyarlama, uluslararası raporlama standartları ve geniş ölçekli bibliyometrik ağ haritalama.',
      en: 'Psychometric scale adaptation, international reporting checklists, and large-scale science mapping.',
    },
    items: [
      {
        tr: 'Bibliyometrik Ağ Analizi (bibliometrix & VOSviewer)',
        en: 'Bibliometric Network Analysis (bibliometrix & VOSviewer)',
      },
      { tr: 'Altmetrik Analiz', en: 'Altmetric Analysis' },
      {
        tr: 'Ölçek Geliştirme ve Psikometrik Uyarlama',
        en: 'Scale Development & Psychometric Adaptation',
      },
      {
        tr: 'Karma Yöntem ve Delphi Uzlaşı Yöntemleri',
        en: 'Mixed Methods & Delphi Consensus',
      },
      {
        tr: 'STROBE · TRIPOD+AI · CHERRIES · BIBLIO',
        en: 'STROBE · TRIPOD+AI · CHERRIES · BIBLIO',
      },
    ],
  },
  {
    id: 'ethics-grants',
    title: {
      tr: 'Araştırma Etiği & Bilimsel Proje Tasarımı',
      en: 'Research Ethics & Grant Design',
    },
    summary: {
      tr: 'İyi Klinik Uygulamalar uyumu, etik kurul süreç yönetimi ve ulusal Ar-Ge proje metodolojisi.',
      en: 'Good Clinical Practice governance, ethics review workflows, and structured competitive grant design.',
    },
    items: [
      {
        tr: 'ICH İyi Klinik Uygulamalar (ICH-GCP)',
        en: 'ICH Good Clinical Practice (ICH-GCP)',
      },
      {
        tr: 'Sosyal ve Davranışsal Araştırmalarda GCP',
        en: 'GCP for Social & Behavioral Research',
      },
      { tr: 'Klinik Araştırma Etiği', en: 'Clinical Research Ethics' },
      {
        tr: 'TÜBİTAK ARDEB (1001 · 1002 · 3501) Proje Yazımı',
        en: 'TÜBİTAK ARDEB (1001 · 1002 · 3501) Grant Writing',
      },
      {
        tr: 'Sağlık Bilimlerinde Uygulamalı Proje Tasarımı',
        en: 'Applied Project Design in Health Sciences',
      },
    ],
  },
  {
    id: 'software',
    title: {
      tr: 'Klinik Yazılım & Web Mühendisliği',
      en: 'Clinical Software & Web Engineering',
    },
    summary: {
      tr: 'Gizlilik öncelikli, çift dilli ve mobil uyumlu klinik hesaplama ile bilimsel görselleştirme uygulamaları.',
      en: 'Privacy-first, bilingual, responsive clinical calculators and scientific visualization web applications.',
    },
    items: [
      { tr: 'TypeScript', en: 'TypeScript' },
      { tr: 'React & Next.js', en: 'React & Next.js' },
      { tr: 'Tailwind CSS', en: 'Tailwind CSS' },
      { tr: 'Flutter & Dart', en: 'Flutter & Dart' },
      {
        tr: 'Bilimsel Veri Görselleştirme (Chart.js · ggplot2)',
        en: 'Scientific Data Visualization (Chart.js · ggplot2)',
      },
      { tr: 'Git & GitHub Actions CI/CD', en: 'Git & GitHub Actions CI/CD' },
    ],
  },
];
