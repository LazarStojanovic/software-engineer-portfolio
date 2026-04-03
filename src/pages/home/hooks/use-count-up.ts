import { useState, useEffect } from 'react';

/**
 * Hook that animates a number from 0 to a target value
 * @param end - The target value to count up to
 * @param duration - Animation duration in milliseconds (default: 2000)
 * @param startCounting - Whether to start the counting animation
 * @returns The current count value
 */
export const useCountUp = (
  end: number,
  duration: number = 2000,
  startCounting: boolean = false
): number => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number): void => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, startCounting]);

  return count;
};
