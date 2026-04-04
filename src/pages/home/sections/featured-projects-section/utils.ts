import type { TFunction } from 'i18next';

import { AI_FIRST_PROJECT_IDS } from './constants';

/**
 * Gets the translated title for a project.
 */
export const getTranslatedTitle = (t: TFunction, projectId: string): string =>
  t(`projects.caseStudies.${projectId}.title`);

export const getTranslatedRole = (t: TFunction, projectId: string): string =>
  t(`projects.caseStudies.${projectId}.role`);

/**
 * Gets the translated problem description for a project (first sentence only).
 */
export const getTranslatedProblem = (t: TFunction, projectId: string): string => {
  const problem = t(`projects.caseStudies.${projectId}.problem`);
  // Return first sentence for preview
  return problem.split('.')[0] + '.';
};

/**
 * Checks if a project uses AI-first development approach.
 */
export const isAIFirstProject = (projectId: string): boolean =>
  AI_FIRST_PROJECT_IDS.includes(projectId);
