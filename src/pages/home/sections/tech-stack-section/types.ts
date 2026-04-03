import type { BaseSectionProps } from '../../types';
import type { TechCategory } from '@/types';

export type TechStackSectionProps = BaseSectionProps;

export interface ExtendedTechCategory extends TechCategory {
  isAI?: boolean;
}
