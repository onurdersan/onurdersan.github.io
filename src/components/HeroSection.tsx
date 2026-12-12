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
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1fr_11.5rem] md:gap-12">
        <div className="space-y-6">
          <div className="space-y-2.5">
            <h1 className="text-4xl leading-[1.08] font-medium tracking-[-0.025em] text-[var(--fg)] sm:text-5xl">
              {t(lang, 'hero.name')}
            </h1>
            <p className="text-lg font-medium text-[var(--accent)] sm:text-xl">
              {t(lang, 'hero.role')}
            </p>
            <p className="text-sm text-[var(--muted)] sm:text-base">
              {t(lang, 'hero.institution')} · {t(lang, 'hero.location')}
            </p>
          </div>

          <p className="max-w-[66ch] text-base leading-relaxed text-[var(--fg)]/90 sm:text-[1.0625rem]">
            {t(lang, 'hero.bio')}
          </p>

          <ul
            aria-label={t(lang, 'hero.interestsHeading')}
            className="flex flex-wrap gap-2"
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
        </div>

        <figure className="order-first w-32 shrink-0 md:order-none md:w-full">
          <img
            src="/avatar.jpg"
            alt={t(lang, 'hero.avatarAlt')}
            width={184}
            height={184}
            loading="eager"
            decoding="async"
            className="aspect-square w-full rounded-xl border border-[var(--line)] object-cover shadow-[var(--shadow-soft)]"
          />
        </figure>
      </div>

      <div className="mt-9 border-t border-[var(--line)] pt-6">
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
