import { screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import QuickStat from '../quick-stat.component';

expect.extend(toHaveNoViolations);

describe('QuickStat', () => {
  const mockStat = {
    icon: Mail,
    value: '5+',
    label: 'Years',
  };

  it('renders stat value and label', () => {
    render(<QuickStat stat={mockStat} index={0} inView={true} />);
    expect(screen.getByText('5+')).toBeInTheDocument();
    expect(screen.getByText('Years')).toBeInTheDocument();
  });

  it('renders icon', () => {
    const { container } = render(<QuickStat stat={mockStat} index={0} inView={true} />);
    const icon = container.querySelector('.lucide-mail');
    expect(icon).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    render(<QuickStat stat={mockStat} index={0} inView={true} />);
    const statElement = screen.getByText('5+');
    const flexContainer = statElement.closest('.flex.items-center');
    expect(flexContainer).toBeInTheDocument();
    expect(flexContainer).toHaveClass('flex', 'items-center', 'gap-3');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<QuickStat stat={mockStat} index={0} inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
