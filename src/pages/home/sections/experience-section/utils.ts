import type { Variants } from 'framer-motion';
import { timing, animationVariants } from '../../hooks/use-animation';

/**
 * Creates container variants for staggered timeline animations.
 */
export const createContainerVariants = (prefersReducedMotion: boolean): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: prefersReducedMotion ? 0 : 0.2,
      delayChildren: prefersReducedMotion ? 0 : 0.1,
    },
  },
});

/**
 * Creates milestone card animation variants.
 */
export const createMilestoneVariants = (prefersReducedMotion: boolean): Variants =>
  prefersReducedMotion
    ? animationVariants.fade
    : {
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: timing.slow,
          },
        },
      };
