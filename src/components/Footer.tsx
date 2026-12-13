import { t } from '../i18n';
import { Lang } from '../types/portfolio';

interface FooterProps {
  lang: Lang;
}

export default function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto max-w-5xl space-y-2 px-5 py-5 text-xs text-[var(--muted)] sm:px-8">
        <p className="max-w-[92ch] leading-relaxed">
          {t(lang, 'footer.disclaimerText')}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{t(lang, 'footer.privacy')}</span>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:info@dijitalpediatri.com"
              className="inline-flex min-h-11 items-center text-[var(--accent)] hover:underline"
            >
              info@dijitalpediatri.com
            </a>
          </div>

          <a
            href="#top"
            className="inline-flex min-h-11 items-center text-[var(--fg)] transition-colors hover:text-[var(--accent)] hover:underline"
          >
            {t(lang, 'footer.top')}
          </a>
        </div>
      </div>
    </footer>
  );
}
