import type { FeaturedProject } from '@/types';

export interface FeaturedProjectCardProps {
  project: FeaturedProject;
  title: string;
  role: string;
  problem: string;
  isAIFirst: boolean;
  inView: boolean;
  featuredLabel: string;
  aiFirstLabel: string;
}
