import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

import { SectionAnimationProvider } from './context';
import { useAnimation } from './hooks/use-animation';
import HeroSection from './sections/hero-section';
import ImpactMetricsSection from './sections/impact-metrics-section';
import AIFirstSection from './sections/ai-first-section';
import FeaturedProjectsSection from './sections/featured-projects-section';
import ExperienceSection from './sections/experience-section';
import TechStackSection from './sections/tech-stack-section';
import ContactCTASection from './sections/contact-cta-section';

const Home: React.FC = () => {
  const { t } = useTranslation();
  const { useSectionInView } = useAnimation();

  const { ref: heroRef, inView: heroInView } = useSectionInView();
  const { ref: metricsRef, inView: metricsInView } = useSectionInView();
  const { ref: aiFirstRef, inView: aiFirstInView } = useSectionInView();
  const { ref: projectsRef, inView: projectsInView } = useSectionInView();
  const { ref: experienceRef, inView: experienceInView } = useSectionInView();
  const { ref: techStackRef, inView: techStackInView } = useSectionInView();
  const { ref: contactRef, inView: contactInView } = useSectionInView();

  return (
    <SectionAnimationProvider>
      <Helmet>
        <title>
          {t('hero.name')} - {t('hero.role')}
        </title>
        <meta name='description' content={t('hero.valueProp')} />
      </Helmet>

      {/* 1. Hero - with AI terminal visualization */}
      <div ref={heroRef}>
        <HeroSection inView={heroInView} />
      </div>

      {/* 2. Impact Metrics - quick stats for recruiters */}
      <div ref={metricsRef} id='metrics'>
        <ImpactMetricsSection inView={metricsInView} />
      </div>

      {/* 3. AI-First Approach - your differentiator */}
      <div ref={aiFirstRef} id='approach'>
        <AIFirstSection inView={aiFirstInView} />
      </div>

      {/* 4. Featured Projects - proof of work */}
      <div ref={projectsRef} id='projects'>
        <FeaturedProjectsSection inView={projectsInView} />
      </div>

      {/* 5. Career Journey - experience teaser */}
      <div ref={experienceRef} id='experience'>
        <ExperienceSection inView={experienceInView} />
      </div>

      {/* 6. Tech Stack - with AI tools highlighted */}
      <div ref={techStackRef} id='tech-stack'>
        <TechStackSection inView={techStackInView} />
      </div>

      {/* 7. Contact CTA */}
      <div ref={contactRef} id='contact'>
        <ContactCTASection inView={contactInView} />
      </div>
    </SectionAnimationProvider>
  );
};

export default Home;
