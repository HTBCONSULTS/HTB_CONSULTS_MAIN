import React, { useState } from 'react';
import { ArrowRight, ExternalLink, PenLine, Printer, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ACADEMY_SITE_URL, SITE_METADATA } from '../config/siteData';

const COVER_SIDE = 'https://res.cloudinary.com/bwn3ul0x/image/upload/v1798682561/mindset-before-skillset-side-image.webp';
const COVER_STRAIGHT = 'https://res.cloudinary.com/bwn3ul0x/image/upload/v1798682561/mindset-before-skillset-stright-image.webp';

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
  { icon: Printer, title: 'Book design & production', description: 'Cover, interior design and production-ready files.' },
  { icon: Send, title: 'Publishing & distribution', description: 'Getting your finished book into readers’ hands.' },
];
const STEPS = [
  { title: 'Tell us about your book', text: 'Share your idea, your readers and where you are with the manuscript.' },
  { title: 'Discuss the manuscript', text: 'We talk through your manuscript and what you need.' },
  { title: 'Agree an approach', text: 'If there is a fit, we agree how to work together.' },
];
const STAGES = ['Book idea', 'Manuscript in progress', 'Completed manuscript', 'Previously published book'];
const NAV = [['About Publishing', '#about'], ['Our Books', '#books'], ['For Authors', '#authors'], ['Publishing Enquiries', '#enquire']];
const inputClass = 'mt-2 block w-full rounded-md border border-slate-400 bg-white px-4 py-3 text-base text-[#001F3F] focus:border-[#001F3F] focus:outline-none focus:ring-2 focus:ring-[#FFB81C]';
const eyebrow = 'mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9A5B00]';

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
      {/* Hero */}
      <section data-nav-glass className="relative isolate overflow-hidden bg-[#001F3F] pb-14 pt-32 text-white sm:pb-20 lg:pb-24">
        <div aria-hidden="true" className="htb-ambient-glow absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-7" data-reveal>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FFB81C]"><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />HTB Consult Publishing</div>
            <h1 className="font-editorial text-balance text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Ideas worth sharing. <span className="italic text-[#FFB81C]">Books worth reading.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              An independent imprint for personal growth, professional development and ideas for change.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#books" className="focus-visible-brand inline-flex min-h-12 items-center gap-2 rounded-md bg-[#FFB81C] px-5 py-3 text-sm font-bold text-[#001F3F] shadow-lg shadow-black/20 transition-colors hover:bg-[#FFD166]">Explore Our Books <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
              <a href="#enquire" className="focus-visible-brand inline-flex min-h-12 items-center gap-2 rounded-md border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20">Publish With Us</a>
            </div>
          </div>
          <figure className="lg:col-span-5" data-reveal>
            <img src={COVER_SIDE} alt="Mindset Before Skillset book cover" className="mx-auto h-auto w-full max-w-md drop-shadow-2xl" />
            <figcaption className="mt-4 text-center text-sm text-slate-300">
              <span className="font-semibold text-[#FFB81C]">Our first published title</span> · Part of the HTB Consult family
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Section links */}
      <nav aria-label="Publishing sections" className="sticky top-16 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 text-sm font-semibold text-[#001F3F] sm:px-6 lg:px-8">
          {NAV.map(([label, href]) => (
            <li key={href} className="shrink-0"><a href={href} className="focus-visible-brand rounded-md px-3 py-2 hover:bg-[#FFF8E7]">{label}</a></li>
          ))}
        </ul>
      </nav>

      {/* About our imprint */}
      <section id="about" aria-labelledby="about-heading" className="scroll-mt-28 bg-white bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className={eyebrow}><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />About our imprint</p>
          <h2 id="about-heading" className="font-editorial text-balance text-3xl font-medium leading-tight text-[#001F3F] sm:text-4xl lg:text-5xl">Give meaningful ideas a place in the world.</h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">HTB Consult Publishing is an independent imprint focused on personal growth, professional development and ideas for change.</p>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">Our themes include personal development, leadership, entrepreneurship, business and professional learning. We are glad to talk with authors whose work fits them.</p>
        </div>
      </section>

      {/* Featured title */}
      <section id="books" aria-labelledby="books-heading" className="scroll-mt-28 bg-[#F6F8FB] bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className={eyebrow}><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />Featured title</p>
          <div className="htb-glass-panel grid items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-12">
            <img src={COVER_STRAIGHT} alt="Mindset Before Skillset book cover" className="mx-auto h-auto w-full max-w-xs rounded-md shadow-xl shadow-[#001F3F]/20" loading="lazy" />
            <div>
              <h2 id="books-heading" className="font-editorial text-3xl font-medium text-[#001F3F] sm:text-4xl lg:text-5xl">{BOOK.title}</h2>
              <p className="mt-2 text-lg italic text-[#31547A]">{BOOK.subtitle}</p>
              <p className="mt-2 text-sm font-semibold text-slate-700">by {BOOK.author}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-[#9A5B00]">{BOOK.category} · {BOOK.format} · ISBN {BOOK.isbn}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://www.amazon.co.uk/s?k=9781065648901" target="_blank" rel="noopener noreferrer" className="focus-visible-brand inline-flex min-h-11 items-center gap-2 rounded-md bg-[#FFB81C] px-5 py-3 text-sm font-bold text-[#001F3F] hover:bg-[#FFD166]">Buy on Amazon <ExternalLink className="h-4 w-4" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For prospective authors */}
      <section id="authors" aria-labelledby="authors-heading" className="scroll-mt-28 bg-white bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className={eyebrow}><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />For prospective authors</p>
          <h2 id="authors-heading" className="font-editorial text-3xl font-medium text-[#001F3F] sm:text-4xl lg:text-5xl">From manuscript to publication.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="htb-card rounded-xl border border-slate-200 bg-white p-6">
                <Icon className="h-6 w-6 text-[#A96500]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold text-[#001F3F]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
              </div>
            ))}
          </div>
          <a href="#enquire" className="focus-visible-brand mt-8 inline-flex min-h-11 items-center gap-2 rounded-md border border-[#001F3F]/15 px-5 py-3 text-sm font-bold text-[#001F3F] hover:border-[#FFB81C] hover:bg-[#FFF8E7]">Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="process-heading" className="bg-[#001F3F] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" data-reveal>
          <h2 id="process-heading" className="font-editorial text-3xl font-medium sm:text-4xl lg:text-5xl">Every book begins with <span className="italic text-[#FFB81C]">an idea.</span></h2>
          <p className="mt-4 max-w-2xl text-base text-slate-200">Here is how a conversation with us works.</p>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="htb-card htb-card--dark rounded-xl border border-white/15 bg-[#001429]/45 p-6">
                <span className="font-editorial text-3xl text-[#FFB81C]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" aria-labelledby="enquire-heading" className="scroll-mt-28 bg-[#FFF8E7] bg-blueprint-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8" data-reveal>
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#8A5100]"><span className="h-px w-7 bg-[#FFB81C]" aria-hidden="true" />Publishing enquiries</p>
          <h2 id="enquire-heading" className="font-editorial text-3xl font-medium text-[#001F3F] sm:text-4xl">Publishing enquiry</h2>
          <form onSubmit={prepare} className="htb-glass-panel mt-6 space-y-5 rounded-2xl p-6 sm:p-8">
            <label className="block font-bold text-[#001F3F]">Full name<input required value={form.name} onChange={set('name')} className={inputClass} autoComplete="name" /></label>
            <label className="block font-bold text-[#001F3F]">Email address<input required type="email" value={form.email} onChange={set('email')} className={inputClass} autoComplete="email" /></label>
            <label className="block font-bold text-[#001F3F]">Manuscript stage
              <select required value={form.stage} onChange={set('stage')} className={inputClass}><option value="">Select a stage</option>{STAGES.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
            <label className="block font-bold text-[#001F3F]">Tell us about your book<textarea required rows={5} value={form.message} onChange={set('message')} className={inputClass} /></label>
            <button type="submit" className="focus-visible-brand inline-flex min-h-12 items-center gap-2 rounded-md bg-[#001F3F] px-5 py-3 text-sm font-bold text-white hover:bg-[#003366]">Prepare Email Enquiry <Send className="h-4 w-4" aria-hidden="true" /></button>
            <p className="text-xs text-slate-600">This opens your email app. Nothing is submitted automatically. Please do not include confidential manuscript content.</p>
          </form>
        </div>
      </section>

      {/* Imprint footer strip */}
      <section aria-label="HTB Consult Publishing" className="bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="font-editorial text-xl font-semibold text-[#001F3F]">HTB Consult Publishing</p>
            <p className="text-sm text-slate-600">Part of HTB Consult Ltd</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-bold">
            <a href={`mailto:${SITE_METADATA.email}`} className="focus-visible-brand rounded-md border border-[#001F3F]/15 px-4 py-2 text-[#001F3F] hover:bg-[#FFF8E7]">Contact HTB</a>
            <Link to="/" className="focus-visible-brand rounded-md border border-[#001F3F]/15 px-4 py-2 text-[#001F3F] hover:bg-[#FFF8E7]">HTB Consult</Link>
            <a href={ACADEMY_SITE_URL} target="_blank" rel="noopener noreferrer" className="focus-visible-brand rounded-md border border-[#001F3F]/15 px-4 py-2 text-[#001F3F] hover:bg-[#FFF8E7]">HTB Academy</a>
          </div>
        </div>
      </section>
    </>
  );
};
