import type { BaseSectionProps } from '../../types';

export type AIFirstSectionProps = BaseSectionProps;

export interface WorkflowStep {
  icon: React.ElementType;
  title: string;
  description: string;
}

export interface Benefit {
  icon: React.ElementType;
  title: string;
  description: string;
}
