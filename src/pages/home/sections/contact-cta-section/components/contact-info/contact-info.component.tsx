import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Calendar } from 'lucide-react';

import { timing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { ContactInfoProps } from './types';

const ContactInfo: React.FC<ContactInfoProps> = ({ inView, preferredEmail, responseTime }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.slow,
        delay: 0.35,
      }}
      className='mt-8 flex flex-wrap items-center justify-center gap-4'
    >
      <div className='flex items-center gap-2 text-sm text-muted-foreground'>
        <Mail className='w-4 h-4' />
        <span>{preferredEmail}</span>
      </div>
      <span className='hidden sm:inline text-border'>|</span>
      <div className='flex items-center gap-2 text-sm text-muted-foreground'>
        <Calendar className='w-4 h-4' />
        <span>{responseTime}</span>
      </div>
    </motion.div>
  );
};

export default ContactInfo;
