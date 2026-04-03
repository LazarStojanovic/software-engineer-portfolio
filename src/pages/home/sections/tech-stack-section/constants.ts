import type { TFunction } from 'i18next';

import type { ExtendedTechCategory } from './types';

/**
 * Creates the tech categories array with translated content.
 */
export const createTechCategories = (t: TFunction): ExtendedTechCategory[] => [
  {
    name: t('techStack.frontend.title'),
    technologies: t('techStack.frontend.technologies').split(', '),
  },
  {
    name: t('techStack.styling.title'),
    technologies: t('techStack.styling.technologies').split(', '),
  },
  {
    name: t('techStack.tooling.title'),
    technologies: t('techStack.tooling.technologies').split(', '),
  },
  {
    name: t('techStack.ai.title'),
    technologies: t('techStack.ai.technologies').split(', '),
    isAI: true,
  },
];
