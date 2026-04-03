import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import SectionHeader from '../section-header.component';

expect.extend(toHaveNoViolations);

describe('SectionHeader', () => {
  it('renders title and subtitle', () => {
    render(<SectionHeader inView={true} title='Test Title' subtitle='Test Subtitle' />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SectionHeader inView={true} title='Test Title' subtitle='Test Subtitle' />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
