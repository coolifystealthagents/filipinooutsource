import { buildSeptember18Detail, type Brief } from './blog-september18-shared';

const briefs: readonly Brief[] = [];

export const september18Fil81BlogPosts = briefs.map(({slug,title,excerpt})=>({slug,title,excerpt,minutes:12,image:'/article-planning.svg'}));
export const september18Fil81BlogDetails = Object.fromEntries(briefs.map(brief=>[brief.slug,buildSeptember18Detail(brief)]));
