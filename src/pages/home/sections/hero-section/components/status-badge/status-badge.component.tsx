import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

import type { StatusBadgeProps } from './types';

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.05 }}
      className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-600 dark:text-accent-400 text-sm font-medium mb-6'
    >
      <span className='relative flex h-2 w-2'>
        <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-500 opacity-75' />
        <span className='relative inline-flex rounded-full h-2 w-2 bg-accent-500' />
      </span>
      {status}
    </motion.div>
  );
};

export default StatusBadge;
