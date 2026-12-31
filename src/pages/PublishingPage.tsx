import React, { useState } from 'react';
import { ArrowRight, BookOpen, ExternalLink, PenLine, Printer, Send } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { SITE_METADATA } from '../config/siteData';
import { VISUAL_ASSETS } from '../config/visualAssets';

const BOOK = {
  title: 'Mindset Before Skillset®',
  subtitle: 'A Journey Into Clarity, Growth, and Purpose',
  author: 'Oluwasegun Ajibola',
  format: 'Paperback',
  category: 'Personal and professional development',
  isbn: '978-1-0656489-0-1',
};
const SERVICES = [
  { icon: PenLine, title: 'Editorial development', description: 'Shaping your manuscript so the message is clear for its readers.' },
  { icon: Printer, title: 'Book design and production', description: 'Cover, interior design and production-ready files.' },
  { icon: Send, title: 'Publishing and distribution', description: 'Getting your finished book into readers’ hands.' },
];
const STEPS = [
  'Tell us about your book and who it is for.',
  'We discuss your manuscript and requirements.',
  'If there is a fit, we agree an approach together.',
];
const STAGES = ['Book idea', 'Manuscript in progress', 'Completed manuscript', 'Previously published book'];
const inputClass = 'mt-2 block w-full rounded-md border border-slate-400 bg-white px-4 py-3 text-base text-[#001F3F] focus:border-[#001F3F] focus:outline-none focus:ring-2 focus:ring-[#FFB81C]';

export const PublishingPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', stage: '', message: '' });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const prepare = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nManuscript stage: ${form.stage}\n\n${form.message}`;
    window.location.href = `mailto:${SITE_METADATA.email}?subject=${encodeURIComponent('Publishing enquiry')}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageHero
        eyebrow="HTB Consult Publishing"
        title="An independent imprint for ideas that change how we live and work."
        description="Books on personal growth, professional development and ideas for change."
        image={VISUAL_ASSETS.aboutHero}
      />

      <section id="about" className="bg-white bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A5B00]"><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />About publishing</p>
          <h2 className="font-editorial text-3xl font-medium leading-tight text-[#001F3F] sm:text-4xl">Personal development, leadership, entrepreneurship, business and professional learning.</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">We are always glad to talk with authors whose work fits these themes.</p>
        </div>
      </section>

      <section id="books" aria-labelledby="books-heading" className="bg-[#F6F8FB] bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A5B00]"><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />Featured title</p>
          <div className="htb-glass-panel grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-[auto_1fr]">
            <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#001F3F] text-[#FFB81C]"><BookOpen className="h-9 w-9" aria-hidden="true" /></div>
            <div>
              <h2 id="books-heading" className="font-editorial text-3xl font-medium text-[#001F3F] sm:text-4xl">{BOOK.title}</h2>
              <p className="mt-1 text-lg italic text-[#31547A]">{BOOK.subtitle}</p>
              <dl className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
                <div><dt className="font-bold text-[#001F3F]">Author</dt><dd className="text-slate-600">{BOOK.author}</dd></div>
                <div><dt className="font-bold text-[#001F3F]">Format</dt><dd className="text-slate-600">{BOOK.format}</dd></div>
                <div><dt className="font-bold text-[#001F3F]">Category</dt><dd className="text-slate-600">{BOOK.category}</dd></div>
                <div><dt className="font-bold text-[#001F3F]">ISBN</dt><dd className="text-slate-600">{BOOK.isbn}</dd></div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.amazon.co.uk/s?k=9781065648901" target="_blank" rel="noopener noreferrer" className="focus-visible-brand inline-flex min-h-11 items-center gap-2 rounded-md bg-[#FFB81C] px-5 py-3 text-sm font-bold text-[#001F3F] hover:bg-[#FFD166]">Buy on Amazon <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="authors" aria-labelledby="authors-heading" className="bg-white bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A5B00]"><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />For authors</p>
          <h2 id="authors-heading" className="font-editorial text-3xl font-medium text-[#001F3F] sm:text-4xl">Support from first draft to finished book.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="htb-card rounded-xl border border-slate-200 bg-white p-6">
                <Icon className="h-6 w-6 text-[#A96500]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold text-[#001F3F]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-3 text-sm text-slate-700"><span className="font-editorial text-2xl text-[#FFB81C]">{i + 1}</span><span className="pt-1">{step}</span></li>
            ))}
          </ol>
          <a href="#enquire" className="focus-visible-brand mt-8 inline-flex min-h-11 items-center gap-2 rounded-md border border-[#001F3F]/15 px-5 py-3 text-sm font-bold text-[#001F3F] hover:border-[#FFB81C] hover:bg-[#FFF8E7]">Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </section>

      <section id="enquire" aria-labelledby="enquire-heading" className="bg-[#FFF8E7] bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8A5100]"><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />Publishing enquiries</p>
          <h2 id="enquire-heading" className="font-editorial text-3xl font-medium text-[#001F3F] sm:text-4xl">Tell us about your book.</h2>
          <form onSubmit={prepare} className="htb-glass-panel mt-6 space-y-5 rounded-2xl p-6 sm:p-8">
            <label className="block font-bold text-[#001F3F]">Full name<input required value={form.name} onChange={set('name')} className={inputClass} autoComplete="name" /></label>
            <label className="block font-bold text-[#001F3F]">Email address<input required type="email" value={form.email} onChange={set('email')} className={inputClass} autoComplete="email" /></label>
            <label className="block font-bold text-[#001F3F]">Manuscript stage
              <select required value={form.stage} onChange={set('stage')} className={inputClass}><option value="">Select a stage</option>{STAGES.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            <label className="block font-bold text-[#001F3F]">About your book<textarea required rows={5} value={form.message} onChange={set('message')} className={inputClass} /></label>
            <button type="submit" className="focus-visible-brand inline-flex min-h-12 items-center gap-2 rounded-md bg-[#001F3F] px-5 py-3 text-sm font-bold text-white hover:bg-[#003366]">Prepare Email Enquiry <Send className="h-4 w-4" aria-hidden="true" /></button>
            <p className="text-xs text-slate-600">This opens your email app. Nothing is submitted automatically. Please do not include confidential manuscript content.</p>
          </form>
        </div>
      </section>
    </>
  );
};
