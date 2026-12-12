import { Lang } from './types/portfolio';

const tr = {
  'meta.title': 'Uzm. Dr. Derşan Onur · Çocuk Sağlığı ve Hastalıkları Uzmanı',
  'meta.description':
    'Uzm. Dr. Derşan Onur — Çocuk Sağlığı ve Hastalıkları Uzmanı, SBÜ İzmir Tepecik Eğitim ve Araştırma Hastanesi. Pediatri, tıp bilişimi, pediatrik palyatif bakım ve akademik yayınlar.',
  'skip.content': 'Ana içeriğe atla',
  'brand.name': 'Uzm. Dr. Derşan Onur',
  'nav.label': 'Ana gezinme',
  'nav.software': 'Açık Araçlar',
  'nav.publications': 'Yayınlar',
  'nav.vitae': 'Özgeçmiş',
  'lang.label': 'Dil seçimi',
  'theme.toDark': 'Koyu temaya geç',
  'theme.toLight': 'Açık temaya geç',
  'hero.name': 'Uzm. Dr. Derşan Onur',
  'hero.role': 'Çocuk Sağlığı ve Hastalıkları Uzmanı',
  'hero.institution':
    'Sağlık Bilimleri Üniversitesi İzmir Tepecik Eğitim ve Araştırma Hastanesi',
  'hero.location': 'İzmir, Türkiye',
  'hero.bio':
    'Çocuk sağlığı ve hastalıkları klinik pratiğini tıp bilişimi, pediatrik palyatif bakım, çocuk acil ve açıklanabilir yapay zekâ araştırmalarıyla birleştiriyorum. Klinik karar süreçleri için yayımlanmış kılavuzlara izlenebilir açık web araçları geliştiriyorum.',
  'hero.interestsHeading': 'Araştırma alanları',
  'hero.linksHeading': 'Akademik profiller ve iletişim',
  'hero.avatarAlt': 'Uzm. Dr. Derşan Onur portre fotoğrafı',
  'software.heading': 'Klinik Bilişim ve Açık Araçlar',
  'software.basisLabel': 'Dayanak:',
  'publications.heading': 'Hakemli Yayınlar',
  'publications.filterLabel': 'Yayın kapsam filtresi',
  'publications.filter.all': 'Tümü',
  'publications.filter.international': 'Uluslararası',
  'publications.filter.national': 'Ulusal',
  'publications.orcidNote':
    'Tüm kayıtlar ORCID (0000-0002-8152-3043) ve CrossRef künyelerine dayanır.',
  'publications.doiLabel': 'DOI',
  'vitae.heading': 'Özgeçmiş ve Akademik Görevler',
  'vitae.appointments': 'Klinik Görevler',
  'vitae.education': 'Eğitim',
  'vitae.peerReview': 'Dergi Hakemliği',
  'vitae.peerReviewNote': 'ORCID üzerinden doğrulanmış hakemlik kayıtları',
  'vitae.competencies': 'Araştırma ve Teknik Yetkinlikler',
  'footer.disclaimerTitle': 'Tıbbi Sorumluluk Reddi',
  'footer.disclaimerText':
    'Bu sitede yer alan akademik bilgiler ve bağlantısı sunulan yazılım/hesaplama araçları yalnızca sağlık profesyonelleri ile bilimsel ve eğitsel referans amaçlıdır; hasta muayenesi, tıbbi tanı veya tedavi kararının yerine geçmez. Bu site üzerinden hasta kabulü, randevu veya çevrimiçi tıbbi danışmanlık hizmeti sunulmamaktadır.',
  'footer.privacy':
    'Çerez, Google Analytics veya üçüncü taraf izleyici kullanılmaz.',
  'footer.contact': 'İletişim',
  'footer.top': 'Yukarı çık',
};

export type TranslationKey = keyof typeof tr;

const en: Record<TranslationKey, string> = {
  'meta.title': 'Derşan Onur, M.D. · Pediatrician',
  'meta.description':
    'Derşan Onur, M.D. — Pediatrician (Specialist in Pediatrics), University of Health Sciences, İzmir Tepecik Training and Research Hospital. Medical informatics, pediatric palliative care, and peer-reviewed publications.',
  'skip.content': 'Skip to main content',
  'brand.name': 'Derşan Onur, M.D.',
  'nav.label': 'Primary navigation',
  'nav.software': 'Open Tools',
  'nav.publications': 'Publications',
  'nav.vitae': 'Vitae',
  'lang.label': 'Language switcher',
  'theme.toDark': 'Switch to dark theme',
  'theme.toLight': 'Switch to light theme',
  'hero.name': 'Derşan Onur, M.D.',
  'hero.role': 'Pediatrician (Specialist in Pediatrics)',
  'hero.institution':
    'University of Health Sciences, İzmir Tepecik Training and Research Hospital',
  'hero.location': 'İzmir, Türkiye',
  'hero.bio':
    'Pediatrician combining clinical child healthcare with research in medical informatics, pediatric palliative care, pediatric emergency medicine, and explainable AI. I build open web tools traceable to published clinical guidelines.',
  'hero.interestsHeading': 'Research areas',
  'hero.linksHeading': 'Academic profiles and contact',
  'hero.avatarAlt': 'Portrait of Derşan Onur, M.D.',
  'software.heading': 'Clinical Informatics & Open Tools',
  'software.basisLabel': 'Basis:',
  'publications.heading': 'Peer-Reviewed Publications',
  'publications.filterLabel': 'Publication scope filter',
  'publications.filter.all': 'All',
  'publications.filter.international': 'International',
  'publications.filter.national': 'National',
  'publications.orcidNote':
    'Records verified against ORCID (0000-0002-8152-3043) and CrossRef metadata.',
  'publications.doiLabel': 'DOI',
  'vitae.heading': 'Vitae & Academic Service',
  'vitae.appointments': 'Clinical Appointments',
  'vitae.education': 'Education',
  'vitae.peerReview': 'Journal Peer Review',
  'vitae.peerReviewNote': 'Peer-review service verified via ORCID',
  'vitae.competencies': 'Research & Technical Competencies',
  'footer.disclaimerTitle': 'Medical Disclaimer',
  'footer.disclaimerText':
    'The academic information and linked software or reference calculators on this site are intended strictly for healthcare professionals and educational or research reference; they do not replace clinical examination, diagnosis, or medical treatment. No patient consultation or appointment services are offered through this website.',
  'footer.privacy': 'Zero cookies, analytics, or third-party trackers.',
  'footer.contact': 'Contact',
  'footer.top': 'Back to top',
};

const dictionaries: Record<Lang, Record<TranslationKey, string>> = { tr, en };

const LANG_STORAGE_KEY = 'do-lang';

export function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'tr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Storage access can be blocked in strict browser contexts.
  }

  return navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

export function persistLang(lang: Lang): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Non-essential persistence.
  }
}

export function t(
  lang: Lang,
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  const raw = dictionaries[lang][key];
  if (!vars) {
    return raw;
  }
  return raw.replace(/\{(\w+)\}/g, (_, token: string) =>
    String(vars[token] ?? `{${token}}`),
  );
}
