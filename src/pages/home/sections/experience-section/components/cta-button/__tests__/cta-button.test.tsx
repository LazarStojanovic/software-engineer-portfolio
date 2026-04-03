import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import CTAButton from '../cta-button.component';

expect.extend(toHaveNoViolations);

describe('CTAButton', () => {
  it('renders label text', () => {
    render(<CTAButton inView={true} label='View Full Timeline' href='/experience' />);
    expect(screen.getByText('View Full Timeline')).toBeInTheDocument();
  });

  it('renders as link with correct href', () => {
    render(<CTAButton inView={true} label='View Full Timeline' href='/experience' />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/experience');
  });

  it('renders arrow icon', () => {
    const { container } = render(
      <CTAButton inView={true} label='View Full Timeline' href='/experience' />
    );
    const arrow = container.querySelector('.lucide-arrow-right');
    expect(arrow).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <CTAButton inView={true} label='View Full Timeline' href='/experience' />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
