import type { FeaturedProject } from '@/types';

export interface ProjectCardProps {
  project: FeaturedProject;
  title: string;
  problem: string;
  isAIFirst: boolean;
  index: number;
  inView: boolean;
}
