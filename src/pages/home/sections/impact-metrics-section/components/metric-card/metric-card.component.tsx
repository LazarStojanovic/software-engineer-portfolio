import React from 'react';
import { motion } from 'framer-motion';

import { timing, easing } from '../../../../hooks/use-animation';
import { useCountUp } from '../../../../hooks/use-count-up';
import { useSectionAnimation } from '../../../../context';

import type { MetricCardProps } from './types';

const MetricCard: React.FC<MetricCardProps> = React.memo(({ metric, index, startCounting }) => {
  const { prefersReducedMotion } = useSectionAnimation();
  const count = useCountUp(metric.value, prefersReducedMotion ? 0 : 2000, startCounting);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.slow,
        delay: prefersReducedMotion ? 0 : index * 0.1,
        ease: easing.decelerate,
      }}
      className='relative group'
    >
      <div className='bg-card border border-border rounded-2xl p-6 text-center hover:shadow-medium hover:border-primary/20 transition-all duration-300'>
        {/* Icon */}
        <div
          className={`w-12 h-12 mx-auto mb-4 rounded-xl ${metric.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
        >
          <metric.icon className='w-6 h-6 text-primary' />
        </div>

        {/* Value */}
        <div className='text-4xl md:text-5xl font-display font-bold text-foreground mb-2'>
          {prefersReducedMotion ? metric.value : count}
          {metric.suffix && <span className='text-primary'>{metric.suffix}</span>}
        </div>

        {/* Label */}
        <p className='text-sm text-muted-foreground font-medium'>{metric.label}</p>
      </div>
    </motion.div>
  );
});

MetricCard.displayName = 'MetricCard';

export default MetricCard;
