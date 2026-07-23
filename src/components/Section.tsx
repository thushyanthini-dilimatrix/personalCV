

import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`w-full py-20 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>);

}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'center' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 flex max-w-2xl flex-col gap-3 ${alignment}`}>
      
      {eyebrow &&
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">{eyebrow}</span>
      }
      <h2 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2>
      {subtitle && <p className="text-base text-slate-500">{subtitle}</p>}
      <span className="mt-1 h-1 w-16 rounded-full bg-brand-500" aria-hidden="true" />
    </motion.div>);

}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
      className={className}>
      
      {children}
    </motion.div>);

}