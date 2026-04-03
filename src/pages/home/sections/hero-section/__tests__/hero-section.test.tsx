import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import HeroSection from '../hero-section.component';

expect.extend(toHaveNoViolations);

describe('HeroSection', () => {
  it('renders hero section', () => {
    const { container } = render(<HeroSection inView={true} />);
    const section = container.querySelector('section');
    expect(section).toBeInTheDocument();
  });

  it('renders hero content', () => {
    render(<HeroSection inView={true} />);
    // Hero name should be rendered (translated)
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });

  it('renders profile image', () => {
    const { container } = render(<HeroSection inView={true} />);
    const image = container.querySelector('img');
    expect(image).toBeInTheDocument();
  });

  it('renders scroll indicator', () => {
    render(<HeroSection inView={true} />);
    const scrollButton = screen.getByRole('button', { hidden: true });
    expect(scrollButton).toBeInTheDocument();
  });

  it('applies correct section classes', () => {
    const { container } = render(<HeroSection inView={true} />);
    const section = container.querySelector('section');
    expect(section).toHaveClass('min-h-screen', 'flex', 'items-center');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<HeroSection inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
