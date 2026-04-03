import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import CategoryHeader from '../category-header.component';

expect.extend(toHaveNoViolations);

describe('CategoryHeader', () => {
  it('renders category name', () => {
    render(<CategoryHeader name='Frontend' isAI={false} />);
    expect(screen.getByText('Frontend')).toBeInTheDocument();
  });

  it('renders sparkles icon when isAI is true', () => {
    const { container } = render(<CategoryHeader name='AI Tools' isAI={true} />);
    const icon = container.querySelector('.lucide-sparkles');
    expect(icon).toBeInTheDocument();
  });

  it('does not render sparkles icon when isAI is false', () => {
    const { container } = render(<CategoryHeader name='Frontend' isAI={false} />);
    const icon = container.querySelector('.lucide-sparkles');
    expect(icon).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<CategoryHeader name='Frontend' isAI={false} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
