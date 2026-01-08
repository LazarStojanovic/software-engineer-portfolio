import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useSectionAnimation } from '../../../../context';

import type { CTAButtonsProps } from './types';

const CTAButtons: React.FC<CTAButtonsProps> = ({
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}) => {
  const { animationVariants, transition, prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      variants={animationVariants}
      transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.25 }}
      className='flex flex-col sm:flex-row gap-4 mb-10'
    >
      <Button asChild size='lg' className='text-base group'>
        <Link to={primaryHref}>
          {primaryLabel}
          <ArrowRight className='ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform' />
        </Link>
      </Button>
      <Button asChild variant='outline' size='lg' className='text-base'>
        <Link to={secondaryHref}>
          <Mail className='mr-2 h-4 w-4' />
          {secondaryLabel}
        </Link>
      </Button>
    </motion.div>
  );
};

export default CTAButtons;
