import { buildSeptember22Detail, type September22Brief } from './blog-september22-shared';

export const september22Briefs: readonly September22Brief[] = [];

export const september22BlogPosts = september22Briefs.map(({slug,title,excerpt})=>({slug,title,excerpt,minutes:12,image:'/article-planning.svg'}));
export const september22BlogDetails = Object.fromEntries(september22Briefs.map(brief=>[brief.slug,buildSeptember22Detail(brief)]));
