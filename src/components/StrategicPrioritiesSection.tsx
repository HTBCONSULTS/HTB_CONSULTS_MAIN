import React from 'react';
import { STRATEGIC_PRIORITIES } from '../config/siteData';

export const StrategicPrioritiesSection: React.FC<{ id?: string }> = ({ id = 'strategic-priorities' }) => (
  <section id={id} aria-labelledby={`${id}-heading`} className="bg-white bg-blueprint-subtle bg-blueprint-mobile-soft py-14 sm:py-16 lg:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-reveal>
      <div className="mb-8 max-w-3xl">
        <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A5B00]">
          <span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />
          Strategic focus
        </p>
        <h2 id={`${id}-heading`} className="font-editorial text-balance text-[clamp(1.85rem,7.5vw,3rem)] font-medium leading-[1.12] text-[#001F3F]">
          Four priorities for <span className="italic text-[#31547A]">sustainable transformation.</span>
        </h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STRATEGIC_PRIORITIES.map((item, index) => (
          <div key={item.title} className="htb-card rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <span className="font-editorial text-3xl text-[#FFB81C]" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 text-lg font-bold leading-snug text-[#001F3F]">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
