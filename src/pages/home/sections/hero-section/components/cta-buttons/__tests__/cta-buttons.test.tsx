import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import CTAButtons from '../cta-buttons.component';

expect.extend(toHaveNoViolations);

describe('CTAButtons', () => {
  const defaultProps = {
    primaryLabel: 'View Projects',
    primaryHref: '/projects',
    secondaryLabel: 'Contact',
    secondaryHref: '/contact',
    cvLabel: 'Download CV',
  };

  it('renders primary CTA button with correct label and href', () => {
    render(<CTAButtons {...defaultProps} />);
    const primaryLink = screen.getByRole('link', { name: /view projects/i });
    expect(primaryLink).toBeInTheDocument();
    expect(primaryLink).toHaveAttribute('href', '/projects');
  });

  it('renders secondary CTA button with correct label and href', () => {
    render(<CTAButtons {...defaultProps} />);
    const secondaryLink = screen.getByRole('link', { name: /contact/i });
    expect(secondaryLink).toBeInTheDocument();
    expect(secondaryLink).toHaveAttribute('href', '/contact');
  });

  it('renders arrow icon in primary button', () => {
    const { container } = render(<CTAButtons {...defaultProps} />);
    const arrowIcon = container.querySelector('.lucide-arrow-right');
    expect(arrowIcon).toBeInTheDocument();
  });

  it('renders mail icon in secondary button', () => {
    const { container } = render(<CTAButtons {...defaultProps} />);
    const mailIcon = container.querySelector('.lucide-mail');
    expect(mailIcon).toBeInTheDocument();
  });

  it('renders CV download link with href and download filename', () => {
    render(<CTAButtons {...defaultProps} />);
    const cvLink = screen.getByRole('link', { name: /download cv/i });
    expect(cvLink).toHaveAttribute('href', '/cv/cv.pdf');
    expect(cvLink).toHaveAttribute('download', 'Lazar_Stojanovic_CV.pdf');
  });

  it('applies correct styling classes', () => {
    render(<CTAButtons {...defaultProps} />);
    const container = screen.getByRole('link', { name: /view projects/i }).closest('div');
    expect(container).toHaveClass(
      'flex',
      'flex-col',
      'sm:flex-row',
      'sm:flex-nowrap',
      'sm:items-center'
    );
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<CTAButtons {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
