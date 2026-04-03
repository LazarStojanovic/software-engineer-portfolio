import type { Variants } from 'framer-motion';
import type { Benefit } from '../../types';

export interface BenefitsGridProps {
  benefits: Benefit[];
  containerVariants: Variants;
  stepVariants: Variants;
  inView: boolean;
}
