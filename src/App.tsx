import { servicePages } from './config/servicePages';
import { ConsultancyServicePage } from './pages/ConsultancyServicePage';
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AnniversaryBadge } from './components/AnniversaryBadge';
import { SearchModal } from './components/SearchModal';
import { PolicyModal } from './components/PolicyModal';
import { SERVICES, CASE_STUDIES, INSIGHTS_ARTICLES, INSIGHTS_PAGE_SEO, PAGE_SEO, SITE_SEO } from './config/siteData';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { FeaturedServicePage } from './pages/FeaturedServicePage';
import { ProcessImprovementPage } from './pages/ProcessImprovementPage';
import { ServicesPage } from './pages/ServicesPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { InsightsPage } from './pages/InsightsPage';
import { InsightArticlePage } from './pages/InsightArticlePage';
import { AcademyPage } from './pages/AcademyPage';
import { ContactPage } from './pages/ContactPage';
import { FoundersClubPage } from './pages/FoundersClubPage';
import { PublishingPage } from './pages/PublishingPage';
import { NotFoundPage } from './pages/NotFoundPage';

const setMetaContent = (selector: string, attributes: Record<string, string>, content: string) => {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    Object.entries(attributes).forEach(([name, value]) => element?.setAttribute(name, value));
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const ScrollManager: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const targetId = decodeURIComponent(location.hash.replace(/^#/, ''));
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const behavior: ScrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

      if (targetId) {
        const target = document.getElementById(targetId);
        target?.scrollIntoView({ behavior, block: 'start' });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return null;
};

const RouteMotion: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [location.pathname, location.hash]);

  return null;
};

export const SiteApp: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeServiceId, setActiveServiceId] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | 'cookie' | null>(null);
  const [initialEnquiryService, setInitialEnquiryService] = useState('');

  useEffect(() => {
    const pathname = location.pathname.replace(/\/$/, '') || '/';
    const article = INSIGHTS_ARTICLES.find((item) => pathname === `/insights/${item.slug}`);
    const project = CASE_STUDIES.find((item) => pathname === `/case-studies/${item.id}`);
    const title = article?.seoTitle ?? (project ? `${project.title} | Case Study | HTB Consult` : pathname === '/insights' ? INSIGHTS_PAGE_SEO.title : PAGE_SEO[pathname]?.title ?? SITE_SEO.title);
    const description = article?.metaDescription ?? project?.subtitle ?? (pathname === '/insights' ? INSIGHTS_PAGE_SEO.description : PAGE_SEO[pathname]?.description ?? SITE_SEO.description);
    const keywords = article
      ? [article.primaryKeyword, ...(article.relatedTopics ?? [])].slice(0, 8).join(', ')
      : project ? [project.sector, project.serviceArea, 'HTB Consult case study'].join(', ') : pathname === '/insights' ? INSIGHTS_PAGE_SEO.keywords : SITE_SEO.keywords;
    const publicOrigin = import.meta.env.VITE_PUBLIC_SITE_URL ? new URL(import.meta.env.VITE_PUBLIC_SITE_URL).origin : '';

    document.title = title;
    setMetaContent('meta[name="description"]', { name: 'description' }, description);
    setMetaContent('meta[name="keywords"]', { name: 'keywords' }, keywords);
    setMetaContent('meta[property="og:title"]', { property: 'og:title' }, title);
    setMetaContent('meta[property="og:description"]', { property: 'og:description' }, description);
    setMetaContent('meta[property="og:type"]', { property: 'og:type' }, article || project ? 'article' : 'website');
    setMetaContent('meta[property="og:site_name"]', { property: 'og:site_name' }, 'HTB Consult');
    setMetaContent('meta[name="twitter:card"]', { name: 'twitter:card' }, article || project ? 'summary' : 'summary_large_image');
    setMetaContent('meta[name="twitter:title"]', { name: 'twitter:title' }, title);
    setMetaContent('meta[name="twitter:description"]', { name: 'twitter:description' }, description);

    const shareImage = article?.shareImage ?? project?.image ?? (pathname === '/insights' ? INSIGHTS_PAGE_SEO.shareImage : '');
    if (publicOrigin && shareImage) {
      const absoluteImage = shareImage.startsWith('http') ? shareImage : `${publicOrigin}${shareImage.startsWith('/') ? '' : '/'}${shareImage}`;
      setMetaContent('meta[property="og:image"]', { property: 'og:image' }, absoluteImage);
      setMetaContent('meta[property="og:image:alt"]', { property: 'og:image:alt' }, 'Colleagues collaborating in a business meeting');
      setMetaContent('meta[name="twitter:image"]', { name: 'twitter:image' }, absoluteImage);
    } else {
      document.head.querySelector('meta[property="og:image"]')?.remove();
      document.head.querySelector('meta[property="og:image:alt"]')?.remove();
      document.head.querySelector('meta[name="twitter:image"]')?.remove();
    }

    if (publicOrigin) {
      const canonical = `${publicOrigin}${pathname}`;
      setMetaContent('meta[property="og:url"]', { property: 'og:url' }, canonical);
      let canonicalElement = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonicalElement) {
        canonicalElement = document.createElement('link');
        canonicalElement.rel = 'canonical';
        document.head.appendChild(canonicalElement);
      }
      canonicalElement.href = canonical;
    } else {
      document.head.querySelector('meta[property="og:url"]')?.remove();
      document.head.querySelector('link[rel="canonical"]')?.remove();
    }
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/services') {
      setActiveServiceId('');
      return;
    }

    let observer: IntersectionObserver | undefined;
    const frame = window.requestAnimationFrame(() => {
      const serviceElements = SERVICES
        .map((service) => document.getElementById(service.id))
        .filter((element): element is HTMLElement => element instanceof HTMLElement);

      if (serviceElements.length === 0) return;
      setActiveServiceId(serviceElements[0].id);

      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActiveServiceId(visible.target.id);
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.35, 0.65] }
      );

      serviceElements.forEach((element) => observer?.observe(element));
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [location.pathname]);

  const goToContact = (serviceName?: string) => {
    if (serviceName) setInitialEnquiryService(serviceName);
    navigate(serviceName ? '/contact#contact' : '/contact');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 selection:bg-[#FFB81C]/30 selection:text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#FFB81C] focus:px-4 focus:py-2 focus:font-bold focus:text-[#001F3F] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <ScrollManager />
      <RouteMotion />
      <Header
        activeServiceId={activeServiceId}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenConsultation={() => goToContact()}
      />

      <main key={location.pathname} id="main-content" tabIndex={-1} className="page-enter min-h-[60vh] flex-grow focus:outline-none">
        <Routes>
          <Route path="/" element={<HomePage onExploreServices={() => navigate('/services')} onDiscussProject={() => goToContact()} />} />
          <Route path="/about" element={<AboutPage onLearnMoreServices={() => navigate('/services')} onBookConsultation={() => goToContact()} />} />
          {servicePages.map(page => <Route key={page.path} path={page.path} element={<ConsultancyServicePage page={page} />} />)}
          <Route path="/services/process-improvement" element={<ProcessImprovementPage />} />
          <Route path="/services/ai-adoption" element={<FeaturedServicePage serviceId="service-ai" />} />
          <Route path="/services/change-management" element={<FeaturedServicePage serviceId="service-change" />} />
          <Route path="/services" element={<ServicesPage activeServiceId={activeServiceId} onSelectServiceForEnquiry={(name) => goToContact(name)} onOpenConsultation={() => goToContact()} />} />
          <Route path="/case-studies" element={<CaseStudiesPage onBookConsultation={() => goToContact()} />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightArticlePage />} />
          <Route path="/academy" element={<AcademyPage onEnquireTraining={(course) => goToContact(`Academy Training: ${course}`)} />} />
          <Route path="/publishing" element={<PublishingPage />} />
          <Route path="/foundersclub" element={<FoundersClubPage onOpenPrivacy={() => setActivePolicy('privacy')} />} />
          <Route path="/contact" element={<ContactPage initialEnquiryType={initialEnquiryService} onClearInitialType={() => setInitialEnquiryService('')} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer onOpenPolicy={setActivePolicy} />
      <WhatsAppButton />
      <AnniversaryBadge />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={(destination) => navigate(destination)}
      />
      <PolicyModal policyType={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <SiteApp />
    </BrowserRouter>
  );
}
