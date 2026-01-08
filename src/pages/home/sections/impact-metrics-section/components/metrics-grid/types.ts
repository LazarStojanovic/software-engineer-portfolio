import type { Variants } from 'framer-motion';
import type { Metric } from '../../types';

export interface MetricsGridProps {
  metrics: Metric[];
  containerVariants: Variants;
  inView: boolean;
  startCounting: boolean;
}
