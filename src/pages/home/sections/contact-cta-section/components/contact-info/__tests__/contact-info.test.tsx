import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ContactInfo from '../contact-info.component';

expect.extend(toHaveNoViolations);

describe('ContactInfo', () => {
  it('renders preferred email', () => {
    render(<ContactInfo inView={true} preferredEmail='test@example.com' responseTime='24 hours' />);
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
  });

  it('renders response time', () => {
    render(<ContactInfo inView={true} preferredEmail='test@example.com' responseTime='24 hours' />);
    expect(screen.getByText('24 hours')).toBeInTheDocument();
  });

  it('renders mail and calendar icons', () => {
    const { container } = render(
      <ContactInfo inView={true} preferredEmail='test@example.com' responseTime='24 hours' />
    );
    const mailIcon = container.querySelector('.lucide-mail');
    const calendarIcon = container.querySelector('.lucide-calendar');
    expect(mailIcon).toBeInTheDocument();
    expect(calendarIcon).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <ContactInfo inView={true} preferredEmail='test@example.com' responseTime='24 hours' />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
