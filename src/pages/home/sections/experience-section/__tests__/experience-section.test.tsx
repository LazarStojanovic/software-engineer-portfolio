import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ExperienceSection from '../experience-section.component';

expect.extend(toHaveNoViolations);

describe('ExperienceSection', () => {
  it('renders experience section', () => {
    render(<ExperienceSection inView={true} />);
    const section = document.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  it('renders section header', () => {
    render(<ExperienceSection inView={true} />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ExperienceSection inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
