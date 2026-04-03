import { screen } from '@testing-library/react';
import { Mail, Briefcase } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import BenefitsGrid from '../benefits-grid.component';

expect.extend(toHaveNoViolations);

describe('BenefitsGrid', () => {
  const mockBenefits = [
    { icon: Mail, title: 'Benefit 1', description: 'Description 1' },
    { icon: Briefcase, title: 'Benefit 2', description: 'Description 2' },
  ];

  const mockContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockStepVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders all benefits', () => {
    render(
      <BenefitsGrid
        benefits={mockBenefits}
        containerVariants={mockContainerVariants}
        stepVariants={mockStepVariants}
        inView={true}
      />
    );
    expect(screen.getByText('Benefit 1')).toBeInTheDocument();
    expect(screen.getByText('Benefit 2')).toBeInTheDocument();
  });

  it('applies correct grid classes', () => {
    const { container } = render(
      <BenefitsGrid
        benefits={mockBenefits}
        containerVariants={mockContainerVariants}
        stepVariants={mockStepVariants}
        inView={true}
      />
    );
    const grid = container.querySelector('.grid');
    expect(grid).toHaveClass('md:grid-cols-2', 'lg:grid-cols-4');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <BenefitsGrid
        benefits={mockBenefits}
        containerVariants={mockContainerVariants}
        stepVariants={mockStepVariants}
        inView={true}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
