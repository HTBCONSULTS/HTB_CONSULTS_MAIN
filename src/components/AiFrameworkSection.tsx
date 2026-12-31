import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AI_FRAMEWORK_STEPS } from '../config/siteData';

interface AiFrameworkSectionProps {
  onBookConsultation: () => void;
}

export const AiFrameworkSection: React.FC<AiFrameworkSectionProps> = ({ onBookConsultation }) => (
  <section id="ai-framework" aria-labelledby="ai-framework-heading" data-nav-glass className="relative overflow-hidden bg-[#001F3F] py-16 text-white lg:py-24">
    <div aria-hidden="true" className="htb-ambient-glow absolute inset-0" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-reveal>
      <div className="max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FFB81C]">
          <span className="h-[2px] w-5 bg-[#FFB81C]" aria-hidden="true" />
          <span>HTB AI Adoption Framework</span>
        </div>
        <h2 id="ai-framework-heading" className="font-editorial text-balance text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
          Start with your business challenge, <span className="italic text-[#FFB81C]">not the technology.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-100 sm:text-lg">
          A five-step approach to adopting AI responsibly and practically.
        </p>
      </div>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {AI_FRAMEWORK_STEPS.map((step, index) => (
          <li key={step.title} className="htb-card htb-card--dark rounded-xl border border-white/15 bg-[#001429]/45 p-5">
            <span className="text-xs font-bold tracking-widest text-[#FFB81C]">STEP {index + 1}</span>
            <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{step.description}</p>
          </li>
        ))}
      </ol>
      <button type="button" onClick={onBookConsultation} className="focus-visible-brand mt-9 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#FFB81C] px-5 py-3 text-sm font-bold text-[#001F3F] transition-colors hover:bg-[#FFD166]">
        Book an AI Readiness Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  </section>
);
