import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import TechStackSection from '../tech-stack-section.component';

expect.extend(toHaveNoViolations);

describe('TechStackSection', () => {
  it('renders tech stack section', () => {
    render(<TechStackSection inView={true} />);
    const section = document.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  it('renders section header', () => {
    render(<TechStackSection inView={true} />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<TechStackSection inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
