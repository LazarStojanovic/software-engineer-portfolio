import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ContactCTASection from '../contact-cta-section.component';

expect.extend(toHaveNoViolations);

describe('ContactCTASection', () => {
  it('renders contact CTA section', () => {
    render(<ContactCTASection inView={true} />);
    const section = document.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  it('renders headline', () => {
    render(<ContactCTASection inView={true} />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toBeInTheDocument();
  });

  it('renders primary CTA button', () => {
    render(<ContactCTASection inView={true} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/contact');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ContactCTASection inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
