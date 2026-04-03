import type { Variants } from 'framer-motion';
import type { ExtendedTechCategory } from '../../types';

export interface TechCategoriesGridProps {
  categories: ExtendedTechCategory[];
  containerVariants: Variants;
  categoryVariants: Variants;
  badgeVariants: Variants;
  inView: boolean;
}
