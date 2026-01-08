import React from 'react';
import { motion } from 'framer-motion';

import CategoryHeader from '../category-header';
import TechBadge from '../tech-badge';

import type { TechCategoryCardProps } from './types';

const TechCategoryCard: React.FC<TechCategoryCardProps> = ({
  category,
  categoryVariants,
  badgeVariants,
  containerVariants,
}) => {
  return (
    <motion.div variants={categoryVariants} className='text-center group'>
      <div
        className={`bg-card border rounded-2xl p-6 h-full transition-all duration-300 ${
          category.isAI
            ? 'border-primary/30 hover:shadow-large hover:border-primary/50 relative overflow-hidden'
            : 'border-border hover:shadow-medium hover:border-primary/20'
        }`}
      >
        {/* AI category special glow effect */}
        {category.isAI && (
          <>
            <div className='absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent-500/5' />
            <div className='absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl' />
          </>
        )}

        <div className='relative z-10'>
          <CategoryHeader name={category.name} isAI={category.isAI} />

          <motion.div variants={containerVariants} className='flex flex-wrap justify-center gap-2'>
            {category.technologies.map(tech => (
              <TechBadge key={tech} tech={tech} isAI={category.isAI} variants={badgeVariants} />
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default TechCategoryCard;
