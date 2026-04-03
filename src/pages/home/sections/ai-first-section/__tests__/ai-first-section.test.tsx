import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import AIFirstSection from '../ai-first-section.component';

expect.extend(toHaveNoViolations);

describe('AIFirstSection', () => {
  it('renders AI-first section', () => {
    render(<AIFirstSection inView={true} />);
    const section = document.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  it('renders section header', () => {
    render(<AIFirstSection inView={true} />);
    // Section header should render translated content
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('renders workflow steps', () => {
    render(<AIFirstSection inView={true} />);
    // Workflow steps should be rendered
    const container = document.querySelector('.max-w-5xl');
    expect(container).toBeInTheDocument();
  });

  it('renders benefits grid', () => {
    render(<AIFirstSection inView={true} />);
    // Benefits grid should be rendered
    const grid = document.querySelector('.grid.md\\:grid-cols-2');
    expect(grid).toBeInTheDocument();
  });

  it('applies correct section classes', () => {
    const { container } = render(<AIFirstSection inView={true} />);
    const section = container.querySelector('section');
    expect(section).toHaveClass('py-24', 'md:py-32', 'bg-background');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<AIFirstSection inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
