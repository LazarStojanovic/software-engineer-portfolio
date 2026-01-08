import React from 'react';
import { motion } from 'framer-motion';

import { timing, animationVariants } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { SectionHeaderProps } from './types';

const SectionHeader: React.FC<SectionHeaderProps> = ({ inView, title, subtitle }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={animationVariants.fadeUp}
      transition={{ duration: prefersReducedMotion ? 0 : timing.slow }}
      className='text-center mb-12 md:mb-16'
    >
      <h2 className='section-title mb-4'>{title}</h2>
      <p className='text-muted-foreground max-w-xl mx-auto'>{subtitle}</p>
    </motion.div>
  );
};

export default SectionHeader;
