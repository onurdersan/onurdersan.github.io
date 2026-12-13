import { SKILL_GROUPS } from '../data/vitae';
import { t } from '../i18n';
import { Lang } from '../types/portfolio';

interface VitaeSectionProps {
  lang: Lang;
}

export default function VitaeSection({ lang }: VitaeSectionProps) {
  return (
    <section
      id="competencies"
      aria-labelledby="competencies-heading"
      className="mx-auto max-w-5xl border-t border-[var(--line)] px-5 py-14 sm:px-8 sm:py-20"
    >
      <h2
        id="competencies-heading"
        className="mb-8 text-2xl font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-3xl"
      >
        {t(lang, 'vitae.competencies')}
      </h2>

      <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[var(--line)] pt-7 md:grid-cols-2">
        {SKILL_GROUPS.map((group) => (
          <article key={group.id} className="space-y-3">
            <div className="space-y-1">
              <h3 className="font-sans text-base font-semibold text-[var(--fg)]">
                {group.title[lang]}
              </h3>
              <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--muted)]">
                {group.summary[lang]}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item.en}
                  className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--fg)]/90"
                >
                  {item[lang]}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
