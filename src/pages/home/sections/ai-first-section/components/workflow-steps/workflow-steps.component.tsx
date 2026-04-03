import React from 'react';
import { motion } from 'framer-motion';

import WorkflowStepCard from '../workflow-step-card';

import type { WorkflowStepsProps } from './types';

const WorkflowSteps: React.FC<WorkflowStepsProps> = ({
  workflowSteps,
  containerVariants,
  stepVariants,
  inView,
}) => (
  <motion.div
    initial='hidden'
    animate={inView ? 'visible' : 'hidden'}
    variants={containerVariants}
    className='relative max-w-5xl mx-auto mb-20'
  >
    {/* Connecting line - horizontal on desktop */}
    <div className='hidden md:block absolute top-16 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20' />

    <div className='grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4'>
      {workflowSteps.map((step, index) => (
        <WorkflowStepCard
          key={step.title}
          step={step}
          index={index}
          stepVariants={stepVariants}
          isLast={index === workflowSteps.length - 1}
        />
      ))}
    </div>
  </motion.div>
);

export default WorkflowSteps;
