import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import BackgroundEffects from '../background-effects.component';

expect.extend(toHaveNoViolations);

describe('BackgroundEffects', () => {
  it('renders background effects container', () => {
    const { container } = render(<BackgroundEffects />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('renders grid pattern overlay', () => {
    const { container } = render(<BackgroundEffects />);
    const gridPattern = container.querySelector('.bg-grid-pattern');
    expect(gridPattern).toBeInTheDocument();
  });

  it('renders gradient blurs', () => {
    const { container } = render(<BackgroundEffects />);
    // Component uses blur-[100px] (arbitrary Tailwind values), check for blur classes
    const blurs = container.querySelectorAll('[class*="blur"]');
    expect(blurs.length).toBeGreaterThan(0);
  });

  it('applies correct positioning classes', () => {
    const { container } = render(<BackgroundEffects />);
    const effects = container.querySelectorAll('.absolute');
    expect(effects.length).toBeGreaterThan(0);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<BackgroundEffects />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
