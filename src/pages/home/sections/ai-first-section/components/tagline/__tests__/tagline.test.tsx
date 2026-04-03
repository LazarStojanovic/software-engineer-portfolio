import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import Tagline from '../tagline.component';

expect.extend(toHaveNoViolations);

describe('Tagline', () => {
  const mockT = jest.fn((key: string) => {
    const translations: Record<string, string> = {
      'aiFirst.tagline': 'Test tagline text',
    };
    return translations[key] || key;
  });

  it('renders tagline text', () => {
    render(<Tagline inView={true} t={mockT} />);
    // Text is wrapped in quotes in the component
    expect(screen.getByText(/Test tagline text/)).toBeInTheDocument();
  });

  it('renders as blockquote', () => {
    render(<Tagline inView={true} t={mockT} />);
    const blockquote = screen.getByText(/Test tagline text/).closest('blockquote');
    expect(blockquote).toBeInTheDocument();
  });

  it('applies correct styling classes', () => {
    render(<Tagline inView={true} t={mockT} />);
    const blockquote = screen.getByText(/Test tagline text/).closest('blockquote');
    expect(blockquote).toHaveClass('text-2xl', 'font-display', 'font-semibold');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Tagline inView={true} t={mockT} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
