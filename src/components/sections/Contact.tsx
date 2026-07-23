












import React from 'react';
import { MailIcon, PhoneIcon, GithubIcon, LinkedinIcon, ArrowUpRightIcon } from 'lucide-react';
import { Section, SectionHeading, Reveal } from '../Section';
import { useLanguage } from '../../i18n/LanguageContext';
import { contactInfo } from '../../data/profile';

export function Contact() {
  const { t } = useLanguage();

  const cards = [
  {
    icon: MailIcon,
    label: t.contact.emailLabel,
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`
  },
  {
    icon: PhoneIcon,
    label: t.contact.phoneLabel,
    value: contactInfo.phone,
    href: `tel:${contactInfo.phone}`
  },
  {
    icon: GithubIcon,
    label: t.contact.githubLabel,
    value: 'thushyanthini-dilimatrix',
    href: contactInfo.github
  },
  {
    icon: LinkedinIcon,
    label: t.contact.linkedinLabel,
    value: 'thushyanthini-yogarasa',
    href: contactInfo.linkedin
  }];


  return (
    <Section id="contact" className="bg-slate-50">
      <SectionHeading eyebrow="06" title={t.contact.heading} subtitle={t.contact.subtitle} />

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card, i) => {
          const Icon = card.icon;
          const external = card.href.startsWith('http');
          return (
            <Reveal key={card.label} delay={i * 0.08}>
              <a
                href={card.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-300 hover:shadow-md hover:shadow-slate-900/5">
                
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{card.label}</p>
                  <p className="truncate text-sm font-medium text-slate-800">{card.value}</p>
                </div>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-brand-500" />
              </a>
            </Reveal>);

        })}
      </div>

      <Reveal delay={0.2}>
        <div className="mt-8 flex justify-center">
          <a
            href={`mailto:${contactInfo.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700">
            
            <MailIcon className="h-4 w-4" />
            {t.contact.cta}
          </a>
        </div>
      </Reveal>
    </Section>);

}