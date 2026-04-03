import type { Variants } from 'framer-motion';
import type { ExtendedTechCategory } from '../../types';

export interface TechCategoryCardProps {
  category: ExtendedTechCategory;
  categoryVariants: Variants;
  badgeVariants: Variants;
  containerVariants: Variants;
}
