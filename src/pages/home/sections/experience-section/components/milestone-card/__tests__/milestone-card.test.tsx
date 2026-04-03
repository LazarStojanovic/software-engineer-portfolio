import { screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import MilestoneCard from '../milestone-card.component';

expect.extend(toHaveNoViolations);

describe('MilestoneCard', () => {
  const mockMilestone = {
    icon: Mail,
    year: '2023',
    title: 'Test Milestone',
    description: 'Test description',
    highlight: false,
  };

  const mockVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockT = jest.fn((key: string) => {
    const translations: Record<string, string> = {
      'careerJourney.current': 'Current',
    };
    return translations[key] || key;
  });

  it('renders milestone title and description', () => {
    render(
      <MilestoneCard
        milestone={mockMilestone}
        variants={mockVariants}
        isMobile={false}
        isLast={false}
        t={mockT}
      />
    );
    expect(screen.getByText('Test Milestone')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('renders year', () => {
    render(
      <MilestoneCard
        milestone={mockMilestone}
        variants={mockVariants}
        isMobile={false}
        isLast={false}
        t={mockT}
      />
    );
    expect(screen.getByText('2023')).toBeInTheDocument();
  });

  it('renders current badge when highlighted', () => {
    const highlightedMilestone = { ...mockMilestone, highlight: true };
    render(
      <MilestoneCard
        milestone={highlightedMilestone}
        variants={mockVariants}
        isMobile={false}
        isLast={false}
        t={mockT}
      />
    );
    expect(screen.getByText('Current')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <MilestoneCard
        milestone={mockMilestone}
        variants={mockVariants}
        isMobile={false}
        isLast={false}
        t={mockT}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
