import React from 'react';
import { motion } from 'framer-motion';

import TechCategoryCard from '../tech-category-card';

import type { TechCategoriesGridProps } from './types';

const TechCategoriesGrid: React.FC<TechCategoriesGridProps> = ({
  categories,
  containerVariants,
  categoryVariants,
  badgeVariants,
  inView,
}) => {
  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
      className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto'
    >
      {categories.map(category => (
        <TechCategoryCard
          key={category.name}
          category={category}
          categoryVariants={categoryVariants}
          badgeVariants={badgeVariants}
          containerVariants={containerVariants}
        />
      ))}
    </motion.div>
  );
};

export default TechCategoriesGrid;
