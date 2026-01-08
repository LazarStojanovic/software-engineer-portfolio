import React from 'react';
import { motion } from 'framer-motion';

import { Badge } from '@/components/ui/badge';
import { timing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { TechBadgeProps } from './types';

const TechBadge: React.FC<TechBadgeProps> = ({ tech, isAI, variants }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      variants={variants}
      whileHover={
        prefersReducedMotion
          ? {}
          : {
              y: -2,
              scale: 1.05,
              transition: { duration: timing.fast },
            }
      }
      whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
    >
      <Badge
        variant={isAI ? 'default' : 'outline'}
        className={`text-sm cursor-default transition-colors ${
          isAI
            ? 'bg-primary/20 text-primary border-primary/30 hover:bg-primary/30'
            : 'hover:bg-primary/10 hover:border-primary/30'
        }`}
      >
        {tech}
      </Badge>
    </motion.div>
  );
};

export default TechBadge;
