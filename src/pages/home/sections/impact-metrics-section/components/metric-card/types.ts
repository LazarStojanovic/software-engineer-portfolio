import type { Metric } from '../../types';

export interface MetricCardProps {
  metric: Metric;
  index: number;
  startCounting: boolean;
}
