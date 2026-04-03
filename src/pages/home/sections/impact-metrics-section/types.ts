import type { BaseSectionProps } from '../../types';

export type ImpactMetricsSectionProps = BaseSectionProps;

export interface Metric {
  icon: React.ElementType;
  value: number;
  suffix?: string;
  label: string;
  color: string;
}

export interface Industry {
  icon: React.ElementType;
  name: string;
}
