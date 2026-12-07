import type { ResearchPost } from './fleet-data';

type Study = Omit<ResearchPost, 'published' | 'datePublished' | 'readTime' | 'heroImage'>;
const checked = 'Accessed October 2, 2026';
const common = {
  published: 'October 2, 2026', datePublished: '2026-10-02', readTime: '13 minute read',
  heroImage: '/article-planning.svg'
} as const;

const studies: readonly Study[] = [];

export const october2ResearchPosts: readonly ResearchPost[] = studies.map((study) => ({...study, ...common}));
