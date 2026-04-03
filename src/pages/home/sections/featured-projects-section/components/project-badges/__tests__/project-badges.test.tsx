import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ProjectBadges from '../project-badges.component';

expect.extend(toHaveNoViolations);

describe('ProjectBadges', () => {
  it('renders role badge', () => {
    render(<ProjectBadges role='Frontend Lead' isAIFirst={false} />);
    expect(screen.getByText('Frontend Lead')).toBeInTheDocument();
  });

  it('renders AI-Powered badge when isAIFirst is true', () => {
    render(<ProjectBadges role='Frontend Lead' isAIFirst={true} />);
    expect(screen.getByText('AI-Powered')).toBeInTheDocument();
  });

  it('does not render AI-Powered badge when isAIFirst is false', () => {
    render(<ProjectBadges role='Frontend Lead' isAIFirst={false} />);
    expect(screen.queryByText('AI-Powered')).not.toBeInTheDocument();
  });

  it('renders sparkles icon when AI-Powered', () => {
    const { container } = render(<ProjectBadges role='Frontend Lead' isAIFirst={true} />);
    const icon = container.querySelector('.lucide-sparkles');
    expect(icon).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ProjectBadges role='Frontend Lead' isAIFirst={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
