import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { Variants } from 'framer-motion';

import { render } from '@/pages/home/__tests__/test-helpers';
import TechCategoriesGrid from '../tech-categories-grid.component';

expect.extend(toHaveNoViolations);

describe('TechCategoriesGrid', () => {
  const mockCategories = [
    { name: 'Frontend', technologies: ['React'], isAI: false },
    { name: 'Backend', technologies: ['Node'], isAI: false },
  ];

  const mockContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockCategoryVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const mockBadgeVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  it('renders all categories', () => {
    render(
      <TechCategoriesGrid
        categories={mockCategories}
        containerVariants={mockContainerVariants}
        categoryVariants={mockCategoryVariants}
        badgeVariants={mockBadgeVariants}
        inView={true}
      />
    );
    expect(screen.getByText('Frontend')).toBeInTheDocument();
    expect(screen.getByText('Backend')).toBeInTheDocument();
  });

  it('applies correct grid classes', () => {
    const { container } = render(
      <TechCategoriesGrid
        categories={mockCategories}
        containerVariants={mockContainerVariants}
        categoryVariants={mockCategoryVariants}
        badgeVariants={mockBadgeVariants}
        inView={true}
      />
    );
    const grid = container.querySelector('.grid');
    expect(grid).toHaveClass('grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-4');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <TechCategoriesGrid
        categories={mockCategories}
        containerVariants={mockContainerVariants}
        categoryVariants={mockCategoryVariants}
        badgeVariants={mockBadgeVariants}
        inView={true}
      />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
