import React from 'react';
import { useTranslation } from 'react-i18next';

import { useSectionAnimation } from '../../context';
import { createWorkflowSteps, createBenefits } from './constants';
import { createContainerVariants, createStepVariants } from './utils';
import { SectionHeader, WorkflowSteps, Tagline, BenefitsGrid } from './components';
import BackgroundEffects from './components/background-effects';

import type { AIFirstSectionProps } from './types';

const AIFirstSection: React.FC<AIFirstSectionProps> = ({ inView }) => {
  const { prefersReducedMotion } = useSectionAnimation();
  const { t } = useTranslation();

  const workflowSteps = createWorkflowSteps(t);
  const benefits = createBenefits(t);
  const containerVariants = createContainerVariants(prefersReducedMotion);
  const stepVariants = createStepVariants(prefersReducedMotion);

  return (
    <section className='py-24 md:py-32 bg-background relative overflow-hidden'>
      <BackgroundEffects />

      <div className='container-max section-padding relative z-10'>
        <SectionHeader inView={inView} t={t} />

        <WorkflowSteps
          workflowSteps={workflowSteps}
          containerVariants={containerVariants}
          stepVariants={stepVariants}
          inView={inView}
        />

        <Tagline inView={inView} t={t} />

        <BenefitsGrid
          benefits={benefits}
          containerVariants={containerVariants}
          stepVariants={stepVariants}
          inView={inView}
        />
      </div>
    </section>
  );
};

export default AIFirstSection;
