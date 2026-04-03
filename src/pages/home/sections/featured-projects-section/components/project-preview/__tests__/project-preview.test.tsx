import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ProjectPreview from '../project-preview.component';

expect.extend(toHaveNoViolations);

describe('ProjectPreview', () => {
  const defaultProps = {
    isAIFirst: true,
    featuredLabel: 'Featured Project',
    aiFirstLabel: 'AI-Powered',
  };

  it('renders featured label', () => {
    render(<ProjectPreview {...defaultProps} />);
    expect(screen.getByText('Featured Project')).toBeInTheDocument();
  });

  it('renders project number', () => {
    render(<ProjectPreview {...defaultProps} />);
    expect(screen.getByText('01')).toBeInTheDocument();
  });

  it('renders AI-First badge when isAIFirst is true', () => {
    render(<ProjectPreview {...defaultProps} />);
    expect(screen.getByText('AI-Powered')).toBeInTheDocument();
  });

  it('does not render AI-First badge when isAIFirst is false', () => {
    render(<ProjectPreview {...defaultProps} isAIFirst={false} />);
    expect(screen.queryByText('AI-Powered')).not.toBeInTheDocument();
  });

  it('renders grid pattern', () => {
    const { container } = render(<ProjectPreview {...defaultProps} />);
    const gridPattern = container.querySelector('.bg-grid-pattern');
    expect(gridPattern).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ProjectPreview {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
