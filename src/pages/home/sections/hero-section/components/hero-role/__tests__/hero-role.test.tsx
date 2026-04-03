import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import HeroRole from '../hero-role.component';

expect.extend(toHaveNoViolations);

describe('HeroRole', () => {
  it('renders the role text', () => {
    render(<HeroRole inView={true} role='Software Engineer' />);
    expect(screen.getByText('Software Engineer')).toBeInTheDocument();
  });

  it('renders animated underline when inView is true', () => {
    const { container } = render(<HeroRole inView={true} role='Engineer' />);
    const underline = container.querySelector('.bg-gradient-to-r');
    expect(underline).toBeInTheDocument();
  });

  it('applies gradient text styling', () => {
    render(<HeroRole inView={true} role='Engineer' />);
    const roleElement = screen.getByText('Engineer');
    expect(roleElement).toHaveClass('bg-gradient-to-r', 'bg-clip-text', 'text-transparent');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<HeroRole inView={true} role='Engineer' />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
