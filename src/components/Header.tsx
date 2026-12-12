import { t } from '../i18n';
import { Lang, Theme } from '../types/portfolio';
import { MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  lang: Lang;
  theme: Theme;
  onLangChange: (next: Lang) => void;
  onToggleTheme: () => void;
}

export default function Header({
  lang,
  theme,
  onLangChange,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-2.5 sm:px-8">
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-serif text-lg font-medium tracking-[-0.015em] text-[var(--fg)] transition-colors hover:text-[var(--accent)]"
        >
          {t(lang, 'brand.name')}
        </a>

        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          <nav
            aria-label={t(lang, 'nav.label')}
            className="flex flex-wrap items-center gap-0.5 sm:gap-1"
          >
            <a
              href="#software"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {t(lang, 'nav.software')}
            </a>
            <a
              href="#publications"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {t(lang, 'nav.publications')}
            </a>
            <a
              href="#competencies"
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--fg)]"
            >
              {t(lang, 'nav.competencies')}
            </a>
          </nav>

          <div
            className="flex items-center sm:border-l sm:border-[var(--line)] sm:pl-2"
            role="group"
            aria-label={t(lang, 'lang.label')}
          >
            <button
              type="button"
              onClick={() => onLangChange('tr')}
              aria-pressed={lang === 'tr'}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md px-2 text-xs font-semibold tracking-wide text-[var(--muted)] transition-colors hover:text-[var(--fg)] aria-pressed:text-[var(--accent)] aria-pressed:underline"
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => onLangChange('en')}
              aria-pressed={lang === 'en'}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md px-2 text-xs font-semibold tracking-wide text-[var(--muted)] transition-colors hover:text-[var(--fg)] aria-pressed:text-[var(--accent)] aria-pressed:underline"
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light'
                ? t(lang, 'theme.toDark')
                : t(lang, 'theme.toLight')
            }
            title={
              theme === 'light'
                ? t(lang, 'theme.toDark')
                : t(lang, 'theme.toLight')
            }
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
