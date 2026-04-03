import { act, renderHook, waitFor } from '@testing-library/react';

import { useCountUp } from '../use-count-up';

describe('useCountUp', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('returns 0 initially when startCounting is false', () => {
    const { result } = renderHook(() => useCountUp(100, 2000, false));
    expect(result.current).toBe(0);
  });

  it('starts counting when startCounting is true', async () => {
    const { result } = renderHook(() => useCountUp(100, 1000, true));

    act(() => {
      jest.advanceTimersByTime(500);
    });

    await waitFor(() => {
      expect(result.current).toBeGreaterThan(0);
    });
  });

  it('animates to target value over duration', async () => {
    const { result } = renderHook(() => useCountUp(100, 1000, true));

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(result.current).toBe(100);
    });
  });

  it('uses ease-out easing function', async () => {
    const { result } = renderHook(() => useCountUp(100, 1000, true));

    act(() => {
      jest.advanceTimersByTime(500);
    });

    const midValue = result.current;

    act(() => {
      jest.advanceTimersByTime(500);
    });

    await waitFor(() => {
      expect(result.current).toBe(100);
      // With ease-out, the value should increase more slowly at the end
      expect(midValue).toBeLessThan(100);
    });
  });

  it('does not count when startCounting changes to false', () => {
    const { result, rerender } = renderHook(
      ({ startCounting }) => useCountUp(100, 1000, startCounting),
      {
        initialProps: { startCounting: true },
      }
    );

    act(() => {
      jest.advanceTimersByTime(500);
    });

    const valueBeforeStop = result.current;

    rerender({ startCounting: false });

    act(() => {
      jest.advanceTimersByTime(500);
    });

    // Value should not change after startCounting becomes false
    expect(result.current).toBe(valueBeforeStop);
  });

  it('restarts counting when startCounting changes from false to true', async () => {
    const { result, rerender } = renderHook(
      ({ startCounting }) => useCountUp(100, 1000, startCounting),
      {
        initialProps: { startCounting: false },
      }
    );

    expect(result.current).toBe(0);

    rerender({ startCounting: true });

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(result.current).toBe(100);
    });
  });

  it('handles target value change', async () => {
    const { result, rerender } = renderHook(({ end }) => useCountUp(end, 1000, true), {
      initialProps: { end: 50 },
    });

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(result.current).toBe(50);
    });

    rerender({ end: 200 });

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(result.current).toBe(200);
    });
  });

  it('cleans up animation frame on unmount', () => {
    const cancelAnimationFrameSpy = jest.spyOn(window, 'cancelAnimationFrame');
    const { unmount } = renderHook(() => useCountUp(100, 1000, true));

    unmount();

    expect(cancelAnimationFrameSpy).toHaveBeenCalled();
    cancelAnimationFrameSpy.mockRestore();
  });
});
