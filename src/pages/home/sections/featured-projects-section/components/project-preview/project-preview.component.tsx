import React from 'react';

import AIFirstBadge from '../ai-first-badge';

import type { ProjectPreviewProps } from './types';

const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  isAIFirst,
  featuredLabel,
  aiFirstLabel,
}) => {
  return (
    <div className='bg-gradient-to-br from-primary/10 via-primary/5 to-transparent aspect-video md:aspect-auto md:min-h-[300px] flex items-center justify-center border-b md:border-b-0 md:border-r border-border relative overflow-hidden'>
      <div className='absolute inset-0 bg-grid-pattern opacity-10' />

      {/* AI-First indicator glow */}
      {isAIFirst && (
        <div className='absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2' />
      )}

      <div className='relative text-center p-8'>
        <div className='text-6xl font-display font-bold text-primary/30 mb-2'>01</div>
        <div className='text-sm text-muted-foreground'>{featuredLabel}</div>

        {/* AI-First badge on preview */}
        {isAIFirst && <AIFirstBadge label={aiFirstLabel} className='mt-4' />}
      </div>
    </div>
  );
};

export default ProjectPreview;
