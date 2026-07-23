





import React from 'react';
import { GraduationCapIcon, CalendarIcon } from 'lucide-react';
import { Section, SectionHeading, Reveal } from '../Section';
import { useLanguage } from '../../i18n/LanguageContext';

export function Education() {
  const { t } = useLanguage();

  return (
    <Section id="education" className="bg-slate-50">
      <SectionHeading eyebrow="02" title={t.education.heading} subtitle={t.education.subtitle} />

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-slate-200 sm:left-5" aria-hidden="true" />

        <div className="space-y-6">
          {t.education.items.map((item, i) =>
          <Reveal key={item.degree} delay={i * 0.08}>
              <div className="relative pl-12 sm:pl-16">
                <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-200 bg-white text-brand-600 sm:h-10 sm:w-10">
                  <GraduationCapIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <h3 className="font-display text-base font-semibold text-slate-900 sm:text-lg">{item.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-600">{item.institution}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarIcon className="h-3.5 w-3.5" />
                      {item.meta}
                    </span>
                    {item.note && <span className="rounded-full bg-slate-100 px-2.5 py-0.5">{item.note}</span>}
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </Section>);

}