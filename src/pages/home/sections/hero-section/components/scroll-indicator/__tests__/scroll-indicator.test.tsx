import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ScrollIndicator from '../scroll-indicator.component';

expect.extend(toHaveNoViolations);

describe('ScrollIndicator', () => {
  const defaultProps = {
    inView: true,
    label: 'Scroll down',
    onClick: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the label text', () => {
    render(<ScrollIndicator {...defaultProps} />);
    expect(screen.getByText('Scroll down')).toBeInTheDocument();
  });

  it('renders chevron down icon', () => {
    const { container } = render(<ScrollIndicator {...defaultProps} />);
    const chevron = container.querySelector('.lucide-chevron-down');
    expect(chevron).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    render(<ScrollIndicator {...defaultProps} />);
    const button = screen.getByRole('button', { name: /scroll down/i });
    await user.click(button);
    expect(defaultProps.onClick).toHaveBeenCalledTimes(1);
  });

  it('has correct aria-label', () => {
    render(<ScrollIndicator {...defaultProps} />);
    const button = screen.getByRole('button', { name: /scroll down/i });
    expect(button).toHaveAttribute('aria-label', 'Scroll down');
  });

  it('applies correct styling classes', () => {
    render(<ScrollIndicator {...defaultProps} />);
    const button = screen.getByRole('button', { name: /scroll down/i });
    expect(button).toHaveClass('absolute', 'bottom-8', 'left-1/2');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ScrollIndicator {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
