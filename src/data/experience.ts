import type { ExperienceItem } from '@/types';

export const experiences: ExperienceItem[] = [
  {
    id: '1',
    company: 'Symphony',
    employmentType: 'full-time',
    isCurrent: true,
    technologies: [
      'Angular',
      'PrimeNG',
      'Storybook',
      'Jest',
      'TypeScript',
      'Next.js',
      'React',
      'Cursor',
      'Linear',
    ],
    keyProjects: ['symphony-finance-forecast', 'symphony-fintech'],
  },
  {
    id: '2',
    company: 'HTEC Group',
    employmentType: 'full-time',
    isCurrent: false,
    technologies: [
      'React',
      'Angular',
      'TypeScript',
      'Redux',
      'RxJs',
      'Next.js',
      'Piral',
      'Grafana',
    ],
    keyProjects: [
      'htec-telecom',
      'htec-healthcare-ui',
      'htec-government',
      'htec-resource-management',
    ],
  },
  {
    id: '3',
    company: 'HEFES Technology Group',
    employmentType: 'contract',
    isCurrent: false,
    technologies: ['React', 'Redux', 'Angular', 'AngularJS', 'Jasper', 'Grafana', 'SVN'],
    keyProjects: ['hefes-cloud-storage', 'hefes-healthcare', 'hefes-admin'],
  },
];

// Career statistics for the stats banner
export const careerStats = {
  yearsOfExperience: 6,
  companiesWorked: 3,
  projectsDelivered: 11,
  teamSizeLed: 8,
  developersMediated: 5,
  interviewsConducted: 20,
};

/** i18n keys under impactMetrics.industryList (order matches UI) */
export const careerIndustryKeys = ['healthcare', 'telecom', 'fintech', 'government'] as const;
