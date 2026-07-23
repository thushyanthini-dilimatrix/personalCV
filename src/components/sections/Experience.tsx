








import React from 'react';
import { BriefcaseIcon, ClockIcon } from 'lucide-react';
import { Section, SectionHeading, Reveal } from '../Section';
import { useLanguage } from '../../i18n/LanguageContext';

export function Experience() {
  const { t } = useLanguage();

  return (
    <Section id="experience" className="bg-slate-50">
      <SectionHeading eyebrow="04" title={t.experience.heading} subtitle={t.experience.subtitle} />

      <div className="grid gap-6 sm:grid-cols-2">
        {t.experience.items.map((item, i) =>
        <Reveal key={item.role} delay={i * 0.1}>
            <div className="group h-full rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-brand-300 hover:shadow-md hover:shadow-slate-900/5">
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <BriefcaseIcon className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  <ClockIcon className="h-3.5 w-3.5" />
                  {item.period}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900">{item.role}</h3>
              <p className="mt-0.5 text-sm font-medium text-brand-600">{item.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </div>
          </Reveal>
        )}
      </div>
    </Section>);

}