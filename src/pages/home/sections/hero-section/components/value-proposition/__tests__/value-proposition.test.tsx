import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ValueProposition from '../value-proposition.component';

expect.extend(toHaveNoViolations);

describe('ValueProposition', () => {
  it('renders the value proposition text', () => {
    const text = 'I build amazing products';
    render(<ValueProposition text={text} />);
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it('renders as a paragraph element', () => {
    const text = 'Test value prop';
    render(<ValueProposition text={text} />);
    const paragraph = screen.getByText(text);
    expect(paragraph.tagName).toBe('P');
  });

  it('applies correct styling classes', () => {
    render(<ValueProposition text='Test' />);
    const paragraph = screen.getByText('Test');
    expect(paragraph).toHaveClass('text-lg', 'text-muted-foreground');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ValueProposition text='Test value proposition' />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
