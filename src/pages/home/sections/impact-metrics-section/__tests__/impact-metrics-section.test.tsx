import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ImpactMetricsSection from '../impact-metrics-section.component';

expect.extend(toHaveNoViolations);

describe('ImpactMetricsSection', () => {
  it('renders impact metrics section', () => {
    render(<ImpactMetricsSection inView={true} />);
    const section = document.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  it('renders section header', () => {
    render(<ImpactMetricsSection inView={true} />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('renders metrics grid', () => {
    render(<ImpactMetricsSection inView={true} />);
    const grid = document.querySelector('.grid.grid-cols-2');
    expect(grid).toBeInTheDocument();
  });

  it('applies correct section classes', () => {
    const { container } = render(<ImpactMetricsSection inView={true} />);
    const section = container.querySelector('section');
    expect(section).toHaveClass('py-16', 'md:py-24', 'bg-muted/30');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ImpactMetricsSection inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
