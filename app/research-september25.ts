import type { ResearchPost } from './fleet-data';
import { makePrimarySourceResearchPost, type PrimarySourceResearchTopic } from './research-september24';

const checked = 'Accessed September 25, 2026';

const topics: readonly PrimarySourceResearchTopic[] = [];

export const september25ResearchPosts: readonly ResearchPost[] = topics.map((topic) =>
  makePrimarySourceResearchPost(topic, '2026-09-25', 'September 25, 2026')
);
