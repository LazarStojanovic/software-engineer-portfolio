import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import HeroName from '../hero-name.component';

expect.extend(toHaveNoViolations);

describe('HeroName', () => {
  it('renders the name correctly', () => {
    render(<HeroName name='John Doe' />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('renders as an h1 element', () => {
    render(<HeroName name='John Doe' />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('John Doe');
  });

  it('applies correct styling classes', () => {
    render(<HeroName name='John Doe' />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveClass('text-4xl', 'font-display', 'font-bold');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<HeroName name='John Doe' />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
