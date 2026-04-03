import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import AIFirstBadge from '../ai-first-badge.component';

expect.extend(toHaveNoViolations);

describe('AIFirstBadge', () => {
  it('renders label text', () => {
    render(<AIFirstBadge label='AI-Powered' />);
    expect(screen.getByText('AI-Powered')).toBeInTheDocument();
  });

  it('renders sparkles icon', () => {
    const { container } = render(<AIFirstBadge label='AI-Powered' />);
    const icon = container.querySelector('.lucide-sparkles');
    expect(icon).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<AIFirstBadge label='AI-Powered' className='mt-4' />);
    const badge = container.firstChild as HTMLElement;
    expect(badge).toHaveClass('mt-4');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<AIFirstBadge label='AI-Powered' />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
