import React from 'react';
import { motion } from 'framer-motion';

import { useSectionAnimation } from '../../../../context';

import type { MilestoneCardProps } from './types';

const MilestoneCard: React.FC<MilestoneCardProps> = React.memo(
  ({ milestone, variants, isMobile, isLast, t }) => {
    const { prefersReducedMotion } = useSectionAnimation();

    // Desktop version
    if (!isMobile) {
      return (
        <motion.div variants={variants} className='relative pt-12'>
          {/* Year marker */}
          <div
            className={`absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center ${
              milestone.highlight ? 'z-10' : ''
            }`}
          >
            {/* Dot */}
            <motion.div
              className={`w-4 h-4 rounded-full border-4 ${
                milestone.highlight
                  ? 'bg-primary border-primary shadow-lg shadow-primary/30'
                  : 'bg-card border-border'
              }`}
              animate={milestone.highlight && !prefersReducedMotion ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {/* Year */}
            <span
              className={`mt-2 text-sm font-mono font-semibold ${
                milestone.highlight ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {milestone.year}
            </span>
          </div>

          {/* Card */}
          <div
            className={`bg-card border rounded-xl p-5 text-center transition-all duration-300 hover:shadow-medium ${
              milestone.highlight
                ? 'border-primary/30 shadow-soft'
                : 'border-border hover:border-primary/20'
            }`}
          >
            {/* Icon */}
            <div
              className={`w-10 h-10 mx-auto mb-3 rounded-lg flex items-center justify-center ${
                milestone.highlight ? 'bg-primary/20' : 'bg-primary/10'
              }`}
            >
              <milestone.icon
                className={`w-5 h-5 ${milestone.highlight ? 'text-primary' : 'text-primary/70'}`}
              />
            </div>

            {/* Title */}
            <h3
              className={`text-sm font-display font-semibold mb-2 ${
                milestone.highlight ? 'text-primary' : 'text-foreground'
              }`}
            >
              {milestone.title}
            </h3>

            {/* Description */}
            <p className='text-xs text-muted-foreground'>{milestone.description}</p>

            {/* Current badge */}
            {milestone.highlight && (
              <div className='mt-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium'>
                <span className='w-1.5 h-1.5 rounded-full bg-primary animate-pulse' />
                {t('careerJourney.current')}
              </div>
            )}
          </div>
        </motion.div>
      );
    }

    // Mobile version
    return (
      <motion.div variants={variants} className='relative pl-8'>
        {/* Vertical line */}
        {!isLast && <div className='absolute left-[7px] top-8 bottom-0 w-0.5 bg-border' />}

        {/* Dot */}
        <div
          className={`absolute left-0 top-2 w-4 h-4 rounded-full border-4 ${
            milestone.highlight ? 'bg-primary border-primary' : 'bg-card border-border'
          }`}
        />

        {/* Content */}
        <div
          className={`bg-card border rounded-xl p-4 ${
            milestone.highlight ? 'border-primary/30' : 'border-border'
          }`}
        >
          <div className='flex items-center gap-3 mb-2'>
            <span
              className={`text-xs font-mono font-semibold ${
                milestone.highlight ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {milestone.year}
            </span>
            <milestone.icon className='w-4 h-4 text-primary' />
          </div>
          <h3 className='text-sm font-semibold text-foreground mb-1'>{milestone.title}</h3>
          <p className='text-xs text-muted-foreground'>{milestone.description}</p>
        </div>
      </motion.div>
    );
  }
);

MilestoneCard.displayName = 'MilestoneCard';

export default MilestoneCard;
