import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

const BackgroundEffects: React.FC = () => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <>
      {/* Enhanced Background Effects */}
      <div className='absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]' />
      <div className='absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-500/5' />

      {/* Animated gradient orbs */}
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : {
                x: [0, 50, 0],
                y: [0, -30, 0],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className='absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary/15 to-primary/5 rounded-full blur-[100px]'
      />
      <motion.div
        animate={
          prefersReducedMotion
            ? {}
            : {
                x: [0, -40, 0],
                y: [0, 40, 0],
              }
        }
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className='absolute bottom-1/4 left-1/6 w-[500px] h-[500px] bg-gradient-to-tr from-accent-500/15 to-accent-500/5 rounded-full blur-[100px]'
      />

      {/* Floating geometric shapes */}
      <motion.div
        animate={prefersReducedMotion ? {} : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className='absolute top-20 right-20 w-32 h-32 border border-primary/10 rounded-full'
      />
      <motion.div
        animate={prefersReducedMotion ? {} : { rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className='absolute bottom-32 left-16 w-24 h-24 border border-accent-500/10 rounded-lg rotate-45'
      />
      <motion.div
        animate={prefersReducedMotion ? {} : { y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className='absolute top-1/3 left-10 w-3 h-3 bg-primary/30 rounded-full'
      />
      <motion.div
        animate={prefersReducedMotion ? {} : { y: [10, -10, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className='absolute bottom-1/3 right-16 w-2 h-2 bg-accent-500/40 rounded-full'
      />
    </>
  );
};

export default BackgroundEffects;
