import type { Variants } from 'framer-motion';
import type { WorkflowStep } from '../../types';

export interface WorkflowStepsProps {
  workflowSteps: WorkflowStep[];
  containerVariants: Variants;
  stepVariants: Variants;
  inView: boolean;
}
