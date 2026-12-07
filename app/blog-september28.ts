import type { September23Brief } from './blog-september23-shared';
import { buildSeptember25Detail } from './blog-september25-detail';

export const september28Briefs: readonly September23Brief[] = [];

export const september28BlogPosts=september28Briefs.map(({slug,title,excerpt})=>({slug,title,excerpt,minutes:12,image:'/article-planning.svg'}));
export const september28BlogDetails=Object.fromEntries(september28Briefs.map((brief,index)=>{const detail=buildSeptember25Detail(brief,index);return [brief.slug,{...detail,datePublished:'2026-09-28'}]}));
