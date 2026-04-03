import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import SectionHeader from '../section-header.component';

expect.extend(toHaveNoViolations);

describe('SectionHeader', () => {
  const defaultProps = {
    inView: true,
    title: 'Test Title',
    subtitle: 'Test Subtitle',
    viewAllLabel: 'View All',
    viewAllHref: '/projects',
  };

  it('renders title and subtitle', () => {
    render(<SectionHeader {...defaultProps} />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
  });

  it('renders view all link', () => {
    render(<SectionHeader {...defaultProps} />);
    const link = screen.getByRole('link', { name: /view all/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/projects');
  });

  it('renders arrow icon in view all button', () => {
    const { container } = render(<SectionHeader {...defaultProps} />);
    const arrow = container.querySelector('.lucide-arrow-right');
    expect(arrow).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SectionHeader {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
