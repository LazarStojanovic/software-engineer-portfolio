import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

import type { HeroNameProps } from './types';

const HeroName: React.FC<HeroNameProps> = ({ name }) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.h1
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.1 }}
      className='text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold text-foreground mb-4 leading-[1.1] tracking-tight'
    >
      {name}
    </motion.h1>
  );
};

export default HeroName;
