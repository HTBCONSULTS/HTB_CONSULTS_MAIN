import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ACADEMY_SITE_URL, SERVICES } from '../config/siteData';
import { FEATURED_SERVICES } from '../config/featuredServices';
import { ICON_COMPONENTS } from '../components/ServicesSection';
import { NotFoundPage } from './NotFoundPage';

/** Dedicated page for a featured service, built from its SERVICES entry plus extra copy. */
export const FeaturedServicePage: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  const service = SERVICES.find((s) => s.id === serviceId);
  const extra = FEATURED_SERVICES.find((s) => s.serviceId === serviceId);
  if (!service || !extra) return <NotFoundPage />;

  return (
    <article className="text-[#001F3F]">
      <header className="bg-[#001F3F] px-5 pb-14 pt-28 text-white sm:pt-32">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300">
            <Link className="underline" to="/">Home</Link> / <Link className="underline" to="/services">Services</Link> / <span className="text-white">{service.name}</span>
          </nav>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-[#FFB81C]">{extra.eyebrow} · HTB Consult</p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl leading-tight sm:text-6xl">{service.name}</h1>
          <p className="mt-4 max-w-2xl font-editorial text-xl italic text-[#FFB81C]">{service.shortTagline}</p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-100">{service.heroIntro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="focus-visible-brand inline-flex items-center gap-2 rounded-md bg-[#FFB81C] px-5 py-3 font-bold text-[#001F3F]" to="/contact">{extra.heroCta} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            <a className="focus-visible-brand inline-flex items-center rounded-md border border-white/40 px-5 py-3 font-semibold text-white" href="#what-we-do">Explore our service</a>
          </div>
          <ul className="mt-10 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((b) => (
              <li key={b.title}><p className="font-bold text-[#FFB81C]">{b.title}</p><p className="mt-1 text-sm leading-6 text-slate-200">{b.description}</p></li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-12">
        <section id="what-we-do" className="scroll-mt-24">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A4B08]">What we do</p>
          <h2 className="mt-2 max-w-3xl font-editorial text-3xl sm:text-4xl">{extra.whatWeDoHeading}</h2>
          <div className="mt-5 grid gap-8 lg:grid-cols-5">
            <div className="space-y-4 leading-7 text-slate-700 lg:col-span-3">
              {extra.whatWeDoParagraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <ul className="space-y-3 lg:col-span-2">
              {extra.whatWeDoPoints.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm leading-6"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B7791F]" aria-hidden="true" />{p}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14" aria-labelledby="deliverables-heading">
          <h2 id="deliverables-heading" className="font-editorial text-3xl">{extra.deliverablesHeading}</h2>
          <p className="mt-2 text-slate-600">Typical deliverables are agreed around your needs and may include:</p>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {extra.deliverables.map((d) => (
              <li key={d.title} className="border-t-2 border-[#FFB81C] pt-4"><p className="font-bold">{d.title}</p><p className="mt-1 text-sm leading-6 text-slate-700">{d.description}</p></li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-[#001F3F] px-5 py-14 text-white" aria-labelledby="framework-heading">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB81C]">{extra.frameworkEyebrow}</p>
          <h2 id="framework-heading" className="mt-2 font-editorial text-3xl sm:text-4xl">{extra.frameworkHeading}</h2>
          <p className="mt-3 max-w-2xl text-slate-200">{extra.frameworkIntro}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {service.approachSteps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-white/15 bg-[#001429]/45 p-5">
                <span className="text-xs font-bold tracking-widest text-[#FFB81C]">{step.num}</span>
                <h3 className="mt-2 text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-200">{step.description}</p>
                <p className="mt-3 text-xs font-semibold text-[#FFB81C]">{extra.stageOutputs[i]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 py-12">
        <section aria-labelledby="focus-heading">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A4B08]">Our service includes</p>
          <h2 id="focus-heading" className="mt-2 font-editorial text-3xl sm:text-4xl">6 Key Focus Areas</h2>
          <p className="mt-2 text-slate-600">Practical support at each stage of your organisation’s journey.</p>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.includes.map((inc) => {
              const Icon = ICON_COMPONENTS[inc.icon] ?? CheckCircle2;
              return (
                <li key={inc.title} className="htb-card rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <Icon className="h-6 w-6 text-[#B7791F]" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-bold">{inc.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{inc.description}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {service.caseStudySnippet && (
          <section className="mt-14 rounded-xl bg-[#FFF8E7] p-6 sm:p-8" aria-labelledby="impact-heading">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A4B08]">{extra.impactEyebrow}</p>
            <h2 id="impact-heading" className="mt-2 font-editorial text-3xl">{extra.impactHeading}</h2>
            <p className="mt-3 max-w-3xl leading-7">{extra.impactText}</p>
            <div className="mt-5 flex flex-wrap gap-4">
              <Link className="focus-visible-brand inline-block rounded-md bg-[#001F3F] px-5 py-3 font-bold text-white" to={`/case-studies/${service.caseStudySnippet.linkId}`}>Read the case study</Link>
              <Link className="focus-visible-brand inline-block rounded-md border border-[#001F3F] px-5 py-3 font-semibold" to="/case-studies">Explore HTB case studies</Link>
            </div>
          </section>
        )}

        <section className="mt-10 border-t pt-6">
          <h2 className="font-editorial text-2xl">Build capability with HTB Academy.</h2>
          <p className="mt-2 max-w-2xl text-slate-700">{extra.academyText}</p>
          <a className="mt-3 inline-block font-semibold underline" href={ACADEMY_SITE_URL}>Explore HTB Academy</a>
        </section>

        <section className="mt-12 rounded-xl bg-[#001F3F] p-6 text-white sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB81C]">Ready for the next step?</p>
          <h2 className="mt-2 font-editorial text-3xl">{extra.closingHeading}</h2>
          <p className="mt-3 max-w-2xl text-slate-200">{extra.closingText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="focus-visible-brand inline-block rounded-md bg-[#FFB81C] px-5 py-3 font-bold text-[#001F3F]" to="/contact">{extra.heroCta}</Link>
            <a className="focus-visible-brand inline-block rounded-md border border-white/40 px-5 py-3 font-semibold" href="mailto:info@htbconsults.com">Send Enquiry</a>
          </div>
        </section>
        <p className="mt-8 text-sm"><Link className="font-semibold underline" to="/services">All services</Link></p>
      </div>
    </article>
  );
};
