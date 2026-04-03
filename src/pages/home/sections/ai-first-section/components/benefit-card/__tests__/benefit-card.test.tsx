import { screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import BenefitCard from '../benefit-card.component';

expect.extend(toHaveNoViolations);

describe('BenefitCard', () => {
  const mockBenefit = {
    icon: Mail,
    title: 'Test Benefit',
    description: 'Test description',
  };

  const mockStepVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders benefit title and description', () => {
    render(<BenefitCard benefit={mockBenefit} stepVariants={mockStepVariants} />);
    expect(screen.getByText('Test Benefit')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('renders icon', () => {
    const { container } = render(
      <BenefitCard benefit={mockBenefit} stepVariants={mockStepVariants} />
    );
    const icon = container.querySelector('.lucide-mail');
    expect(icon).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    render(<BenefitCard benefit={mockBenefit} stepVariants={mockStepVariants} />);
    const card = screen.getByText('Test Benefit').closest('div');
    expect(card).toHaveClass('bg-muted/50', 'border', 'rounded-xl');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <BenefitCard benefit={mockBenefit} stepVariants={mockStepVariants} />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
