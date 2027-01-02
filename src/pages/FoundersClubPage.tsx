import React, { useState } from 'react';
import tableImage from '../assets/images/founders-club/table.webp';
import doorImage from '../assets/images/founders-club/door.webp';
import tokenImage from '../assets/images/founders-club/founders-club-token.jpg';

const serif = 'font-serif font-normal';
const SECTORS = ['Retail and e-commerce', 'Food and drink', 'Fashion and beauty', 'Health and wellbeing', 'Technology and software', 'Professional services', 'Creative and media', 'Education and training', 'Construction and property', 'Manufacturing', 'Hospitality and travel', 'Charity and social enterprise', 'Other'];
const STAGES = ['Just an idea', 'Testing the idea', 'Recently launched', 'Trading and growing', 'Established business'];
const MESSAGE_LIMIT = 500;
const DOWNLOAD_GROUPS: { id: string; number: string; title: string; description: string; docs: { title: string; description: string; file: string; pages: string }[] }[] = [
  {
    id: 'membership-guide', number: '01', title: 'Membership Guide', description: 'One document introducing the Club, its fees and benefits.',
    docs: [
      { title: '2027 Membership Guide', description: 'Membership options, prices and the Grand Patron portrait on two pages.', file: 'HTB-Founders-Club-Membership-Guide.pdf', pages: '2 pages' },
    ],
  },
  {
    id: 'membership-policies', number: '02', title: 'Membership Policies & Governance', description: 'The five public policy documents that apply to every member.',
    docs: [
      { title: 'Membership Terms and Conditions', description: 'What is included, how you pay, how to cancel and your cooling-off rights.', file: 'HTB-Founders-Club-Membership-Terms-and-Conditions.pdf', pages: '6 pages' },
      { title: 'Constitution and Governance Policy', description: 'Who we are, how the Club is run and what members can expect.', file: 'HTB-Founders-Club-Constitution-and-Governance-Policy.pdf', pages: '3 pages' },
      { title: 'Code of Conduct and Confidentiality Policy', description: 'How we behave at the table and how private information is protected.', file: 'HTB-Founders-Club-Code-of-Conduct-and-Confidentiality-Policy.pdf', pages: '5 pages' },
      { title: 'Grand Patron and Artefact Ownership Policy', description: 'The Grand Patron package, the authenticated portrait and ownership.', file: 'HTB-Founders-Club-Grand-Patron-and-Artefact-Ownership-Policy.pdf', pages: '5 pages' },
      { title: 'Conflict of Interest and Business Opportunities Policy', description: 'Declaring interests, fair introductions and investment safeguards.', file: 'HTB-Founders-Club-Conflict-of-Interest-and-Business-Opportunities-Policy.pdf', pages: '5 pages' },
    ],
  },
];

const inputClass = 'mt-2 block w-full rounded-md border border-[#6b7280] bg-white px-4 py-3 text-base text-[#17191d] focus:border-[#142d4e] focus:outline-none focus:ring-2 focus:ring-[#c8a65a]';
const labelClass = 'block font-bold text-[#17191d]';

const FoundersEnquiryForm: React.FC<{ onOpenPrivacy?: () => void }> = ({ onOpenPrivacy }) => {
  const [form, setForm] = useState({ name: '', email: '', business: '', sector: '', stage: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const set = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('sending');
    setError('');
    const website = String(new FormData(event.currentTarget).get('website') || '');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'founders', ...form, website }),
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(payload?.error || 'We could not send your enquiry just now.');
      }
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'We could not send your enquiry just now.');
      setStatus('error');
    }
  };

  return (
    <div className="mt-8 max-w-2xl overflow-hidden rounded-md shadow-xl shadow-black/25">
      <div className="bg-[#101f32] px-6 py-3"><span className={`${serif} text-2xl text-white`}><span className="text-[#c8a65a]">HTB</span> Founders Club</span></div>
      <div className="bg-[#faf8f3] px-6 py-8 text-[#17191d] sm:px-8">
        {status === 'sent' ? (
          <div role="status">
            <h3 className={`${serif} text-3xl leading-tight`}>Thank you, your enquiry is on its way.</h3>
            <p className="mt-3 text-slate-700">We will send the membership details to {form.email}. If you do not hear from us within two working days, email founders@htbconsults.com.</p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3 className={`${serif} text-3xl leading-tight sm:text-4xl`}>Enquire about founding membership</h3>
            <p className="mt-3 text-slate-700">Tell us a little about yourself so we can send you the membership details.</p>
            <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="foundersWebsite">Leave this field blank</label>
              <input id="foundersWebsite" name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="mt-6 space-y-5">
              <div><label htmlFor="foundersName" className={labelClass}>Full name</label><input id="foundersName" required maxLength={120} autoComplete="name" value={form.name} onChange={set('name')} className={inputClass} /></div>
              <div><label htmlFor="foundersEmail" className={labelClass}>Email address</label><input id="foundersEmail" type="email" required maxLength={254} autoComplete="email" value={form.email} onChange={set('email')} className={inputClass} /></div>
              <div><label htmlFor="foundersBusiness" className={labelClass}>Business name or working title <span className="font-normal">(optional)</span></label><input id="foundersBusiness" maxLength={160} autoComplete="organization" value={form.business} onChange={set('business')} className={inputClass} /></div>
              <div><label htmlFor="foundersSector" className={labelClass}>Industry or sector</label>
                <select id="foundersSector" required value={form.sector} onChange={set('sector')} className={inputClass}><option value="" disabled>Select your sector</option>{SECTORS.map((s) => <option key={s}>{s}</option>)}</select></div>
              <div><label htmlFor="foundersStage" className={labelClass}>Business stage</label>
                <select id="foundersStage" required value={form.stage} onChange={set('stage')} className={inputClass}><option value="" disabled>Select your business stage</option>{STAGES.map((s) => <option key={s}>{s}</option>)}</select></div>
              <div><label htmlFor="foundersMessage" className={labelClass}>Your message (optional)</label>
                <p id="foundersMessageHint" className="mt-1 text-sm text-slate-600">Tell us about yourself or ask a question about membership.</p>
                <textarea id="foundersMessage" rows={4} maxLength={MESSAGE_LIMIT} aria-describedby="foundersMessageHint foundersMessageCount" value={form.message} onChange={set('message')} className={inputClass} />
                <p id="foundersMessageCount" className="mt-1 text-sm text-slate-600" aria-live="polite">{form.message.length} / {MESSAGE_LIMIT}</p></div>
            </div>
            {status === 'error' && <p role="alert" className="mt-5 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error} You can also email founders@htbconsults.com.</p>}
            <button type="submit" disabled={status === 'sending'} className={`${serif} mt-6 w-full rounded-md bg-[#c8a65a] px-5 py-4 text-2xl font-bold text-[#162438] hover:bg-[#e0c283] disabled:opacity-60`}>{status === 'sending' ? 'Sending…' : 'Send my enquiry'}</button>
            <button type="button" onClick={onOpenPrivacy} className="mt-4 text-[#17191d] underline underline-offset-4">Privacy notice</button>
          </form>
        )}
      </div>
    </div>
  );
};

const Label: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div className={`flex items-center gap-3 text-sm font-bold uppercase tracking-[0.15em] before:block before:h-px before:w-8 before:bg-current ${dark ? 'text-[#735321]' : 'text-[#e1c484]'}`}>{children}</div>
);

const Card: React.FC<{ title: string; children: React.ReactNode; large?: boolean }> = ({ title, children, large }) => (
  <article className="border-t-2 border-[#b49b68] pt-4">
    <h3 className={large ? `${serif} text-2xl leading-tight text-[#142d4e]` : 'text-sm font-bold text-[#70542a]'}>{title}</h3>
    <div className="mt-3 space-y-3 text-slate-600">{children}</div>
  </article>
);

export const FoundersClubPage: React.FC<{ onOpenPrivacy?: () => void }> = ({ onOpenPrivacy }) => (
  <div className="bg-[#faf8f3] text-[#17191d]">
    <section data-nav-glass className="grid bg-gradient-to-br from-[#182f4d] to-[#101e2f] pt-20 text-[#fffaf1] md:grid-cols-2">
      <div className="self-center px-6 py-14 sm:px-10 lg:py-24 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <Label>HTB Founders Club</Label>
        <h1 className={`${serif} mt-4 text-5xl leading-[1.07] tracking-tight lg:text-7xl`}>Which business decision would you bring to the <em className="text-[#dfc080]">table?</em></h1>
        <p className="mt-6 max-w-xl text-lg text-slate-200">HTB Founders Club is a paid membership community for aspiring and established entrepreneurs. Bring a decision you are weighing, hear how others have approached it and work out what you need to know before you commit.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#first-month" className="bg-[#c8a65a] px-5 py-3 font-bold text-[#162438] hover:bg-[#e0c283]">Explore paid membership</a>
          <a href="#token" className="underline underline-offset-4">Discover the token</a>
        </div>
        <a href="#downloads" className="group mt-8 flex max-w-xl items-center justify-between gap-4 border border-[#c8a65a]/60 bg-white/5 px-5 py-4 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#c8a65a]">
          <span>
            <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#dfc080]">Membership information &amp; governance</span>
            <span className="mt-1 block text-sm text-slate-200">The membership guide and five public policies, ready to download.</span>
          </span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0 text-[#dfc080] transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v14m0 0l-5-5m5 5l5-5M4 21h16" /></svg>
        </a>
      </div>
      <figure className="relative m-0 aspect-[1.55] md:aspect-auto md:min-h-[29rem]">
        <img src={tableImage} alt="Founders gathered in conversation around a warmly lit table, seen through an open door." className="absolute inset-0 h-full w-full object-cover" />
        <figcaption className={`${serif} absolute bottom-4 right-4 border-l-2 border-[#c8a65a] bg-[#102033]/90 px-3 py-1 italic`}>The founders’ table</figcaption>
      </figure>
    </section>

    <section id="club" className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-6 px-6 py-16 sm:px-10 md:grid-cols-2 md:gap-16 lg:py-24">
      <div>
        <Label dark>Inside the club</Label>
        <h2 className={`${serif} mt-4 text-4xl leading-[1.07] tracking-tight lg:text-6xl`}>You can think for yourself without thinking <em className="text-[#775722]">by yourself.</em></h2>
      </div>
      <div className="space-y-4 text-lg text-slate-700">
        <p>Perhaps people love your idea, but nobody has paid for it yet. Or a retailer wants to stock your product, and you need to decide whether you can afford the order. These are the kinds of questions members bring to the table.</p>
        <p>Start with the decision, the options you see and what makes the choice difficult. Other members can question an assumption, share a comparable experience or suggest a way to test it. You decide which advice fits your business and what to do next.</p>
      </div>
    </section>

    <section id="token" className="grid scroll-mt-24 items-center bg-[#152b43] text-[#fffaf1] md:grid-cols-2">
      <div className="grid place-items-center p-6 sm:p-10 lg:p-16">
        <div className="relative aspect-[1034/1048] w-full max-w-lg overflow-hidden">
          {/* Crops the square artwork's margin, as on the original page. */}
          <img src={tokenImage} width={1254} height={1254} loading="lazy" alt="HTB Founders Club token. A stool sketched across three pieces of torn paper, stitched together with a golden thread." className="absolute left-[-10.64%] top-[-9.35%] block h-auto w-[121.28%] max-w-none" />
        </div>
      </div>
      <div className="px-6 py-12 sm:px-10 md:pl-4">
        <Label>The members’ token</Label>
        <h2 className={`${serif} mt-4 text-4xl leading-[1.07] tracking-tight lg:text-6xl`}>A seat at the <em className="text-[#dfc080]">table.</em></h2>
        <p className="mt-5 max-w-xl text-slate-200">The stool is the HTB Founders Club membership token. It represents your place at the table. The golden thread that holds the sketch together represents the trust members place in one another.</p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-slate-200 marker:text-[#c8a65a]">
          <li><b className="text-white">Listen first.</b> Give a fellow founder room to explain what is at stake before offering advice.</li>
          <li><b className="text-white">Challenge with care.</b> If you see a risk, explain why it matters and ask how they might test it.</li>
          <li><b className="text-white">Respect confidence.</b> Ask permission before sharing another member’s idea or story outside the room.</li>
        </ul>
      </div>
    </section>

    <section id="first-month" className="scroll-mt-24 bg-[#f1ede4]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-24">
        <Label dark>Paid membership</Label>
        <h2 className={`${serif} mt-4 text-4xl leading-[1.07] tracking-tight lg:text-6xl`}>What can I expect in my <em className="text-[#775722]">first month?</em></h2>
        <p className="mt-5 max-w-3xl text-lg text-slate-700">Start with one decision that matters to your business. Use the club to work through it, meet people with relevant experience and plan a practical next step.</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          <Card large title="Founder surgery"><p>Bring a question to a focused peer discussion. What are you trying to decide? What have you tried? Ask fellow entrepreneurs to challenge an assumption or help you see an option you have overlooked.</p></Card>
          <Card large title="Connections with fellow founders"><p>Meet entrepreneurs working through similar challenges. If you are negotiating your first retail order, ask someone who has supplied a retailer what they wish they had checked before signing.</p></Card>
          <Card large title="Resources you can put to work">
            <p>Use the decision worksheet to prepare for a surgery and record what you learn. It gives you space to compare options, name the assumption behind each one and choose what to test next.</p>
            <a href="/founders-club/founder-decision-worksheet.txt" download className="inline-block font-semibold text-[#142d4e] underline underline-offset-4">Download the decision worksheet</a>
          </Card>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-24">
      <Label dark>Around the table</Label>
      <h2 className={`${serif} mt-4 text-4xl leading-[1.07] tracking-tight lg:text-6xl`}>Decisions worth <em className="text-[#775722]">discussing.</em></h2>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {[
          ['An early idea', '“People say they’d buy it. How can I find out if they actually will?”', 'Identify who might buy first and what you could learn by asking them to place a small order.'],
          ['A live decision', '“A retailer wants to stock my product. Can I afford to say yes?”', 'Work through the gap between paying your suppliers and getting paid by the retailer. Consider which terms you could negotiate.'],
          ['A launch decision', '“What could I test this week before spending money on a launch?”', 'Choose one manageable experiment and decide what result would make you continue, change direction or stop.'],
        ].map(([title, quote, copy]) => (
          <Card key={title} title={title}>
            <blockquote className={`${serif} text-2xl leading-snug text-[#17191d] lg:text-3xl`}>{quote}</blockquote>
            <p>{copy}</p>
          </Card>
        ))}
      </div>
    </section>

    <section id="downloads" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 sm:px-10 lg:py-24">
      <Label dark>Membership information &amp; governance</Label>
      <h2 className={`${serif} mt-4 text-4xl leading-[1.07] tracking-tight lg:text-6xl`}>Read it <em className="text-[#775722]">before you join.</em></h2>
      <p className="mt-5 max-w-2xl text-[#3f4650]">Download the membership guide and the policies that apply to every member. They are free to read, and registering interest commits you to nothing.</p>
      <div className="mt-12 space-y-14">
        {DOWNLOAD_GROUPS.map((group) => (
          <div key={group.id} id={group.id} className="scroll-mt-24">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-[#775722] pb-3">
              <span className={`${serif} text-3xl text-[#775722]`}>{group.number}</span>
              <h3 className={`${serif} text-3xl leading-tight text-[#17191d] lg:text-4xl`}>{group.title}</h3>
              <p className="w-full text-[#3f4650] sm:ml-auto sm:w-auto">{group.description}</p>
            </div>
            <ul className={`mt-6 grid gap-6 ${group.docs.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-xl'}`}>
              {group.docs.map((doc) => (
                <li key={doc.file} className="flex flex-col rounded-lg border border-[#d9d2c3] bg-white p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#775722]">PDF · {doc.pages}</p>
                  <h4 className={`${serif} mt-2 text-2xl leading-snug text-[#17191d]`}>{doc.title}</h4>
                  <p className="mt-2 flex-1 text-[#3f4650]">{doc.description}</p>
                  <a href={`/founders-club/${doc.file}`} download className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-md bg-[#142d4e] px-5 py-3 text-sm font-bold text-white hover:bg-[#1d3d68] focus:outline-none focus:ring-2 focus:ring-[#775722] focus:ring-offset-2">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" /></svg>
                    Download PDF
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section id="membership" className="grid scroll-mt-24 bg-[#142d4e] text-[#fffaf1] md:grid-cols-[1fr_2fr]">
      <div className="relative hidden min-h-[20rem] md:block">
        <img src={doorImage} alt="A glimpse into the founders’ meeting through the open doorway." className="absolute inset-0 h-full w-full object-cover object-[center_45%]" />
      </div>
      <div className="px-6 py-14 sm:px-10 lg:py-20">
        <h2 className={`${serif} text-4xl leading-[1.07] tracking-tight lg:text-6xl`}>Interested in a seat at the <em className="text-[#dfc080]">table?</em></h2>
        <p className="mt-5 max-w-xl text-slate-200">Considering paid membership? Ask about the fee, how often members meet and how you can bring a decision to the table. You are welcome to include a question about your business when you enquire.</p>
        <p className="mt-4 text-sm text-slate-300">Prefer email? Write to <a href="mailto:founders@htbconsults.com" className="underline underline-offset-4">founders@htbconsults.com</a>. There is no charge or commitment to enquire.</p>
        <FoundersEnquiryForm onOpenPrivacy={onOpenPrivacy} />
      </div>
    </section>
  </div>
);
