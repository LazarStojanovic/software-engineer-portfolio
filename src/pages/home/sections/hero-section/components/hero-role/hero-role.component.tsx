import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

import type { HeroRoleProps } from './types';

const HeroRole: React.FC<HeroRoleProps> = ({ inView, role }) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.15 }}
      className='mb-6'
    >
      <span className='text-xl md:text-2xl font-semibold bg-gradient-to-r from-primary via-primary to-accent-500 bg-clip-text text-transparent'>
        {role}
      </span>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        className='h-0.5 w-32 bg-gradient-to-r from-primary to-accent-500 origin-left mt-2'
      />
    </motion.div>
  );
};

export default HeroRole;
