import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import type { WorkflowStepCardProps } from './types';

const WorkflowStepCard: React.FC<WorkflowStepCardProps> = React.memo(
  ({ step, index, stepVariants, isLast }) => (
    <motion.div variants={stepVariants} className='relative group'>
      {/* Step card */}
      <div className='bg-card border border-border rounded-2xl p-6 text-center hover:shadow-medium hover:border-primary/20 transition-all duration-300 h-full'>
        {/* Step number */}
        <div className='absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center'>
          {index + 1}
        </div>

        {/* Icon */}
        <div className='w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
          <step.icon className='w-7 h-7 text-primary' />
        </div>

        {/* Title */}
        <h3 className='text-lg font-display font-semibold text-foreground mb-2 group-hover:text-primary transition-colors'>
          {step.title}
        </h3>

        {/* Description */}
        <p className='text-sm text-muted-foreground'>{step.description}</p>
      </div>

      {/* Arrow connector (mobile only) */}
      {!isLast && (
        <div className='md:hidden flex justify-center my-4'>
          <ArrowRight className='w-5 h-5 text-primary/40 rotate-90' />
        </div>
      )}
    </motion.div>
  )
);

WorkflowStepCard.displayName = 'WorkflowStepCard';

export default WorkflowStepCard;
