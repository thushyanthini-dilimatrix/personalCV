










import React from 'react';
import { TrophyIcon, MedalIcon, FlagIcon } from 'lucide-react';
import { Section, SectionHeading, Reveal } from '../Section';
import { useLanguage } from '../../i18n/LanguageContext';

export function Achievements() {
  const { t } = useLanguage();

  const groups = [
  {
    icon: TrophyIcon,
    heading: t.achievements.achievementsHeading,
    list: t.achievements.achievementsList
  },
  {
    icon: FlagIcon,
    heading: t.achievements.competitionsHeading,
    list: t.achievements.competitionsList
  },
  {
    icon: MedalIcon,
    heading: t.achievements.awardsHeading,
    list: t.achievements.awardsList
  }];


  return (
    <Section id="achievements" className="bg-white">
      <SectionHeading eyebrow="05" title={t.achievements.heading} subtitle={t.achievements.subtitle} />

      <div className="grid gap-6 md:grid-cols-3">
        {groups.map((group, i) => {
          const Icon = group.icon;
          return (
            <Reveal key={group.heading} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-7">
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-base font-semibold text-slate-900">{group.heading}</h3>
                <ul className="mt-4 space-y-3">
                  {group.list.map((item) =>
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      <span>{item}</span>
                    </li>
                  )}
                </ul>
              </div>
            </Reveal>);

        })}
      </div>
    </Section>);

}