import React from 'react';
import { Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';

import type { ProjectBadgesProps } from './types';

const ProjectBadges: React.FC<ProjectBadgesProps> = ({ role, isAIFirst }) => {
  return (
    <div className='flex flex-wrap items-center gap-2 mb-4'>
      <Badge variant='secondary' className='text-xs'>
        {role}
      </Badge>
      {isAIFirst && (
        <Badge className='text-xs bg-primary/10 text-primary border-primary/30 flex items-center gap-1'>
          <Sparkles className='w-3 h-3' />
          AI-Powered
        </Badge>
      )}
    </div>
  );
};

export default ProjectBadges;
