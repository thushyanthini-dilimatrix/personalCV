







import React from 'react';
import { CodeIcon, AwardIcon, LanguagesIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { Section, SectionHeading, Reveal } from '../Section';
import { useLanguage } from '../../i18n/LanguageContext';
import { technicalSkills } from '../../data/profile';

const categoryStyles: Record<string, string> = {
  frontend: 'border-brand-200 bg-brand-50 text-brand-700',
  backend: 'border-amber-200 bg-amber-50 text-amber-700',
  data: 'border-violet-200 bg-violet-50 text-violet-700',
  tools: 'border-slate-200 bg-slate-100 text-slate-700'
};

export function Skills() {
  const { t } = useLanguage();

  return (
    <Section id="skills" className="bg-white">
      <SectionHeading eyebrow="03" title={t.skills.heading} subtitle={t.skills.subtitle} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/60 p-7 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <CodeIcon className="h-5 w-5 text-brand-500" />
              <h3 className="font-display text-base font-semibold text-slate-900">{t.skills.techHeading}</h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {technicalSkills.map((skill, i) =>
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`rounded-full border px-4 py-2 text-sm font-medium ${categoryStyles[skill.category]}`}>
                
                  {skill.name}
                </motion.span>
              )}
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-2">
                <LanguagesIcon className="h-5 w-5 text-brand-500" />
                <h3 className="font-display text-base font-semibold text-slate-900">{t.skills.langHeading}</h3>
              </div>
              <ul className="space-y-2.5">
                {t.skills.languages.map((l) =>
                <li key={l.name} className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">{l.name}</span>
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600">
                      {l.level}
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-2">
                <AwardIcon className="h-5 w-5 text-brand-500" />
                <h3 className="font-display text-base font-semibold text-slate-900">{t.skills.certHeading}</h3>
              </div>
              <ul className="space-y-2.5">
                {t.skills.certificates.map((c) =>
                <li key={c} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                    {c}
                  </li>
                )}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>);

}