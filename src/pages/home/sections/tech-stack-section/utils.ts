import type { Variants } from 'framer-motion';
import { timing, easing, animationVariants } from '../../hooks/use-animation';

/**
 * Creates container variants for staggered category animations.
 */
export const createContainerVariants = (prefersReducedMotion: boolean): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: prefersReducedMotion ? 0 : 0.15,
      delayChildren: prefersReducedMotion ? 0 : 0.1,
    },
  },
});

/**
 * Creates category card animation variants.
 */
export const createCategoryVariants = (prefersReducedMotion: boolean): Variants =>
  prefersReducedMotion
    ? animationVariants.fade
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: timing.slow,
            ease: easing.decelerate,
          },
        },
      };

/**
 * Creates badge pop animation variants.
 */
export const createBadgeVariants = (prefersReducedMotion: boolean): Variants =>
  prefersReducedMotion
    ? animationVariants.fade
    : {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
          opacity: 1,
          scale: 1,
          transition: {
            duration: timing.fast,
            ease: easing.bounce,
          },
        },
      };
