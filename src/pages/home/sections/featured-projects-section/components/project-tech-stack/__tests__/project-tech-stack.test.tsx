import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ProjectTechStack from '../project-tech-stack.component';

expect.extend(toHaveNoViolations);

describe('ProjectTechStack', () => {
  const mockTechStack = ['React', 'TypeScript', 'Tailwind CSS'];

  it('renders all tech stack items', () => {
    render(<ProjectTechStack techStack={mockTechStack} />);
    expect(screen.getByText('React')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('Tailwind CSS')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<ProjectTechStack techStack={mockTechStack} className='pt-2' />);
    const containerElement = container.firstChild as HTMLElement;
    expect(containerElement).toHaveClass('pt-2');
  });

  it('renders empty when techStack is empty', () => {
    const { container } = render(<ProjectTechStack techStack={[]} />);
    expect(container.firstChild).toBeInTheDocument();
    expect(screen.queryByText(/react|typescript/i)).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ProjectTechStack techStack={mockTechStack} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
