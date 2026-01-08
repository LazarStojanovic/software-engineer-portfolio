import { timing, easing, animationVariants } from '../../hooks/use-animation';

import type { Variants } from 'framer-motion';

/**
 * Creates container variants for staggered animations
 */
export const createContainerVariants = (prefersReducedMotion: boolean): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: prefersReducedMotion ? 0 : 0.15,
      delayChildren: prefersReducedMotion ? 0 : 0.2,
    },
  },
});

/**
 * Creates step/item variants for animations
 */
export const createStepVariants = (prefersReducedMotion: boolean): Variants =>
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
