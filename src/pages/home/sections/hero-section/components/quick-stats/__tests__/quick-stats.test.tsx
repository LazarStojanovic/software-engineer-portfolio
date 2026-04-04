import { screen } from '@testing-library/react';
import { Mail, Briefcase } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import QuickStats from '../quick-stats.component';

expect.extend(toHaveNoViolations);

describe('QuickStats', () => {
  const mockStats = [
    {
      icon: Mail,
      value: '6+',
      label: 'Years',
    },
    {
      icon: Briefcase,
      value: '10+',
      label: 'Projects',
    },
  ];

  it('renders all stats', () => {
    render(<QuickStats stats={mockStats} inView={true} />);
    expect(screen.getByText('6+')).toBeInTheDocument();
    expect(screen.getByText('Years')).toBeInTheDocument();
    expect(screen.getByText('10+')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
  });

  it('renders correct number of stat items', () => {
    render(<QuickStats stats={mockStats} inView={true} />);
    const statValues = screen.getAllByText(/\d+\+/);
    expect(statValues).toHaveLength(2);
  });

  it('applies correct styling classes', () => {
    const { container } = render(<QuickStats stats={mockStats} inView={true} />);
    const containerElement = container.firstChild as HTMLElement;
    expect(containerElement).toHaveClass('flex', 'flex-wrap', 'gap-4');
  });

  it('renders empty when stats array is empty', () => {
    const { container } = render(<QuickStats stats={[]} inView={true} />);
    expect(container.firstChild).toBeInTheDocument();
    expect(screen.queryByText(/\d+\+/)).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<QuickStats stats={mockStats} inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
