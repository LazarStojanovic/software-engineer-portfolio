import React from 'react';
import { motion } from 'framer-motion';

import MilestoneCard from '../milestone-card';
import TimelineConnector from '../timeline-connector';

import type { TimelineProps } from './types';

const Timeline: React.FC<TimelineProps> = ({
  milestones,
  containerVariants,
  milestoneVariants,
  inView,
  t,
}) => {
  return (
    <motion.div
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      variants={containerVariants}
      className='max-w-3xl mx-auto'
    >
      {/* Desktop Timeline */}
      <div className='hidden md:block relative'>
        <TimelineConnector />

        <div className='grid grid-cols-3 gap-4'>
          {milestones.map((milestone, index) => (
            <MilestoneCard
              key={milestone.year}
              milestone={milestone}
              variants={milestoneVariants}
              isMobile={false}
              isLast={index === milestones.length - 1}
              t={t}
            />
          ))}
        </div>
      </div>

      {/* Mobile Timeline - Vertical */}
      <div className='md:hidden space-y-6'>
        {milestones.map((milestone, index) => (
          <MilestoneCard
            key={milestone.year}
            milestone={milestone}
            variants={milestoneVariants}
            isMobile={true}
            isLast={index === milestones.length - 1}
            t={t}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Timeline;
