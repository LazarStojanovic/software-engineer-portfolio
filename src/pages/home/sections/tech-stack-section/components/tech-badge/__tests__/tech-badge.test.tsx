import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import TechBadge from '../tech-badge.component';

expect.extend(toHaveNoViolations);

describe('TechBadge', () => {
  const mockVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders tech name', () => {
    render(<TechBadge tech='React' isAI={false} variants={mockVariants} />);
    expect(screen.getByText('React')).toBeInTheDocument();
  });

  it('applies AI styling when isAI is true', () => {
    render(<TechBadge tech='ChatGPT' isAI={true} variants={mockVariants} />);
    const badge = screen.getByText('ChatGPT');
    expect(badge).toHaveClass('bg-primary/20', 'text-primary');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<TechBadge tech='React' isAI={false} variants={mockVariants} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
