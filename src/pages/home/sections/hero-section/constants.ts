import { Calendar, Briefcase, Users } from 'lucide-react';

import type { QuickStat } from './types';

/**
 * Creates the quick stats array for the hero section.
 */
export const createQuickStats = (): QuickStat[] => [
  { icon: Calendar, value: '5+', label: 'Years' },
  { icon: Briefcase, value: '11+', label: 'Projects' },
  { icon: Users, value: '8', label: 'Team Led' },
];
