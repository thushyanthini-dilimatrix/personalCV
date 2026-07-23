














import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { contactInfo } from '../data/profile';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const socials = [
  { icon: GithubIcon, href: contactInfo.github, label: 'GitHub' },
  { icon: LinkedinIcon, href: contactInfo.linkedin, label: 'LinkedIn' },
  { icon: MailIcon, href: `mailto:${contactInfo.email}`, label: 'Email' }];


  return (
    <footer className="w-full border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-5 py-12 sm:px-8">
        <a href="#home" className="font-display text-xl font-bold text-white">
          Y<span className="text-brand-400">.</span>Thushyanthini
        </a>
        <p className="max-w-md text-center text-sm text-slate-400">{t.footer.tagline}</p>

        <div className="flex items-center gap-3">
          {socials.map((s) => {
            const Icon = s.icon;
            const external = s.href.startsWith('http');
            return (
              <a
                key={s.label}
                href={s.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition hover:border-brand-400 hover:bg-brand-500 hover:text-white">
                
                <Icon className="h-4.5 w-4.5" />
              </a>);

          })}
        </div>

        <div className="mt-2 w-full border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          © {year} Yogarasa Thushyanthini. {t.footer.rights}
        </div>
      </div>
    </footer>);

}