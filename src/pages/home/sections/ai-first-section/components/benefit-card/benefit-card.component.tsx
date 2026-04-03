import React from 'react';
import { motion } from 'framer-motion';

import type { BenefitCardProps } from './types';

const BenefitCard: React.FC<BenefitCardProps> = React.memo(({ benefit, stepVariants }) => (
  <motion.div variants={stepVariants} className='group'>
    <div className='bg-muted/50 border border-border/50 rounded-xl p-5 text-center hover:bg-card hover:border-border hover:shadow-soft transition-all duration-300 h-full'>
      <div className='w-10 h-10 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors'>
        <benefit.icon className='w-5 h-5 text-primary' />
      </div>
      <h4 className='text-sm font-semibold text-foreground mb-1'>{benefit.title}</h4>
      <p className='text-xs text-muted-foreground'>{benefit.description}</p>
    </div>
  </motion.div>
));

BenefitCard.displayName = 'BenefitCard';

export default BenefitCard;
