import React from 'react';
import { useTranslation } from 'react-i18next';

import { useSectionAnimation } from '../../context';

import { createTechCategories } from './constants';
import { createContainerVariants, createCategoryVariants, createBadgeVariants } from './utils';
import { SectionHeader, TechCategoriesGrid, BackgroundEffects } from './components';

import type { TechStackSectionProps } from './types';

const TechStackSection: React.FC<TechStackSectionProps> = ({ inView }) => {
  const { prefersReducedMotion } = useSectionAnimation();
  const { t } = useTranslation();

  const techCategories = createTechCategories(t);
  const containerVariants = createContainerVariants(prefersReducedMotion);
  const categoryVariants = createCategoryVariants(prefersReducedMotion);
  const badgeVariants = createBadgeVariants(prefersReducedMotion);

  return (
    <section className='py-24 md:py-32 bg-background relative overflow-hidden'>
      <BackgroundEffects />

      <div className='container-max section-padding relative z-10'>
        <SectionHeader
          inView={inView}
          title={t('techStack.title')}
          subtitle={t('techStack.subtitle')}
        />

        <TechCategoriesGrid
          categories={techCategories}
          containerVariants={containerVariants}
          categoryVariants={categoryVariants}
          badgeVariants={badgeVariants}
          inView={inView}
        />
      </div>
    </section>
  );
};

export default TechStackSection;
