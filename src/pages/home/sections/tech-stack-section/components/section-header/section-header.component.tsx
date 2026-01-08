import React from 'react';
import { motion } from 'framer-motion';

import { timing, animationVariants } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { SectionHeaderProps } from './types';

const SectionHeader: React.FC<SectionHeaderProps> = ({ inView, title, subtitle }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <>
      <motion.h2
        initial='hidden'
        animate={inView ? 'visible' : 'hidden'}
        variants={animationVariants.fadeUp}
        transition={{ duration: prefersReducedMotion ? 0 : timing.slow }}
        className='section-title text-center mb-4'
      >
        {title}
      </motion.h2>

      <motion.p
        initial='hidden'
        animate={inView ? 'visible' : 'hidden'}
        variants={animationVariants.fadeUp}
        transition={{ duration: prefersReducedMotion ? 0 : timing.slow, delay: 0.1 }}
        className='text-center text-muted-foreground mb-12 md:mb-16 max-w-xl mx-auto'
      >
        {subtitle}
      </motion.p>
    </>
  );
};

export default SectionHeader;
