import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import SectionHeader from '../section-header.component';

expect.extend(toHaveNoViolations);

describe('SectionHeader', () => {
  const mockT = jest.fn((key: string) => {
    const translations: Record<string, string> = {
      'aiFirst.badge': 'AI-First',
      'aiFirst.title': 'AI-First Approach',
      'aiFirst.subtitle': 'Building with AI',
    };
    return translations[key] || key;
  });

  it('renders badge text', () => {
    render(<SectionHeader inView={true} t={mockT} />);
    expect(screen.getByText('AI-First')).toBeInTheDocument();
  });

  it('renders title', () => {
    render(<SectionHeader inView={true} t={mockT} />);
    expect(screen.getByText('AI-First Approach')).toBeInTheDocument();
  });

  it('renders subtitle', () => {
    render(<SectionHeader inView={true} t={mockT} />);
    expect(screen.getByText('Building with AI')).toBeInTheDocument();
  });

  it('renders sparkles icon', () => {
    const { container } = render(<SectionHeader inView={true} t={mockT} />);
    const icon = container.querySelector('.lucide-sparkles');
    expect(icon).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<SectionHeader inView={true} t={mockT} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
