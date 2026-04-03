/**
 * Base props interface for all home page sections.
 * Animation-related props (animationVariants, transition, prefersReducedMotion)
 * are now provided via SectionAnimationContext to eliminate prop drilling.
 */
export interface BaseSectionProps {
  inView: boolean;
}
