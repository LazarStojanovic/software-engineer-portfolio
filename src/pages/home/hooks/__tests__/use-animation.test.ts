import { renderHook } from '@testing-library/react';

import { useAnimation, usePrefersReducedMotion, useSectionInView } from '../use-animation';

describe('useAnimation', () => {
  it('returns animation configuration with default values', () => {
    const { result } = renderHook(() => useAnimation());

    expect(result.current).toHaveProperty('animationVariants');
    expect(result.current).toHaveProperty('transition');
    expect(result.current).toHaveProperty('prefersReducedMotion');
    expect(result.current).toHaveProperty('useSectionInView');
    expect(result.current).toHaveProperty('timing');
    expect(result.current).toHaveProperty('easing');
    expect(result.current).toHaveProperty('variants');
    expect(result.current).toHaveProperty('sectionAnimations');
  });

  it('returns animation variants with hidden and visible states', () => {
    const { result } = renderHook(() => useAnimation());

    expect(result.current.animationVariants).toHaveProperty('hidden');
    expect(result.current.animationVariants).toHaveProperty('visible');
  });

  it('returns transition configuration', () => {
    const { result } = renderHook(() => useAnimation());

    expect(result.current.transition).toHaveProperty('duration');
    expect(result.current.transition).toHaveProperty('ease');
  });

  it('provides timing constants', () => {
    const { result } = renderHook(() => useAnimation());

    expect(result.current.timing).toHaveProperty('fast');
    expect(result.current.timing).toHaveProperty('normal');
    expect(result.current.timing).toHaveProperty('slow');
    expect(result.current.timing).toHaveProperty('content');
    expect(result.current.timing).toHaveProperty('stagger');
  });

  it('provides easing constants', () => {
    const { result } = renderHook(() => useAnimation());

    expect(result.current.easing).toHaveProperty('default');
    expect(result.current.easing).toHaveProperty('smooth');
    expect(result.current.easing).toHaveProperty('bounce');
    expect(result.current.easing).toHaveProperty('decelerate');
    expect(result.current.easing).toHaveProperty('accelerate');
  });

  it('provides section-specific animations', () => {
    const { result } = renderHook(() => useAnimation());

    expect(result.current.sectionAnimations).toHaveProperty('hero');
    expect(result.current.sectionAnimations).toHaveProperty('projects');
    expect(result.current.sectionAnimations).toHaveProperty('experience');
    expect(result.current.sectionAnimations).toHaveProperty('techStack');
    expect(result.current.sectionAnimations).toHaveProperty('contact');
  });
});

describe('usePrefersReducedMotion', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });
  });

  it('returns a boolean value', () => {
    // The hook checks for window existence internally and returns a boolean
    const { result } = renderHook(() => usePrefersReducedMotion());
    expect(typeof result.current).toBe('boolean');
  });

  it('returns false when prefers-reduced-motion is not set', () => {
    (window.matchMedia as jest.Mock).mockReturnValue({
      matches: false,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    });

    const { result } = renderHook(() => usePrefersReducedMotion());
    expect(result.current).toBe(false);
  });

  it('returns true when prefers-reduced-motion is set', () => {
    (window.matchMedia as jest.Mock).mockReturnValue({
      matches: true,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    });

    const { result } = renderHook(() => usePrefersReducedMotion());
    expect(result.current).toBe(true);
  });
});

describe('useSectionInView', () => {
  it('returns ref and inView state', () => {
    const { result } = renderHook(() => useSectionInView());

    expect(result.current).toHaveProperty('ref');
    expect(result.current).toHaveProperty('inView');
    expect(result.current.inView).toBe(false);
  });

  it('accepts custom margin option', () => {
    const { result } = renderHook(() => useSectionInView('-50px'));

    expect(result.current).toHaveProperty('ref');
    expect(result.current).toHaveProperty('inView');
  });

  it('uses default margin when not provided', () => {
    const { result } = renderHook(() => useSectionInView());

    expect(result.current).toHaveProperty('ref');
    expect(result.current).toHaveProperty('inView');
  });
});
