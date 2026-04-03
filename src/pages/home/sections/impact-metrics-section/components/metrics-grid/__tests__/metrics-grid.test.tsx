import { screen } from '@testing-library/react';
import { Mail, Briefcase } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import MetricsGrid from '../metrics-grid.component';

expect.extend(toHaveNoViolations);

describe('MetricsGrid', () => {
  const mockMetrics = [
    { icon: Mail, value: 100, label: 'Metric 1', suffix: '+', color: 'bg-primary/10' },
    { icon: Briefcase, value: 200, label: 'Metric 2', suffix: '%', color: 'bg-accent-500/10' },
  ];

  const mockContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders all metrics', () => {
    render(
      <MetricsGrid
        metrics={mockMetrics}
        containerVariants={mockContainerVariants}
        inView={true}
        startCounting={true}
      />
    );
    expect(screen.getByText('Metric 1')).toBeInTheDocument();
    expect(screen.getByText('Metric 2')).toBeInTheDocument();
  });

  it('applies correct grid classes', () => {
    const { container } = render(
      <MetricsGrid
        metrics={mockMetrics}
        containerVariants={mockContainerVariants}
        inView={true}
        startCounting={true}
      />
    );
    const grid = container.querySelector('.grid');
    expect(grid).toHaveClass('grid-cols-2', 'md:grid-cols-4');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <MetricsGrid
        metrics={mockMetrics}
        containerVariants={mockContainerVariants}
        inView={true}
        startCounting={true}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
