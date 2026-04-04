import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

import StatusBadge from '../status-badge';
import HeroName from '../hero-name';
import HeroRole from '../hero-role';
import ValueProposition from '../value-proposition';
import CTAButtons from '../cta-buttons';
import QuickStats from '../quick-stats';

import type { HeroContentProps } from './types';

const HeroContent: React.FC<HeroContentProps> = ({
  inView,
  status,
  name,
  role,
  valueProp,
  primaryCTALabel,
  primaryCTAHref,
  secondaryCTALabel,
  secondaryCTAHref,
  cvCTALabel,
  quickStats,
}) => {
  const { animationVariants, transition } = useSectionAnimation();

  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={animationVariants}
      transition={transition}
      className='text-left order-2 lg:order-1'
    >
      <StatusBadge status={status} />
      <HeroName name={name} />
      <HeroRole inView={inView} role={role} />
      <ValueProposition text={valueProp} />
      <CTAButtons
        primaryLabel={primaryCTALabel}
        primaryHref={primaryCTAHref}
        secondaryLabel={secondaryCTALabel}
        secondaryHref={secondaryCTAHref}
        cvLabel={cvCTALabel}
      />
      <QuickStats inView={inView} stats={quickStats} />
    </motion.div>
  );
};

export default HeroContent;
