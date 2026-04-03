import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import BackgroundEffects from '../background-effects.component';

expect.extend(toHaveNoViolations);

describe('BackgroundEffects', () => {
  it('renders background effects', () => {
    const { container } = render(<BackgroundEffects />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<BackgroundEffects />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
