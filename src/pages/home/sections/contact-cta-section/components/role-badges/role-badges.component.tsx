import React from 'react';
import { motion } from 'framer-motion';

import { Badge } from '@/components/ui/badge';
import { timing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { RoleBadgesProps } from './types';

const RoleBadges: React.FC<RoleBadgesProps> = ({ inView, openToLabel, roles }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.slow,
        delay: 0.4,
      }}
      className='mt-8 flex flex-wrap items-center justify-center gap-2'
    >
      <span className='text-xs text-muted-foreground mr-2'>{openToLabel}</span>
      {roles.map(role => (
        <Badge key={role} variant='outline' className='text-xs'>
          {role}
        </Badge>
      ))}
    </motion.div>
  );
};

export default RoleBadges;
