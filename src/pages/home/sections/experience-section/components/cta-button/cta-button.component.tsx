import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { timing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { CTAButtonProps } from './types';

const CTAButton: React.FC<CTAButtonProps> = ({ inView, label, href }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.slow,
        delay: prefersReducedMotion ? 0 : 0.5,
      }}
      className='text-center mt-12'
    >
      <Button asChild variant='outline' className='group'>
        <Link to={href}>
          {label}
          <ArrowRight className='ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform' />
        </Link>
      </Button>
    </motion.div>
  );
};

export default CTAButton;
