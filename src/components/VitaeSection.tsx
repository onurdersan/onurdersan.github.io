import {
  APPOINTMENTS,
  EDUCATIONS,
  PEER_REVIEW_JOURNALS,
  SKILL_GROUPS,
} from '../data/vitae';
import { t } from '../i18n';
import { Lang } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface VitaeSectionProps {
  lang: Lang;
}

export default function VitaeSection({ lang }: VitaeSectionProps) {
  return (
    <section
      id="vitae"
      aria-labelledby="vitae-heading"
      className="mx-auto max-w-5xl border-t border-[var(--line)] px-5 py-14 sm:px-8 sm:py-20"
    >
      <h2
        id="vitae-heading"
        className="mb-10 text-2xl font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-3xl"
      >
        {t(lang, 'vitae.heading')}
      </h2>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-10">
          <div>
            <h3 className="mb-5 border-b border-[var(--line)] pb-2.5 text-xl font-medium text-[var(--fg)]">
              {t(lang, 'vitae.appointments')}
            </h3>
            <ol className="space-y-5">
              {APPOINTMENTS.map((entry) => (
                <li
                  key={entry.id}
                  className="grid grid-cols-1 gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
                >
                  <span className="font-mono text-xs text-[var(--muted)] tabular-nums sm:pt-1">
                    {entry.period[lang]}
                  </span>
                  <div className="space-y-1">
                    <p className="text-base font-medium text-[var(--fg)]">
                      {entry.role[lang]}
                    </p>
                    {entry.href ? (
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)] hover:underline"
                      >
                        <span>{entry.institution[lang]}</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    ) : (
                      <p className="text-sm text-[var(--muted)]">
                        {entry.institution[lang]}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mb-5 border-b border-[var(--line)] pb-2.5 text-xl font-medium text-[var(--fg)]">
              {t(lang, 'vitae.education')}
            </h3>
            <ol className="space-y-5">
              {EDUCATIONS.map((entry) => (
                <li
                  key={entry.id}
                  className="grid grid-cols-1 gap-1 sm:grid-cols-[8.5rem_1fr] sm:gap-4"
                >
                  <span className="font-mono text-xs text-[var(--muted)] tabular-nums sm:pt-1">
                    {entry.period[lang]}
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-base font-medium text-[var(--fg)]">
                      {entry.role[lang]}
                    </p>
                    <p className="text-sm text-[var(--muted)]">
                      {entry.institution[lang]}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="space-y-10">
          <div>
            <div className="mb-5 border-b border-[var(--line)] pb-2.5">
              <h3 className="text-xl font-medium text-[var(--fg)]">
                {t(lang, 'vitae.peerReview')}
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {t(lang, 'vitae.peerReviewNote')}
              </p>
            </div>
            <ul className="divide-y divide-[var(--line)]">
              {PEER_REVIEW_JOURNALS.map((journal) => (
                <li
                  key={journal.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0"
                >
                  <span className="font-serif text-base italic text-[var(--fg)]">
                    {journal.name}
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                    ISSN {journal.issn}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 border-b border-[var(--line)] pb-2.5 text-xl font-medium text-[var(--fg)]">
              {t(lang, 'vitae.competencies')}
            </h3>
            <div className="space-y-4">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="space-y-1.5">
                  <h4 className="text-sm font-semibold text-[var(--fg)]">
                    {group.title[lang]}
                  </h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item.en}
                        className="rounded border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--muted)]"
                      >
                        {item[lang]}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
