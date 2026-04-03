import type { Variants } from 'framer-motion';
import type { WorkflowStep } from '../../types';

export interface WorkflowStepCardProps {
  step: WorkflowStep;
  index: number;
  stepVariants: Variants;
  isLast: boolean;
}
