import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import StatusBadge from '../status-badge.component';

expect.extend(toHaveNoViolations);

describe('StatusBadge', () => {
  it('renders the status text', () => {
    render(<StatusBadge status='Available for hire' />);
    expect(screen.getByText('Available for hire')).toBeInTheDocument();
  });

  it('renders animated ping indicator', () => {
    const { container } = render(<StatusBadge status='Available' />);
    const pingElement = container.querySelector('.animate-ping');
    expect(pingElement).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    render(<StatusBadge status='Available' />);
    const badge = screen.getByText('Available').closest('div');
    expect(badge).toHaveClass('inline-flex', 'items-center', 'gap-2');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<StatusBadge status='Available' />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
