import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

import { timing, animationVariants } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { SectionHeaderProps } from './types';

const SectionHeader: React.FC<SectionHeaderProps> = ({ inView, t }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={animationVariants.fadeUp}
      transition={{ duration: prefersReducedMotion ? 0 : timing.slow }}
      className='text-center mb-16'
    >
      <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6'>
        <Sparkles className='w-4 h-4' />
        {t('aiFirst.badge')}
      </div>
      <h2 className='section-title mb-4'>{t('aiFirst.title')}</h2>
      <p className='text-muted-foreground max-w-2xl mx-auto text-lg'>{t('aiFirst.subtitle')}</p>
    </motion.div>
  );
};

export default SectionHeader;
