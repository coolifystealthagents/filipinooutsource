import type { September23Brief } from './blog-september23-shared';
import { buildSeptember25Detail } from './blog-september25-detail';

export const september25Briefs: readonly September23Brief[] = [];

export const september25BlogPosts = september25Briefs.map(({slug,title,excerpt})=>({slug,title,excerpt,minutes:12,image:'/article-planning.svg'}));
export const september25BlogDetails = Object.fromEntries(september25Briefs.map((brief,index)=>[brief.slug,buildSeptember25Detail(brief,index)]));
