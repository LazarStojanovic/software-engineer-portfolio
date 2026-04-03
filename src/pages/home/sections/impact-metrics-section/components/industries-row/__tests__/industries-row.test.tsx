import { screen } from '@testing-library/react';
import { Mail, Briefcase } from 'lucide-react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import IndustriesRow from '../industries-row.component';

expect.extend(toHaveNoViolations);

describe('IndustriesRow', () => {
  const mockIndustries = [
    { icon: Mail, name: 'Industry 1' },
    { icon: Briefcase, name: 'Industry 2' },
  ];

  it('renders all industries', () => {
    render(<IndustriesRow inView={true} industries={mockIndustries} />);
    expect(screen.getByText('Industry 1')).toBeInTheDocument();
    expect(screen.getByText('Industry 2')).toBeInTheDocument();
  });

  it('renders industry icons', () => {
    const { container } = render(<IndustriesRow inView={true} industries={mockIndustries} />);
    const icons = container.querySelectorAll('.lucide-mail, .lucide-briefcase');
    expect(icons.length).toBeGreaterThan(0);
  });

  it('applies correct flex classes', () => {
    const { container } = render(<IndustriesRow inView={true} industries={mockIndustries} />);
    const containerElement = container.firstChild as HTMLElement;
    expect(containerElement).toHaveClass('flex', 'flex-wrap', 'justify-center');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<IndustriesRow inView={true} industries={mockIndustries} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
