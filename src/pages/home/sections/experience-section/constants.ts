import type { CareerMilestone } from './types';
import type { TFunction } from 'i18next';
import { Code, Users, Sparkles } from 'lucide-react';

/**
 * Creates the career milestones array with translated content.
 */
export const createMilestones = (t: TFunction): CareerMilestone[] => [
  {
    year: '2020',
    title: t('careerJourney.milestones.developer.title'),
    icon: Code,
    description: t('careerJourney.milestones.developer.description'),
  },
  {
    year: '2022',
    title: t('careerJourney.milestones.lead.title'),
    icon: Users,
    description: t('careerJourney.milestones.lead.description'),
  },
  {
    year: '2025',
    title: t('careerJourney.milestones.aifirst.title'),
    icon: Sparkles,
    description: t('careerJourney.milestones.aifirst.description'),
    highlight: true,
  },
];
