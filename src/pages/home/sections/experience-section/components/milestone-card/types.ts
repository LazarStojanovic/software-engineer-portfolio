import type { Variants } from 'framer-motion';
import type { CareerMilestone } from '../../types';

export interface MilestoneCardProps {
  milestone: CareerMilestone;
  variants: Variants;
  isMobile: boolean;
  isLast: boolean;
  t: (key: string) => string;
}
