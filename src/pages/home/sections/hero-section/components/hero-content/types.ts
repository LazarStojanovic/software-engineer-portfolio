import type { QuickStat } from '../../types';

export interface HeroContentProps {
  inView: boolean;
  status: string;
  name: string;
  role: string;
  valueProp: string;
  primaryCTALabel: string;
  primaryCTAHref: string;
  secondaryCTALabel: string;
  secondaryCTAHref: string;
  cvCTALabel: string;
  quickStats: QuickStat[];
}
