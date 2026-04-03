import type { TFunction } from 'i18next';
import {
  Calendar,
  Briefcase,
  Users,
  Building2,
  Heart,
  Landmark,
  Radio,
  Wallet,
} from 'lucide-react';

import type { Metric, Industry } from './types';

/**
 * Creates the metrics array with translated content.
 */
export const createMetrics = (t: TFunction): Metric[] => [
  {
    icon: Calendar,
    value: 5,
    suffix: '+',
    label: t('impactMetrics.years'),
    color: 'bg-primary/10',
  },
  {
    icon: Briefcase,
    value: 11,
    label: t('impactMetrics.projects'),
    color: 'bg-accent-500/10',
  },
  {
    icon: Users,
    value: 8,
    label: t('impactMetrics.teamLed'),
    color: 'bg-primary/10',
  },
  {
    icon: Building2,
    value: 4,
    label: t('impactMetrics.industries'),
    color: 'bg-accent-500/10',
  },
];

/**
 * Creates the industries array with translated content.
 */
export const createIndustries = (t: TFunction): Industry[] => [
  { icon: Heart, name: t('impactMetrics.industryList.healthcare') },
  { icon: Wallet, name: t('impactMetrics.industryList.fintech') },
  { icon: Radio, name: t('impactMetrics.industryList.telecom') },
  { icon: Landmark, name: t('impactMetrics.industryList.government') },
];
