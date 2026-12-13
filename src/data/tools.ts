import { SoftwareTool } from '../types/portfolio';

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  {
    id: 'dijital-pediatri',
    name: 'Dijital Pediatri',
    category: {
      tr: 'Klinik Karar & Referans Girişimi',
      en: 'Clinical Reference Initiative',
    },
    description: {
      tr: 'Sağlık 4.0 çatısı altında dijital tıbbı pediatriyle buluşturan; WHO, CDC, Neyzi ve Fenton gibi yayımlanmış kılavuzlara izlenebilir klinik hesaplama ve başvuru araçları geliştiren girişim.',
      en: 'An initiative bringing digital medicine to pediatrics under the Health 4.0 framework, building bedside calculators and clinical reference tools traceable to published guidelines.',
    },
    guidelineNote: {
      tr: 'Yayımlanmış pediatrik kılavuzlar (WHO, CDC, Neyzi, Fenton, AAP, TND)',
      en: 'Published pediatric guidelines (WHO, CDC, Neyzi, Fenton, AAP, TND)',
    },
    links: [
      {
        label: { tr: 'dijitalpediatri.com', en: 'dijitalpediatri.com' },
        href: 'https://dijitalpediatri.com',
        kind: 'primary',
      },
      {
        label: { tr: 'Girişim sayfası', en: 'Initiative overview' },
        href: 'https://dijitalpediatri.com/info',
        kind: 'secondary',
      },
    ],
  },
  {
    id: 'pediatric-ccc-v3',
    name: 'Pediatric CCC v3 — Classification Web App',
    category: {
      tr: 'Açık Araştırma Yazılımı',
      en: 'Open Research Software',
    },
    description: {
      tr: 'ICD-10-CM tanı ve işlem kodlarını Pediatrik Kompleks Kronik Durumlar (CCC) v3 organ-sistem kategorilerine ayıran, hasta verisi saklamayan çift dilli tekil ve toplu sınıflandırma uygulaması.',
      en: 'Privacy-first bilingual web application classifying ICD-10-CM diagnosis and procedure codes into Pediatric Complex Chronic Condition (CCC) v3 body-system categories, supporting single-code and batch CSV/Excel workflows.',
    },
    guidelineNote: {
      tr: 'Feinstein JA ve ark., JAMA Netw Open. 2024;7(7):e2420579',
      en: 'Feinstein JA et al., JAMA Netw Open. 2024;7(7):e2420579',
    },
    links: [
      {
        label: { tr: 'Uygulamayı aç', en: 'Open web app' },
        href: 'https://onurdersan.github.io/pediatric-ccc/',
        kind: 'primary',
      },
      {
        label: { tr: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/onurdersan/pediatric-ccc',
        kind: 'secondary',
      },
      {
        label: {
          tr: 'DOI: 10.5281/zenodo.18912002',
          en: 'DOI: 10.5281/zenodo.18912002',
        },
        href: 'https://doi.org/10.5281/zenodo.18912002',
        kind: 'doi',
        monospace: true,
      },
    ],
  },
  {
    id: 'micronutrients-drv',
    name: 'Micronutrient Dietary Reference Values',
    category: {
      tr: 'Etkileşimli Referans Aracı',
      en: 'Interactive Reference Tool',
    },
    description: {
      tr: 'Çocukluk çağında mikrobesin diyet referans değerlerinin uluslararası kılavuzlar arasında karşılaştırmalı analizini ve yaş gruplarına göre etkileşimli görselleştirmesini sunan açık referans aracı.',
      en: 'Interactive visualization and comparative reference tool for pediatric micronutrient dietary reference values across international clinical nutrition guidelines.',
    },
    guidelineNote: {
      tr: 'Uluslararası pediatrik mikrobesin diyet referans değerleri karşılaştırması',
      en: 'Comparative international pediatric micronutrient dietary reference values',
    },
    links: [
      {
        label: { tr: 'Aracı aç', en: 'Open tool' },
        href: 'https://onurdersan.github.io/micronutrients/',
        kind: 'primary',
      },
      {
        label: { tr: 'GitHub', en: 'GitHub' },
        href: 'https://github.com/onurdersan/micronutrients',
        kind: 'secondary',
      },
      {
        label: {
          tr: 'DOI: 10.5281/zenodo.17005563',
          en: 'DOI: 10.5281/zenodo.17005563',
        },
        href: 'https://doi.org/10.5281/zenodo.17005563',
        kind: 'doi',
        monospace: true,
      },
    ],
  },
];
