import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import { useSectionAnimation } from '../../context';

import { createMetrics, createIndustries } from './constants';
import { createContainerVariants } from './utils';
import { SectionHeader, MetricsGrid, IndustriesRow, BackgroundEffects } from './components';

import type { ImpactMetricsSectionProps } from './types';

const ImpactMetricsSection: React.FC<ImpactMetricsSectionProps> = ({ inView }) => {
  const { prefersReducedMotion } = useSectionAnimation();
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLDivElement>(null);
  // once: true means isInView stays true forever after first trigger - no need for separate state
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const metrics = createMetrics(t);
  const industries = createIndustries(t);
  const containerVariants = createContainerVariants(prefersReducedMotion);

  return (
    <section ref={sectionRef} className='py-16 md:py-24 bg-muted/30 relative overflow-hidden'>
      <BackgroundEffects />

      <div className='container-max section-padding relative z-10'>
        <SectionHeader
          inView={inView}
          title={t('impactMetrics.title')}
          subtitle={t('impactMetrics.subtitle')}
        />

        <MetricsGrid
          metrics={metrics}
          containerVariants={containerVariants}
          inView={inView}
          startCounting={isInView}
        />

        <IndustriesRow inView={inView} industries={industries} />
      </div>
    </section>
  );
};

export default ImpactMetricsSection;
