import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useSectionAnimation } from '../../../../context';

import ProjectBadges from '../project-badges';
import ProjectTechStack from '../project-tech-stack';

import type { ProjectCardProps } from './types';

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  title,
  role,
  problem,
  isAIFirst,
  index,
  inView,
}) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.2 + index * 0.1 }}
    >
      <Link to={`/projects#${project.slug}`} className='block h-full group'>
        <Card
          className={`h-full cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
            isAIFirst
              ? 'hover:shadow-large border-primary/20 hover:border-primary/40'
              : 'hover:shadow-large'
          }`}
        >
          <CardHeader>
            <ProjectBadges role={role} isAIFirst={isAIFirst} />
            <CardTitle className='text-xl group-hover:text-primary transition-colors'>
              {title}
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <p className='text-muted-foreground text-sm line-clamp-2'>{problem}</p>

            <div className='text-sm font-medium text-primary'>{project.outcome}</div>

            <ProjectTechStack techStack={project.techStack} className='pt-2' />
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default ProjectCard;
