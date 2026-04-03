import React from 'react';
import { useTranslation } from 'react-i18next';

import { createQuickStats } from './constants';
import { scrollToProjects } from './utils';
import { BackgroundEffects, HeroContent, ProfileImage, ScrollIndicator } from './components';

import type { HeroSectionProps } from './types';

const HeroSection: React.FC<HeroSectionProps> = ({ inView }) => {
  const { t } = useTranslation();

  const quickStats = createQuickStats();

  return (
    <section className='min-h-screen flex items-center relative overflow-hidden pt-20 md:pt-24'>
      <BackgroundEffects />

      <div className='container-max section-padding relative z-10 w-full'>
        <div className='grid lg:grid-cols-2 gap-12 lg:gap-20 items-center'>
          <HeroContent
            inView={inView}
            status={t('hero.status')}
            name={t('hero.name')}
            role={t('hero.role')}
            valueProp={t('hero.valueProp')}
            primaryCTALabel={t('hero.cta.primary')}
            primaryCTAHref='/projects'
            secondaryCTALabel={t('hero.cta.secondary')}
            secondaryCTAHref='/contact'
            quickStats={quickStats}
          />

          <ProfileImage inView={inView} alt={t('hero.name')} />
        </div>

        <ScrollIndicator inView={inView} label={t('hero.scroll')} onClick={scrollToProjects} />
      </div>

      {/* CSS for gradient animation */}
      <style>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
