import { axe, toHaveNoViolations } from 'jest-axe';

import { render } from '@/pages/home/__tests__/test-helpers';
import TimelineConnector from '../timeline-connector.component';

expect.extend(toHaveNoViolations);

describe('TimelineConnector', () => {
  it('renders timeline connector', () => {
    const { container } = render(<TimelineConnector />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<TimelineConnector />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
