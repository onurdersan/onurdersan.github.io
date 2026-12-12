import { PROFILE_LINKS, RESEARCH_INTERESTS } from '../data/profile';
import { t } from '../i18n';
import { Lang } from '../types/portfolio';
import { ArrowUpRightIcon, ProfileIcon } from './Icons';

interface HeroSectionProps {
  lang: Lang;
}

export default function HeroSection({ lang }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="editorial-reveal mx-auto max-w-5xl px-5 pt-10 pb-14 sm:px-8 sm:pt-16 sm:pb-20"
    >
      <div className="flex items-center gap-5 sm:gap-7 md:gap-9">
        <figure className="w-20 shrink-0 sm:w-28 md:w-32">
          <img
            src="/avatar.jpg"
            alt={t(lang, 'hero.avatarAlt')}
            width={128}
            height={128}
            loading="eager"
            decoding="async"
            className="aspect-square w-full rounded-xl border border-[var(--line)] object-cover shadow-[var(--shadow-soft)]"
          />
        </figure>

        <div className="min-w-0 flex-1 space-y-1.5 sm:space-y-2">
          <h1 className="text-3xl leading-[1.08] font-medium tracking-[-0.025em] text-[var(--fg)] sm:text-4xl md:text-5xl">
            {t(lang, 'hero.name')}
          </h1>
          <p className="text-base font-medium text-[var(--accent)] sm:text-lg md:text-xl">
            {t(lang, 'hero.role')}
          </p>
          <p className="text-xs leading-snug text-[var(--muted)] sm:text-sm md:text-base">
            {t(lang, 'hero.institution')} · {t(lang, 'hero.location')}
          </p>
        </div>
      </div>

      <ul
        aria-label={t(lang, 'hero.interestsHeading')}
        className="mt-7 flex flex-wrap gap-2 sm:mt-8"
      >
        {RESEARCH_INTERESTS.map((interest) => (
          <li
            key={interest.en}
            className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-sm text-[var(--fg)]"
          >
            {interest[lang]}
          </li>
        ))}
      </ul>

      <div className="mt-8 border-t border-[var(--line)] pt-6">
        <ul
          aria-label={t(lang, 'hero.linksHeading')}
          className="flex flex-wrap gap-2.5"
        >
          {PROFILE_LINKS.map((item) => {
            const isMonospace = item.id === 'orcid' || item.id === 'scopus';
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-sm text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ProfileIcon id={item.id} className="h-4 w-4 shrink-0" />
                  <span className="font-medium">{item.label[lang]}</span>
                  <span
                    className={`text-xs text-[var(--muted)] ${isMonospace ? 'font-mono tabular-nums' : ''}`}
                  >
                    {item.value}
                  </span>
                  {item.external && (
                    <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 opacity-65" />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
