import type { BaseSectionProps } from '../../types';

export type ExperienceSectionProps = BaseSectionProps;

export interface CareerMilestone {
  year: string;
  title: string;
  icon: React.ElementType;
  description: string;
  highlight?: boolean;
}
