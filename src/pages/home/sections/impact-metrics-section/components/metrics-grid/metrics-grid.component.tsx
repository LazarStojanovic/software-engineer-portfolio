import React from 'react';
import { motion } from 'framer-motion';

import MetricCard from '../metric-card';

import type { MetricsGridProps } from './types';

const MetricsGrid: React.FC<MetricsGridProps> = ({
  metrics,
  containerVariants,
  inView,
  startCounting,
}) => {
  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
      className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mb-12'
    >
      {metrics.map((metric, index) => (
        <MetricCard
          key={metric.label}
          metric={metric}
          index={index}
          startCounting={startCounting}
        />
      ))}
    </motion.div>
  );
};

export default MetricsGrid;
