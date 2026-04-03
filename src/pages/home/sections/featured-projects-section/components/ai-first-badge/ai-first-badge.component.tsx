import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

import { useSectionAnimation } from '../../../../context';

import type { AIFirstBadgeProps } from './types';

const AIFirstBadge: React.FC<AIFirstBadgeProps> = ({ label, className = '' }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      animate={prefersReducedMotion ? {} : { y: [-2, 2, -2] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary to-accent-500 text-primary-foreground text-xs font-medium shadow-lg ${className}`}
    >
      <Sparkles className='w-3 h-3' />
      {label}
    </motion.div>
  );
};

export default AIFirstBadge;
