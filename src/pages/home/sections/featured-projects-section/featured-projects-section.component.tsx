import React from 'react';
import { useTranslation } from 'react-i18next';

import { featuredProjects } from '@/data/projects';

import {
  getTranslatedTitle,
  getTranslatedRole,
  getTranslatedProblem,
  isAIFirstProject,
} from './utils';
import { SectionHeader, FeaturedProjectCard, ProjectCard } from './components';

import type { FeaturedProjectsSectionProps } from './types';

const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({ inView }) => {
  const { t } = useTranslation();

  const featuredProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1);

  return (
    <section className='py-24 md:py-32 bg-muted/30'>
      <div className='container-max section-padding'>
        <SectionHeader
          inView={inView}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
          viewAllLabel={t('projects.viewAll')}
          viewAllHref='/projects'
        />

        <FeaturedProjectCard
          project={featuredProject}
          title={getTranslatedTitle(t, featuredProject.id)}
          role={getTranslatedRole(t, featuredProject.id)}
          problem={getTranslatedProblem(t, featuredProject.id)}
          isAIFirst={isAIFirstProject(featuredProject.id)}
          inView={inView}
          featuredLabel={t('projects.featuredProject')}
          aiFirstLabel={t('projects.aiFirst')}
        />

        {/* Secondary projects - smaller cards */}
        <div className='grid md:grid-cols-2 gap-6'>
          {secondaryProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              title={getTranslatedTitle(t, project.id)}
              role={getTranslatedRole(t, project.id)}
              problem={getTranslatedProblem(t, project.id)}
              isAIFirst={isAIFirstProject(project.id)}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjectsSection;
