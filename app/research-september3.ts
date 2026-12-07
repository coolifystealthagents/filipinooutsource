import type { ResearchPost } from './fleet-data';

const related = [
  { label: 'Build a staffing plan', href: '/blog/Filipino-outsource-staffing-planning' },
  { label: 'Review support services', href: '/services' },
] as const;

const sharedSources = [
  { name: 'National Privacy Commission: Data Privacy Act IRR', url: 'https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/' },
  { name: 'NIST SP 800-171 Revision 3', url: 'https://nvlpubs.nist.gov/nistpubs/SpecialPublications/800-171r3/NIST.SP.800-171r3.html' },
  { name: 'CISA infrastructure hardening guidance', url: 'https://www.cisa.gov/resources-tools/resources/enhanced-visibility-and-hardening-guidance-communications-infrastructure' },
  { name: 'Philippine Statistics Authority Labor Force Survey technical notes', url: 'https://psa.gov.ph/statistics/technical-notes/165790' },
] as const;

export const september3ResearchPosts: readonly ResearchPost[] = [];
