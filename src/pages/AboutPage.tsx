import React from 'react';
import { PageHero } from '../components/PageHero';
import { AboutSection } from '../components/AboutSection';
import { FounderProfileSection } from '../components/FounderProfileSection';
import { ApproachSection } from '../components/ApproachSection';
import { StrategicPrioritiesSection } from '../components/StrategicPrioritiesSection';
import { AiFrameworkSection } from '../components/AiFrameworkSection';
import { VISUAL_ASSETS } from '../config/visualAssets';

interface AboutPageProps {
  onLearnMoreServices: () => void;
  onBookConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onLearnMoreServices, onBookConsultation }) => (
  <>
    <PageHero
      eyebrow="About HTB Consult"
      title="Meet HTB Consult"
      description="We’re a UK-based business and digital transformation consultancy in Chesterfield, Derbyshire. We help organisations improve operations, adopt new technologies and build lasting capabilities."
      image={VISUAL_ASSETS.aboutHero}
      ctaLabel="See our project case studies"
      ctaTo="/case-studies"
    />
    <AboutSection showIntro={false} onLearnMoreServices={onLearnMoreServices} onBookConsultation={onBookConsultation} />
    <StrategicPrioritiesSection id="about-priorities" />
    <FounderProfileSection />
    <AiFrameworkSection onBookConsultation={onBookConsultation} />
    <ApproachSection onBookConsultation={onBookConsultation} />
  </>
);
