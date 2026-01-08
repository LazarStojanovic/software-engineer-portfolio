import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';
import QuickStat from '../quick-stat';

import type { QuickStatsProps } from './types';

const QuickStats: React.FC<QuickStatsProps> = ({ inView, stats }) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.3 }}
      className='flex flex-wrap gap-4'
    >
      {stats.map((stat, index) => (
        <QuickStat key={stat.label} stat={stat} index={index} inView={inView} />
      ))}
    </motion.div>
  );
};

export default QuickStats;
