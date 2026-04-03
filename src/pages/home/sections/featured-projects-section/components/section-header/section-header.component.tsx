import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useSectionAnimation } from '../../../../context';

import type { SectionHeaderProps } from './types';

const SectionHeader: React.FC<SectionHeaderProps> = ({
  inView,
  title,
  subtitle,
  viewAllLabel,
  viewAllHref,
}) => {
  const { animationVariants, transition } = useSectionAnimation();

  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={animationVariants}
      transition={transition}
      className='flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16'
    >
      <div>
        <h2 className='section-title text-foreground'>{title}</h2>
        <p className='text-muted-foreground mt-2 max-w-xl'>{subtitle}</p>
      </div>
      <Button asChild variant='ghost' className='self-start md:self-auto'>
        <Link to={viewAllHref}>
          {viewAllLabel}
          <ArrowRight className='ml-2 h-4 w-4' />
        </Link>
      </Button>
    </motion.div>
  );
};

export default SectionHeader;
