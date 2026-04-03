import React from 'react';
import { motion } from 'framer-motion';

import { timing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { TaglineProps } from './types';

const Tagline: React.FC<TaglineProps> = ({ inView, t }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.slow,
        delay: prefersReducedMotion ? 0 : 0.5,
      }}
      className='text-center mb-16'
    >
      <blockquote className='text-2xl md:text-3xl font-display font-semibold text-foreground italic'>
        "{t('aiFirst.tagline')}"
      </blockquote>
    </motion.div>
  );
};

export default Tagline;
