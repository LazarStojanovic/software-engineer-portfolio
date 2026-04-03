import { screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import MetricCard from '../metric-card.component';

expect.extend(toHaveNoViolations);

describe('MetricCard', () => {
  const mockMetric = {
    icon: Mail,
    value: 100,
    label: 'Test Metric',
    suffix: '+',
    color: 'bg-primary/10',
  };

  it('renders metric label', () => {
    render(<MetricCard metric={mockMetric} index={0} startCounting={true} />);
    expect(screen.getByText('Test Metric')).toBeInTheDocument();
  });

  it('renders icon', () => {
    const { container } = render(<MetricCard metric={mockMetric} index={0} startCounting={true} />);
    const icon = container.querySelector('.lucide-mail');
    expect(icon).toBeInTheDocument();
  });

  it('renders suffix when provided', () => {
    render(<MetricCard metric={mockMetric} index={0} startCounting={true} />);
    expect(screen.getByText('+')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<MetricCard metric={mockMetric} index={0} startCounting={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
