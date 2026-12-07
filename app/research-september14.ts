import type { ResearchPost } from './fleet-data';

const published = '2026-09-14' as const;
const sources = [
  {name:'National Privacy Commission: Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'NIST: Digital Identity Guidelines',url:'https://pages.nist.gov/800-63-4/'},
  {name:'CISA: Logging Made Easy',url:'https://www.cisa.gov/resources-tools/services/logging-made-easy'},
  {name:'Philippine Statistics Authority: Technical Notes',url:'https://psa.gov.ph/statistics/technical-notes/165790'},
] as const;

type Study = { slug:string; title:string; excerpt:string; cluster:string; question:string; records:string; boundaryCase:string; finding:string; limitation:string; labels:readonly [string,string,string] };
const studies: readonly Study[] = [];

function makeStudy(s: Study): ResearchPost {
  return {
    slug:s.slug, title:s.title, excerpt:s.excerpt, published:'Published September 14, 2026', datePublished:published, dateModified:published,
    readTime:'9 minute read', cluster:s.cluster, cardHighlight:s.finding,
    keyTakeaways:[s.finding,'Keep source facts separate from administrative labels and owner decisions.','Report exclusions and reviewer disagreement rather than hiding them.'],
    stats:[{label:s.labels[0],value:'Document',width:82},{label:s.labels[1],value:'Separate',width:68},{label:s.labels[2],value:'Respect',width:54}],
    graphicCaption:'A qualitative workflow model. Bar widths illustrate review emphasis and are not measured performance results.',
    sections:[
      {heading:'Research question and scope',paragraphs:[s.question,`This study examines designed Filipino outsourcing workflow records containing ${s.records}. It tests whether a second reviewer can reconstruct the administrative state without private messages.`]},
      {heading:'Source framework',paragraphs:[`National Privacy Commission guidance informed purpose limitation, proportionality, accuracy, and security. NIST informed identity and access lifecycle concepts; CISA informed event logging; PSA technical notes informed definitions and reference periods.`,`Those institutions did not evaluate FilipinoOutsource.com or endorse this workflow. Their publications are source frameworks; the operational application is our analysis.`]},
      {heading:'Record-reading method',paragraphs:[`Five designed records were read in their original order, including incomplete and conflicting cases. The field set was ${s.records}.`,`The first reading separated source facts from client-defined labels. The second asked whether another reviewer could reproduce the timeline, identify the paused action, and locate the accountable owner.`]},
      {heading:'Boundary case',paragraphs:[s.boundaryCase,'The reviewable response retains the earlier state, later evidence, retrieval times, and any downstream handoff. It does not silently rewrite history or decide which consequential outcome should follow.']},
      {heading:'Finding and decision boundary',paragraphs:[s.finding,'An assistant may retrieve approved evidence, record events, apply written labels, and route exceptions. Legal, financial, clinical, security, employment, safety, regulatory, and commercial decisions remain with authorized owners.']},
      {heading:'Limitations and validation',paragraphs:[s.limitation,'A buyer should test the field definitions, retention, access, reviewer agreement, and exception ownership in its own systems before increasing volume. No live workers, providers, clients, customers, or production outcomes were studied.']},
    ],
    methodology:`Qualitative desk analysis of five designed ${s.cluster.toLowerCase()} records. The fixed observation window was September 1 through September 14, 2026. Records were evaluated twice against a declared field set, with every incomplete record and exclusion retained. This was not a statistical sample; no live personal data, production systems, providers, workers, customers, or outcomes were observed, and no benchmark or causal claim is made.`,
    faq:[{q:'Does this study establish a performance benchmark?',a:'No. It proposes observable fields and a bounded validation method for a buyer to test.'},{q:'What may an assistant decide?',a:'An assistant may apply written administrative labels and route evidence; authorized owners retain consequential decisions.'},{q:'What was the observation window?',a:'The designed desk review covered September 1 through September 14, 2026.'}],
    sources,
    related:[{label:'Scope a controlled support queue',href:'/blog/filipino-customer-refund-evidence-assistant'},{label:'Review access-control workflow design',href:'/blog/filipino-employee-onboarding-access-assistant'}],
    heroImage:'/article-planning.svg',
  };
}

export const september14ResearchPosts: readonly ResearchPost[] = studies.map(makeStudy);
