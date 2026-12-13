import { SOFTWARE_TOOLS } from '../data/tools';
import { t } from '../i18n';
import { Lang } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface SoftwareSectionProps {
  lang: Lang;
}

export default function SoftwareSection({ lang }: SoftwareSectionProps) {
  return (
    <section
      id="software"
      aria-labelledby="software-heading"
      className="mx-auto max-w-5xl border-t border-[var(--line)] px-5 py-14 sm:px-8 sm:py-20"
    >
      <h2
        id="software-heading"
        className="mb-8 text-2xl font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-3xl"
      >
        {t(lang, 'software.heading')}
      </h2>

      <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
        {SOFTWARE_TOOLS.map((tool) => (
          <article
            key={tool.id}
            className="grid grid-cols-1 gap-4 py-7 md:grid-cols-[17rem_1fr] md:gap-10"
          >
            <div className="space-y-1.5">
              <h3 className="text-xl leading-snug font-medium text-[var(--fg)]">
                {tool.name}
              </h3>
              <p className="text-sm text-[var(--muted)]">
                {tool.category[lang]}
              </p>
            </div>

            <div className="space-y-4">
              <p className="max-w-[66ch] text-base leading-relaxed text-[var(--fg)]/90">
                {tool.description[lang]}
              </p>

              <p className="text-sm text-[var(--muted)]">
                <span className="font-medium text-[var(--fg)]">
                  {t(lang, 'software.basisLabel')}
                </span>{' '}
                {tool.guidelineNote[lang]}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {tool.links.map((link) => {
                  const baseClasses =
                    'inline-flex min-h-11 items-center gap-1.5 rounded-md px-3.5 py-2 text-sm transition-colors';
                  const variantClasses =
                    link.kind === 'primary'
                      ? 'border border-[var(--accent)] bg-[var(--accent-soft)] font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--surface)]'
                      : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)]';

                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${baseClasses} ${variantClasses} ${link.monospace ? 'font-mono text-xs tabular-nums' : ''}`}
                    >
                      <span>{link.label[lang]}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
