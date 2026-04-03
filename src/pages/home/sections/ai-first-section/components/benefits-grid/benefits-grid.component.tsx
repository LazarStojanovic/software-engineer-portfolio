import React from 'react';
import { motion } from 'framer-motion';

import BenefitCard from '../benefit-card';

import type { BenefitsGridProps } from './types';

const BenefitsGrid: React.FC<BenefitsGridProps> = ({
  benefits,
  containerVariants,
  stepVariants,
  inView,
}) => (
  <motion.div
    initial='hidden'
    animate={inView ? 'visible' : 'hidden'}
    variants={containerVariants}
    className='grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto'
  >
    {benefits.map(benefit => (
      <BenefitCard key={benefit.title} benefit={benefit} stepVariants={stepVariants} />
    ))}
  </motion.div>
);

export default BenefitsGrid;
