import { screen } from '@testing-library/react';
import { Mail, Briefcase } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import type { TFunction } from 'i18next';

import { render } from '@/pages/home/__tests__/test-helpers';
import Timeline from '../timeline.component';

expect.extend(toHaveNoViolations);

describe('Timeline', () => {
  const mockMilestones = [
    { icon: Mail, year: '2023', title: 'Milestone 1', description: 'Desc 1', highlight: false },
    { icon: Briefcase, year: '2024', title: 'Milestone 2', description: 'Desc 2', highlight: true },
  ];

  const mockContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockMilestoneVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockT = jest.fn((key: string) => key) as unknown as TFunction;

  it('renders all milestones', () => {
    render(
      <Timeline
        milestones={mockMilestones}
        containerVariants={mockContainerVariants}
        milestoneVariants={mockMilestoneVariants}
        inView={true}
        t={mockT}
      />
    );
    // Timeline renders both desktop and mobile versions, so use getAllByText
    const milestone1Elements = screen.getAllByText('Milestone 1');
    const milestone2Elements = screen.getAllByText('Milestone 2');
    expect(milestone1Elements.length).toBeGreaterThan(0);
    expect(milestone2Elements.length).toBeGreaterThan(0);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <Timeline
        milestones={mockMilestones}
        containerVariants={mockContainerVariants}
        milestoneVariants={mockMilestoneVariants}
        inView={true}
        t={mockT}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
