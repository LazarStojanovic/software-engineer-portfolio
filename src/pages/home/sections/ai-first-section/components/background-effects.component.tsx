import React from 'react';

const BackgroundEffects: React.FC = () => (
  <>
    {/* Background effects */}
    <div className='absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.03]' />
    <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl' />
    <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl' />
  </>
);

export default BackgroundEffects;
