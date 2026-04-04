import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Card, CardTitle } from '@/components/ui/card';
import { useSectionAnimation } from '../../../../context';

import ProjectPreview from '../project-preview';
import ProjectBadges from '../project-badges';
import ProjectTechStack from '../project-tech-stack';

import type { FeaturedProjectCardProps } from './types';

const FeaturedProjectCard: React.FC<FeaturedProjectCardProps> = ({
  project,
  title,
  role,
  problem,
  isAIFirst,
  inView,
  featuredLabel,
  aiFirstLabel,
}) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.1 }}
      className='mb-8'
    >
      <Link to={`/projects#${project.slug}`} className='block group'>
        <Card
          className={`overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
            isAIFirst
              ? 'hover:shadow-large border-primary/20 hover:border-primary/40'
              : 'hover:shadow-large'
          }`}
        >
          <div className='grid md:grid-cols-2 gap-0'>
            <ProjectPreview
              isAIFirst={isAIFirst}
              featuredLabel={featuredLabel}
              aiFirstLabel={aiFirstLabel}
            />

            <div className='p-8 flex flex-col justify-center'>
              <ProjectBadges role={role} isAIFirst={isAIFirst} />

              <CardTitle className='text-2xl md:text-3xl mb-3 group-hover:text-primary transition-colors'>
                {title}
              </CardTitle>

              <p className='text-muted-foreground mb-4 line-clamp-2'>{problem}</p>

              {/* Outcome metrics */}
              <div className='flex items-center gap-2 mb-6 text-sm'>
                <span className='font-semibold text-primary'>{project.outcome}</span>
              </div>

              <ProjectTechStack techStack={project.techStack} />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};

export default FeaturedProjectCard;
