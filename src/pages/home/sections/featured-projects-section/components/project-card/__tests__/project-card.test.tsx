import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ProjectCard from '../project-card.component';

expect.extend(toHaveNoViolations);

describe('ProjectCard', () => {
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
    isAIFirst: false,
    index: 0,
    inView: true,
  };

  it('renders project title', () => {
    render(<ProjectCard {...defaultProps} />);
    expect(screen.getByText('Test Project')).toBeInTheDocument();
  });

  it('renders problem description', () => {
    render(<ProjectCard {...defaultProps} />);
    expect(screen.getByText('Test problem description')).toBeInTheDocument();
  });

  it('renders outcome', () => {
    render(<ProjectCard {...defaultProps} />);
    expect(screen.getByText('Improved performance')).toBeInTheDocument();
  });

  it('renders as link to project', () => {
    render(<ProjectCard {...defaultProps} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/projects#test-project');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ProjectCard {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
