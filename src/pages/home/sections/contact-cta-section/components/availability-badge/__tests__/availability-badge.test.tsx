import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import AvailabilityBadge from '../availability-badge.component';

expect.extend(toHaveNoViolations);

describe('AvailabilityBadge', () => {
  it('renders status text', () => {
    render(<AvailabilityBadge inView={true} status='Available for hire' />);
    expect(screen.getByText('Available for hire')).toBeInTheDocument();
  });

  it('renders animated indicator dot', () => {
    const { container } = render(<AvailabilityBadge inView={true} status='Available' />);
    const dot = container.querySelector('.rounded-full.bg-accent-500');
    expect(dot).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<AvailabilityBadge inView={true} status='Available' />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
