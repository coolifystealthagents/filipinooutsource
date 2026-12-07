import { buildSeptember23Detail, type September23Brief } from './blog-september23-shared';

export const september23Briefs: readonly September23Brief[] = [];

export const september23BlogPosts = september23Briefs.map(({slug,title,excerpt})=>({slug,title,excerpt,minutes:12,image:'/article-planning.svg'}));
export const september23BlogDetails = Object.fromEntries(september23Briefs.map(brief=>[brief.slug,buildSeptember23Detail(brief)]));
