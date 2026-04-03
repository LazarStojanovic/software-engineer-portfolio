import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import FeaturedProjectsSection from '../featured-projects-section.component';

expect.extend(toHaveNoViolations);

describe('FeaturedProjectsSection', () => {
  it('renders featured projects section', () => {
    render(<FeaturedProjectsSection inView={true} />);
    const section = document.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  it('renders section header', () => {
    render(<FeaturedProjectsSection inView={true} />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('applies correct section classes', () => {
    const { container } = render(<FeaturedProjectsSection inView={true} />);
    const section = container.querySelector('section');
    expect(section).toHaveClass('py-24', 'md:py-32', 'bg-muted/30');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<FeaturedProjectsSection inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
