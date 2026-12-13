import { useCallback, useEffect, useState } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PublicationsSection from './components/PublicationsSection';
import SoftwareSection from './components/SoftwareSection';
import VitaeSection from './components/VitaeSection';
import { getInitialLang, persistLang, t } from './i18n';
import { Lang, Theme } from './types/portfolio';

const THEME_STORAGE_KEY = 'do-theme';

function getInitialTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Storage access can be blocked in strict browser contexts.
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t(lang, 'meta.title');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t(lang, 'meta.description'));
    persistLang(lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const themeColor = theme === 'dark' ? '#0b151b' : '#f6f8f7';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', themeColor);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Non-essential persistence.
    }
  }, [theme]);

  const handleLangChange = useCallback((next: Lang) => {
    setLang(next);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--fg)] focus:shadow"
      >
        {t(lang, 'skip.content')}
      </a>

      <Header
        lang={lang}
        theme={theme}
        onLangChange={handleLangChange}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content">
        <HeroSection lang={lang} />
        <SoftwareSection lang={lang} />
        <PublicationsSection lang={lang} />
        <VitaeSection lang={lang} />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
