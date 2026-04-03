import { screen } from '@testing-library/react';
import { Mail, Briefcase } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import WorkflowSteps from '../workflow-steps.component';

expect.extend(toHaveNoViolations);

describe('WorkflowSteps', () => {
  const mockSteps = [
    { icon: Mail, title: 'Step 1', description: 'Description 1' },
    { icon: Briefcase, title: 'Step 2', description: 'Description 2' },
  ];

  const mockContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockStepVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders all workflow steps', () => {
    render(
      <WorkflowSteps
        workflowSteps={mockSteps}
        containerVariants={mockContainerVariants}
        stepVariants={mockStepVariants}
        inView={true}
      />
    );
    expect(screen.getByText('Step 1')).toBeInTheDocument();
    expect(screen.getByText('Step 2')).toBeInTheDocument();
  });

  it('renders connecting line on desktop', () => {
    const { container } = render(
      <WorkflowSteps
        workflowSteps={mockSteps}
        containerVariants={mockContainerVariants}
        stepVariants={mockStepVariants}
        inView={true}
      />
    );
    const connectingLine = container.querySelector('.bg-gradient-to-r');
    expect(connectingLine).toBeInTheDocument();
  });

  it('applies correct grid classes', () => {
    const { container } = render(
      <WorkflowSteps
        workflowSteps={mockSteps}
        containerVariants={mockContainerVariants}
        stepVariants={mockStepVariants}
        inView={true}
      />
    );
    const grid = container.querySelector('.grid');
    expect(grid).toHaveClass('grid-cols-1', 'md:grid-cols-4');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <WorkflowSteps
        workflowSteps={mockSteps}
        containerVariants={mockContainerVariants}
        stepVariants={mockStepVariants}
        inView={true}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
