import { screen } from '@testing-library/react';
import { Mail } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import HeroContent from '../hero-content.component';

expect.extend(toHaveNoViolations);

describe('HeroContent', () => {
  const defaultProps = {
    inView: true,
    status: 'Available',
    name: 'John Doe',
    role: 'Software Engineer',
    valueProp: 'Building amazing products',
    primaryCTALabel: 'View Projects',
    primaryCTAHref: '/projects',
    secondaryCTALabel: 'Contact',
    secondaryCTAHref: '/contact',
    cvCTALabel: 'Download CV',
    quickStats: [
      {
        icon: Mail,
        value: '6+',
        label: 'Years',
      },
    ],
  };

  it('renders all hero content elements', () => {
    render(<HeroContent {...defaultProps} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Software Engineer')).toBeInTheDocument();
    expect(screen.getByText('Building amazing products')).toBeInTheDocument();
    expect(screen.getByText('Available')).toBeInTheDocument();
  });

  it('renders CTA buttons', () => {
    render(<HeroContent {...defaultProps} />);
    expect(screen.getByRole('link', { name: /view projects/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download cv/i })).toBeInTheDocument();
  });

  it('renders quick stats', () => {
    render(<HeroContent {...defaultProps} />);
    expect(screen.getByText('6+')).toBeInTheDocument();
    expect(screen.getByText('Years')).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    const { container } = render(<HeroContent {...defaultProps} />);
    const contentDiv = container.firstChild as HTMLElement;
    expect(contentDiv).toHaveClass('text-left', 'order-2', 'lg:order-1');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<HeroContent {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
