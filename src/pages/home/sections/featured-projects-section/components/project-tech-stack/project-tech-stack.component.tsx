import React from 'react';

import { Badge } from '@/components/ui/badge';

import type { ProjectTechStackProps } from './types';

const ProjectTechStack: React.FC<ProjectTechStackProps> = ({ techStack, className = '' }) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {techStack.map(tech => (
        <Badge key={tech} variant='outline' className='text-xs'>
          {tech}
        </Badge>
      ))}
    </div>
  );
};

export default ProjectTechStack;
