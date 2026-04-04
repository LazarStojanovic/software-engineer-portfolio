import type { TFunction } from 'i18next';

import type { ExperienceHighlight } from '@/types';

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

export const getExperienceRole = (t: TFunction, id: string): string =>
  t(`experience.items.${id}.role`);

export const getExperiencePeriod = (t: TFunction, id: string): string =>
  t(`experience.items.${id}.period`);

export const getExperienceLocation = (t: TFunction, id: string): string =>
  t(`experience.items.${id}.location`);

export const getExperienceTeamContext = (t: TFunction, id: string): string =>
  t(`experience.items.${id}.teamContext`);

export const getExperienceDescription = (t: TFunction, id: string): string =>
  t(`experience.items.${id}.description`);

export const getExperienceAchievements = (t: TFunction, id: string): string[] => {
  const raw = t(`experience.items.${id}.achievements`, { returnObjects: true });
  return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : [];
};

export const getExperienceHighlights = (t: TFunction, id: string): ExperienceHighlight[] => {
  const raw = t(`experience.items.${id}.highlights`, { returnObjects: true });
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isRecord)
    .map(h => ({
      metric: typeof h.metric === 'string' ? h.metric : '',
      value: typeof h.value === 'string' ? h.value : '',
      icon: typeof h.icon === 'string' ? h.icon : 'CheckCircle',
    }))
    .filter(h => h.metric.length > 0 && h.value.length > 0);
};
