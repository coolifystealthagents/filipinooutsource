import { buildSeptember23Detail, type September23Brief } from './blog-september23-shared';

export const september24Briefs: readonly September23Brief[] = [];

export const september24BlogPosts = september24Briefs.map(({slug,title,excerpt})=>({slug,title,excerpt,minutes:12,image:'/article-planning.svg'}));
export const september24BlogDetails = Object.fromEntries(september24Briefs.map(brief=>[brief.slug,buildSeptember23Detail(brief,'2026-09-24')]));
