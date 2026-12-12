import { t } from '../i18n';
import { Lang } from '../types/portfolio';

interface FooterProps {
  lang: Lang;
}

export default function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl space-y-6 px-5 py-10 sm:px-8">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-[var(--fg)]">
            {t(lang, 'footer.disclaimerTitle')}
          </p>
          <p className="max-w-[75ch] text-sm leading-relaxed text-[var(--muted)]">
            {t(lang, 'footer.disclaimerText')}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5 text-sm text-[var(--muted)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>{t(lang, 'footer.privacy')}</span>
            <a
              href="mailto:info@dijitalpediatri.com"
              className="inline-flex min-h-11 items-center text-[var(--accent)] hover:underline"
            >
              {t(lang, 'footer.contact')}: info@dijitalpediatri.com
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
