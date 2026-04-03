import React from 'react';
import { useTranslation } from 'react-i18next';

import { useSectionAnimation } from '../../context';

import { createMilestones } from './constants';
import { createContainerVariants, createMilestoneVariants } from './utils';
import { SectionHeader, Timeline, CTAButton, BackgroundEffects } from './components';

import type { ExperienceSectionProps } from './types';

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ inView }) => {
  const { t } = useTranslation();
  const { prefersReducedMotion } = useSectionAnimation();

  const milestones = createMilestones(t);
  const containerVariants = createContainerVariants(prefersReducedMotion);
  const milestoneVariants = createMilestoneVariants(prefersReducedMotion);

  return (
    <section className='py-24 md:py-32 bg-muted/30 relative overflow-hidden'>
      <BackgroundEffects />

      <div className='container-max section-padding relative z-10'>
        <SectionHeader
          inView={inView}
          title={t('careerJourney.title')}
          subtitle={t('careerJourney.subtitle')}
        />

        <Timeline
          milestones={milestones}
          containerVariants={containerVariants}
          milestoneVariants={milestoneVariants}
          inView={inView}
          t={t}
        />

        <CTAButton inView={inView} label={t('careerJourney.cta')} href='/experience' />
      </div>
    </section>
  );
};

export default ExperienceSection;
