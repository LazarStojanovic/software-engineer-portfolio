import React from 'react';
import { motion } from 'framer-motion';

import { Badge } from '@/components/ui/badge';
import { timing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { IndustriesRowProps } from './types';

const IndustriesRow: React.FC<IndustriesRowProps> = ({ inView, industries }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.slow,
        delay: prefersReducedMotion ? 0 : 0.4,
      }}
      className='flex flex-wrap justify-center items-center gap-3'
    >
      {industries.map(industry => (
        <Badge
          key={industry.name}
          variant='outline'
          className='px-4 py-2 text-sm flex items-center gap-2 hover:bg-primary/10 hover:border-primary/30 transition-colors cursor-default'
        >
          <industry.icon className='w-4 h-4 text-primary' />
          {industry.name}
        </Badge>
      ))}
    </motion.div>
  );
};

export default IndustriesRow;
