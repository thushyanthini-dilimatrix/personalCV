




import React from 'react';
import { motion } from 'framer-motion';
import { DownloadIcon, MailIcon, ArrowDownIcon } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { portraitUrl, contactInfo } from '../../data/profile';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative w-full overflow-hidden bg-slate-50 pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden="true" />
      

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-start">
          
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-sm font-medium text-brand-700">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            {t.hero.greeting}
          </span>

          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {t.hero.name}
          </h1>

          <p className="mt-3 text-lg font-semibold text-brand-600 sm:text-xl">{t.hero.title}</p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">{t.hero.intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2">
              
              <DownloadIcon className="h-4 w-4" />
              {t.hero.downloadCv}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-300 hover:text-brand-700">
              
              <MailIcon className="h-4 w-4" />
              {t.hero.contactMe}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm">
          
          <div className="absolute -inset-3 rounded-[2rem] bg-brand-500/10" aria-hidden="true" />
          <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-2xl border border-brand-200 bg-white/60 backdrop-blur" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
            <img
              src={portraitUrl}
              alt={t.hero.name}
              className="aspect-[4/5] w-full object-cover" />
            
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-16 flex w-full max-w-6xl justify-center px-5 sm:px-8">
        <a
          href="#about"
          aria-label="Scroll to about"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition hover:border-brand-400 hover:text-brand-600">
          
          <ArrowDownIcon className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>);

}