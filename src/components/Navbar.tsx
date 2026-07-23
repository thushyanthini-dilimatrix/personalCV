



import React, { useEffect, useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
  { href: '#about', label: t.nav.about },
  { href: '#education', label: t.nav.education },
  { href: '#skills', label: t.nav.skills },
  { href: '#experience', label: t.nav.experience },
  { href: '#achievements', label: t.nav.achievements },
  { href: '#contact', label: t.nav.contact }];


  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
      scrolled ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-md' : 'bg-transparent'}`
      }>
      
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a href="#home" className="font-display text-lg font-bold tracking-tight text-slate-900">
          Y<span className="text-brand-500">.</span>Thushyanthini
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) =>
          <a
            key={link.href}
            href={link.href}
            className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
            
              {link.label}
            </a>
          )}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden">
            
            {open ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open &&
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden border-t border-slate-200 bg-white lg:hidden">
          
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((link) =>
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-brand-50 hover:text-brand-700">
              
                  {link.label}
                </a>
            )}
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </header>);

}