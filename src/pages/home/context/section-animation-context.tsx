import React, { createContext, useContext, useMemo } from 'react';
import type { Variants, Transition } from 'framer-motion';

import { useAnimation } from '../hooks/use-animation';

interface SectionAnimationContextValue {
  animationVariants: Variants;
  transition: Transition;
  prefersReducedMotion: boolean;
}

const SectionAnimationContext = createContext<SectionAnimationContextValue | undefined>(undefined);

interface SectionAnimationProviderProps {
  children: React.ReactNode;
}

/**
 * Provider component that supplies animation-related values to all section components.
 * This eliminates prop drilling of animationVariants, transition, and prefersReducedMotion.
 */
export const SectionAnimationProvider: React.FC<SectionAnimationProviderProps> = ({ children }) => {
  const { animationVariants, transition, prefersReducedMotion } = useAnimation();

  const value = useMemo(
    () => ({
      animationVariants,
      transition,
      prefersReducedMotion,
    }),
    [animationVariants, transition, prefersReducedMotion]
  );

  return (
    <SectionAnimationContext.Provider value={value}>{children}</SectionAnimationContext.Provider>
  );
};

/**
 * Hook to access section animation context values.
 * Must be used within a SectionAnimationProvider.
 *
 * @returns Object containing animationVariants, transition, and prefersReducedMotion
 * @throws Error if used outside of SectionAnimationProvider
 */
export const useSectionAnimation = (): SectionAnimationContextValue => {
  const context = useContext(SectionAnimationContext);

  if (context === undefined) {
    throw new Error('useSectionAnimation must be used within a SectionAnimationProvider');
  }

  return context;
};
