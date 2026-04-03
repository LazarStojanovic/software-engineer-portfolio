import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ProfileImage from '../profile-image.component';

expect.extend(toHaveNoViolations);

describe('ProfileImage', () => {
  it('renders profile image with alt text', () => {
    render(<ProfileImage inView={true} alt='John Doe' />);
    const image = screen.getByAltText('John Doe');
    expect(image).toBeInTheDocument();
  });

  it('renders decorative corner accents', () => {
    const { container } = render(<ProfileImage inView={true} alt='Test' />);
    const corners = container.querySelectorAll('.border-primary, .border-accent-500');
    expect(corners.length).toBeGreaterThan(0);
  });

  it('renders decorative dots pattern', () => {
    const { container } = render(<ProfileImage inView={true} alt='Test' />);
    const dots = container.querySelectorAll(
      '.rounded-full.bg-primary, .rounded-full.bg-accent-500'
    );
    expect(dots.length).toBeGreaterThan(0);
  });

  it('applies correct container classes', () => {
    const { container } = render(<ProfileImage inView={true} alt='Test' />);
    const mainContainer = container.firstChild as HTMLElement;
    expect(mainContainer).toHaveClass('relative', 'order-1');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ProfileImage inView={true} alt='Test profile' />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
