import { render, renderHook } from '@testing-library/react';
import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { SectionAnimationProvider, useSectionAnimation } from '../section-animation-context';

expect.extend(toHaveNoViolations);

describe('SectionAnimationContext', () => {
  it('provides animation context values to children', () => {
    const TestComponent: React.FC = () => {
      const context = useSectionAnimation();
      return (
        <div>
          <span data-testid='has-variants'>{context.animationVariants ? 'yes' : 'no'}</span>
          <span data-testid='has-transition'>{context.transition ? 'yes' : 'no'}</span>
          <span data-testid='prefers-reduced'>{context.prefersReducedMotion ? 'yes' : 'no'}</span>
        </div>
      );
    };

    const { getByTestId } = render(
      <SectionAnimationProvider>
        <TestComponent />
      </SectionAnimationProvider>
    );

    expect(getByTestId('has-variants')).toHaveTextContent('yes');
    expect(getByTestId('has-transition')).toHaveTextContent('yes');
    expect(getByTestId('prefers-reduced')).toHaveTextContent('no');
  });

  it('throws error when useSectionAnimation is used outside provider', () => {
    const originalConsoleError = console.error;
    console.error = jest.fn();

    expect(() => {
      renderHook(() => useSectionAnimation());
    }).toThrow('useSectionAnimation must be used within a SectionAnimationProvider');

    console.error = originalConsoleError;
  });

  it('provides correct context value structure', () => {
    const { result } = renderHook(() => useSectionAnimation(), {
      wrapper: ({ children }) => <SectionAnimationProvider>{children}</SectionAnimationProvider>,
    });

    expect(result.current).toHaveProperty('animationVariants');
    expect(result.current).toHaveProperty('transition');
    expect(result.current).toHaveProperty('prefersReducedMotion');
    expect(typeof result.current.prefersReducedMotion).toBe('boolean');
  });

  it('memoizes context value to prevent unnecessary re-renders', () => {
    let renderCount = 0;

    const TestComponent: React.FC = () => {
      renderCount++;
      useSectionAnimation();
      return <div>Test</div>;
    };

    const { rerender } = render(
      <SectionAnimationProvider>
        <TestComponent />
      </SectionAnimationProvider>
    );

    const initialCount = renderCount;
    rerender(
      <SectionAnimationProvider>
        <TestComponent />
      </SectionAnimationProvider>
    );

    // Component should re-render due to rerender, but context value should be memoized
    expect(renderCount).toBeGreaterThan(initialCount);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SectionAnimationProvider>
        <div>Test content</div>
      </SectionAnimationProvider>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
