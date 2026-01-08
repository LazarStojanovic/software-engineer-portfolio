import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

import type { QuickStatProps } from './types';

const QuickStat: React.FC<QuickStatProps> = React.memo(({ stat, index, inView }) => {
  const { prefersReducedMotion } = useSectionAnimation();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : 0.4 + index * 0.1,
        ease: 'easeOut',
      }}
      className='flex items-center gap-3 px-4 py-3 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm'
    >
      <div className='p-2 rounded-lg bg-primary/10'>
        <stat.icon className='w-4 h-4 text-primary' />
      </div>
      <div>
        <div className='text-lg font-bold text-foreground'>{stat.value}</div>
        <div className='text-xs text-muted-foreground'>{stat.label}</div>
      </div>
    </motion.div>
  );
});

QuickStat.displayName = 'QuickStat';

export default QuickStat;
