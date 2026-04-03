import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import TechCategoryCard from '../tech-category-card.component';

expect.extend(toHaveNoViolations);

describe('TechCategoryCard', () => {
  const mockCategory = {
    name: 'Frontend',
    technologies: ['React', 'TypeScript'],
    isAI: false,
  };

  const mockCategoryVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockBadgeVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders category name', () => {
    render(
      <TechCategoryCard
        category={mockCategory}
        categoryVariants={mockCategoryVariants}
        badgeVariants={mockBadgeVariants}
        containerVariants={mockContainerVariants}
      />
    );
    expect(screen.getByText('Frontend')).toBeInTheDocument();
  });

  it('renders all technologies', () => {
    render(
      <TechCategoryCard
        category={mockCategory}
        categoryVariants={mockCategoryVariants}
        badgeVariants={mockBadgeVariants}
        containerVariants={mockContainerVariants}
      />
    );
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <TechCategoryCard
        category={mockCategory}
        categoryVariants={mockCategoryVariants}
        badgeVariants={mockBadgeVariants}
        containerVariants={mockContainerVariants}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
