import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import FeaturedProjectCard from '../featured-project-card.component';

expect.extend(toHaveNoViolations);

describe('FeaturedProjectCard', () => {
  const mockProject = {
    id: 'test-project',
    slug: 'test-project',
    title: 'Test Project',
    role: 'Frontend Lead',
    problem: 'Test problem description',
    techStack: ['React', 'TypeScript'],
    outcome: 'Improved performance',
  };

  const defaultProps = {
    project: mockProject,
    title: 'Test Project',
    role: 'Frontend Lead',
    problem: 'Test problem description',
    isAIFirst: true,
    inView: true,
    featuredLabel: 'Featured Project',
    aiFirstLabel: 'AI-Powered',
  };

  it('renders project title', () => {
    render(<FeaturedProjectCard {...defaultProps} />);
    expect(screen.getByText('Test Project')).toBeInTheDocument();
  });

  it('renders problem description', () => {
    render(<FeaturedProjectCard {...defaultProps} />);
    expect(screen.getByText('Test problem description')).toBeInTheDocument();
  });

  it('renders outcome', () => {
    render(<FeaturedProjectCard {...defaultProps} />);
    expect(screen.getByText('Improved performance')).toBeInTheDocument();
  });

  it('renders as link to project', () => {
    render(<FeaturedProjectCard {...defaultProps} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/projects#test-project');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<FeaturedProjectCard {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
