import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

import type { ValuePropositionProps } from './types';

const ValueProposition: React.FC<ValuePropositionProps> = ({ text }) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.p
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.2 }}
      className='text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed'
    >
      {text}
    </motion.p>
  );
};

export default ValueProposition;
