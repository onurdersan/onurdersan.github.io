import { Fragment, useMemo, useState } from 'react';
import { PUBLICATIONS } from '../data/publications';
import { t } from '../i18n';
import { Lang, Publication, PublicationScope } from '../types/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface PublicationsSectionProps {
  lang: Lang;
}

const OWNER_NAME_SET = new Set(['Derşan Onur', 'Dersan Onur']);

function groupByYear(items: Publication[]): Array<[number, Publication[]]> {
  const grouped = new Map<number, Publication[]>();
  for (const pub of items) {
    const bucket = grouped.get(pub.year) ?? [];
    bucket.push(pub);
    grouped.set(pub.year, bucket);
  }
  return Array.from(grouped.entries()).sort((a, b) => b[0] - a[0]);
}

export default function PublicationsSection({
  lang,
}: PublicationsSectionProps) {
  const [scope, setScope] = useState<PublicationScope>('all');

  const counts = useMemo(() => {
    const international = PUBLICATIONS.filter(
      (p) => p.scope === 'international',
    ).length;
    const national = PUBLICATIONS.filter((p) => p.scope === 'national').length;
    return {
      all: PUBLICATIONS.length,
      international,
      national,
    };
  }, []);

  const filteredByYear = useMemo(() => {
    const items =
      scope === 'all'
        ? PUBLICATIONS
        : PUBLICATIONS.filter((pub) => pub.scope === scope);
    return groupByYear(items);
  }, [scope]);

  const filterOptions: Array<{
    value: PublicationScope;
    label: string;
    count: number;
  }> = [
    {
      value: 'all',
      label: t(lang, 'publications.filter.all'),
      count: counts.all,
    },
    {
      value: 'international',
      label: t(lang, 'publications.filter.international'),
      count: counts.international,
    },
    {
      value: 'national',
      label: t(lang, 'publications.filter.national'),
      count: counts.national,
    },
  ];

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="mx-auto max-w-5xl border-t border-[var(--line)] px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h2
            id="publications-heading"
            className="text-2xl font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-3xl"
          >
            {t(lang, 'publications.heading')}
          </h2>
          <p className="text-sm text-[var(--muted)]">
            {t(lang, 'publications.orcidNote')}
          </p>
        </div>

        <div
          role="group"
          aria-label={t(lang, 'publications.filterLabel')}
          className="flex flex-wrap gap-2"
        >
          {filterOptions.map((option) => {
            const active = scope === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setScope(option.value)}
                aria-pressed={active}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 text-sm transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--fg)]'
                }`}
              >
                <span>{option.label}</span>
                <span className="font-mono text-xs tabular-nums">
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-10">
        {filteredByYear.map(([year, items]) => (
          <div
            key={year}
            className="grid grid-cols-1 gap-4 border-t border-[var(--line)] pt-6 md:grid-cols-[6rem_1fr] md:gap-8"
          >
            <h3 className="font-mono text-base font-medium text-[var(--muted)] tabular-nums md:pt-1">
              {year}
            </h3>

            <ol className="divide-y divide-[var(--line)]">
              {items.map((pub) => (
                <li key={pub.id} className="py-5 first:pt-0 last:pb-0">
                  <article className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block max-w-[70ch] py-1 font-serif text-lg leading-snug font-medium text-[var(--fg)] transition-colors hover:text-[var(--accent)] hover:underline"
                      >
                        {pub.title}
                      </a>
                      <span className="shrink-0 rounded border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs text-[var(--muted)]">
                        {pub.indexLabel[lang]}
                      </span>
                    </div>

                    <p className="max-w-[72ch] text-sm leading-relaxed text-[var(--muted)]">
                      {pub.authors.map((author, index) => (
                        <Fragment key={`${pub.id}-${author}`}>
                          {index > 0 ? ', ' : ''}
                          {OWNER_NAME_SET.has(author) ? (
                            <strong className="font-semibold text-[var(--fg)]">
                              {author}
                            </strong>
                          ) : (
                            author
                          )}
                        </Fragment>
                      ))}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                      <span className="font-serif italic text-[var(--fg)]">
                        {pub.journal}
                        {pub.citationDetails ? (
                          <span className="ml-1.5 font-sans not-italic text-[var(--muted)] tabular-nums">
                            {pub.citationDetails}
                          </span>
                        ) : null}
                      </span>

                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 font-mono text-xs text-[var(--accent)] tabular-nums hover:underline"
                      >
                        <span>
                          {t(lang, 'publications.doiLabel')}: {pub.doi}
                        </span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
