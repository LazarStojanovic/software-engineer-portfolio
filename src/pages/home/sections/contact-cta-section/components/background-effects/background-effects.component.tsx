import React from 'react';

const BackgroundEffects: React.FC = () => (
  <>
    {/* Background decoration */}
    <div className='absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]' />
    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl opacity-30' />
  </>
);

export default BackgroundEffects;
