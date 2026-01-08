import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

import { timing, easing } from '../../../../hooks/use-animation';
import { useSectionAnimation } from '../../../../context';

import type { ContactIconProps } from './types';

const ContactIcon: React.FC<ContactIconProps> = ({ inView }) => {
  const { prefersReducedMotion } = useSectionAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{
        duration: prefersReducedMotion ? 0 : timing.normal,
        ease: easing.bounce,
        delay: 0.1,
      }}
      className='w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8'
    >
      <Mail className='w-8 h-8 text-primary' />
    </motion.div>
  );
};

export default ContactIcon;
