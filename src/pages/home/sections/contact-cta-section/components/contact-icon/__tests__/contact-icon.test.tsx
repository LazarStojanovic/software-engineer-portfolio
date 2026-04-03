import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import ContactIcon from '../contact-icon.component';

expect.extend(toHaveNoViolations);

describe('ContactIcon', () => {
  it('renders contact icon', () => {
    const { container } = render(<ContactIcon inView={true} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<ContactIcon inView={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
