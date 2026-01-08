import type { Variants } from 'framer-motion';
import type { CareerMilestone } from '../../types';
import type { TFunction } from 'i18next';

export interface TimelineProps {
  milestones: CareerMilestone[];
  containerVariants: Variants;
  milestoneVariants: Variants;
  inView: boolean;
  t: TFunction;
}
