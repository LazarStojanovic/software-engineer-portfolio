import React from 'react';
import { motion } from 'framer-motion';

import { timing, easing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { AvailabilityBadgeProps } from './types';

const AvailabilityBadge: React.FC<AvailabilityBadgeProps> = ({ inView, status }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.normal,
        ease: easing.bounce,
      }}
      className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-600 dark:text-accent-400 text-sm font-medium mb-8'
    >
      <motion.span
        animate={prefersReducedMotion ? {} : { scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className='w-2 h-2 rounded-full bg-accent-500'
      />
      {status}
    </motion.div>
  );
};

export default AvailabilityBadge;
