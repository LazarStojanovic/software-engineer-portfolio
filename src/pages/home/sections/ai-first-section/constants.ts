import { Lightbulb, Sparkles, CheckCircle, Rocket, Zap, Clock, Palette } from 'lucide-react';

import type { WorkflowStep, Benefit } from './types';

/**
 * Workflow step icons mapping
 */
export const WORKFLOW_ICONS = {
  ideate: Lightbulb,
  generate: Sparkles,
  refine: CheckCircle,
  ship: Rocket,
} as const;

/**
 * Benefit icons mapping
 */
export const BENEFIT_ICONS = {
  velocity: Zap,
  quality: CheckCircle,
  focus: Clock,
  creativity: Palette,
} as const;

/**
 * Creates workflow steps from translation keys
 */
export const createWorkflowSteps = (t: (key: string) => string): WorkflowStep[] => [
  {
    icon: WORKFLOW_ICONS.ideate,
    title: t('aiFirst.steps.ideate.title'),
    description: t('aiFirst.steps.ideate.description'),
  },
  {
    icon: WORKFLOW_ICONS.generate,
    title: t('aiFirst.steps.generate.title'),
    description: t('aiFirst.steps.generate.description'),
  },
  {
    icon: WORKFLOW_ICONS.refine,
    title: t('aiFirst.steps.refine.title'),
    description: t('aiFirst.steps.refine.description'),
  },
  {
    icon: WORKFLOW_ICONS.ship,
    title: t('aiFirst.steps.ship.title'),
    description: t('aiFirst.steps.ship.description'),
  },
];

/**
 * Creates benefits from translation keys
 */
export const createBenefits = (t: (key: string) => string): Benefit[] => [
  {
    icon: BENEFIT_ICONS.velocity,
    title: t('aiFirst.benefits.velocity.title'),
    description: t('aiFirst.benefits.velocity.description'),
  },
  {
    icon: BENEFIT_ICONS.quality,
    title: t('aiFirst.benefits.quality.title'),
    description: t('aiFirst.benefits.quality.description'),
  },
  {
    icon: BENEFIT_ICONS.focus,
    title: t('aiFirst.benefits.focus.title'),
    description: t('aiFirst.benefits.focus.description'),
  },
  {
    icon: BENEFIT_ICONS.creativity,
    title: t('aiFirst.benefits.creativity.title'),
    description: t('aiFirst.benefits.creativity.description'),
  },
];
