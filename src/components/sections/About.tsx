




import React from 'react';
import { TargetIcon, SparklesIcon, CheckCircle2Icon } from 'lucide-react';
import { Section, SectionHeading, Reveal } from '../Section';
import { useLanguage } from '../../i18n/LanguageContext';

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about" className="bg-white">
      <SectionHeading eyebrow="01" title={t.about.heading} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/60 p-7 sm:p-8">
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">{t.about.body}</p>

            <div className="mt-7 flex items-start gap-4 rounded-xl border border-brand-100 bg-brand-50/60 p-5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
                <TargetIcon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900">{t.about.goalHeading}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.about.goal}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <SparklesIcon className="h-5 w-5 text-brand-500" />
              <h3 className="font-display text-base font-semibold text-slate-900">{t.about.strengthsHeading}</h3>
            </div>
            <ul className="space-y-3">
              {t.about.strengths.map((s) =>
              <li key={s} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                  <span>{s}</span>
                </li>
              )}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>);

}