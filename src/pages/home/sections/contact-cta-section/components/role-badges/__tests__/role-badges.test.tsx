import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import RoleBadges from '../role-badges.component';

expect.extend(toHaveNoViolations);

describe('RoleBadges', () => {
  const mockRoles = ['Full-time', 'Contract', 'Remote'];

  it('renders open to label', () => {
    render(<RoleBadges inView={true} openToLabel='Open to' roles={mockRoles} />);
    expect(screen.getByText('Open to')).toBeInTheDocument();
  });

  it('renders all roles', () => {
    render(<RoleBadges inView={true} openToLabel='Open to' roles={mockRoles} />);
    expect(screen.getByText('Full-time')).toBeInTheDocument();
    expect(screen.getByText('Contract')).toBeInTheDocument();
    expect(screen.getByText('Remote')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <RoleBadges inView={true} openToLabel='Open to' roles={mockRoles} />
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
