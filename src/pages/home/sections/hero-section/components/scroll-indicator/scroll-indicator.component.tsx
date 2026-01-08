import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

import { useSectionAnimation } from '../../../../context';

import type { ScrollIndicatorProps } from './types';

const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({ inView, label, onClick }) => {
  const { transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.button
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.6 }}
      onClick={onClick}
      className='absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer group'
      aria-label={label}
    >
      <span className='text-xs font-medium tracking-wide uppercase'>{label}</span>
      <motion.div
        animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className='h-5 w-5 group-hover:text-primary transition-colors' />
      </motion.div>
    </motion.button>
  );
};

export default ScrollIndicator;
