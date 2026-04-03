import { screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import WorkflowStepCard from '../workflow-step-card.component';

expect.extend(toHaveNoViolations);

describe('WorkflowStepCard', () => {
  const mockStep = {
    icon: Mail,
    title: 'Step Title',
    description: 'Step description',
  };

  const mockStepVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders step title and description', () => {
    render(
      <WorkflowStepCard step={mockStep} index={0} stepVariants={mockStepVariants} isLast={false} />
    );
    expect(screen.getByText('Step Title')).toBeInTheDocument();
    expect(screen.getByText('Step description')).toBeInTheDocument();
  });

  it('renders step number', () => {
    render(
      <WorkflowStepCard step={mockStep} index={0} stepVariants={mockStepVariants} isLast={false} />
    );
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('renders icon', () => {
    const { container } = render(
      <WorkflowStepCard step={mockStep} index={0} stepVariants={mockStepVariants} isLast={false} />
    );
    const icon = container.querySelector('.lucide-mail');
    expect(icon).toBeInTheDocument();
  });

  it('renders arrow connector when not last', () => {
    const { container } = render(
      <WorkflowStepCard step={mockStep} index={0} stepVariants={mockStepVariants} isLast={false} />
    );
    const arrow = container.querySelector('.lucide-arrow-right');
    expect(arrow).toBeInTheDocument();
  });

  it('does not render arrow connector when last', () => {
    const { container } = render(
      <WorkflowStepCard step={mockStep} index={0} stepVariants={mockStepVariants} isLast={true} />
    );
    const arrow = container.querySelector('.lucide-arrow-right');
    expect(arrow).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <WorkflowStepCard step={mockStep} index={0} stepVariants={mockStepVariants} isLast={false} />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
