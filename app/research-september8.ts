import type { ResearchPost } from './fleet-data';

const sources = [
  {name:'National Privacy Commission , Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'NIST SP 800-53 Rev. 5 , Audit and Accountability',url:'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final'},
  {name:'CISA , Require Multifactor Authentication',url:'https://www.cisa.gov/secure-our-world/require-multifactor-authentication'},
  {name:'Philippine Statistics Authority , Technical Notes',url:'https://psa.gov.ph/statistics/technical-notes/165790'},
] as const;

type Study = {slug:string;title:string;excerpt:string;cluster:string;question:string;settings:string;record:string;caseStudy:string;limitation:string;finding:string;labels:readonly [string,string,string]};
const studies: readonly Study[] = [];

function makeStudy(s: Study): ResearchPost {
  const [first,second,third]=s.labels;
  return {slug:s.slug,title:s.title,excerpt:s.excerpt,published:'September 8, 2026',datePublished:'2026-09-08',dateModified:'2026-09-08',readTime:'11 minute read',cluster:s.cluster,cardHighlight:s.finding,
    keyTakeaways:[s.finding,'A useful measure names its event, population, observation window, exclusions, and owner.','Source facts, coordinator classifications, inferences, and business decisions should remain distinct.'],
    stats:[{label:first,value:'5',width:76},{label:second,value:'1',width:42},{label:third,value:'0',width:18}],graphicCaption:`The method separates ${first.toLowerCase()}, ${second.toLowerCase()}, and the limits of any ${third.toLowerCase()}.`,heroImage:'/images/research-2026-08-21-evidence-freshness.png',
    sections:[
      {heading:'Research question and scope',paragraphs:[s.question,`The desk analysis uses ${s.settings} as bounded examples. It examines records a coordinator can preserve before an authorized client owner acts. It does not transfer approval authority or treat a workflow measure as a promise of business performance.`]},
      {heading:'Methodology and sources',paragraphs:[`We applied four public sources to five hypothetical records. Philippine privacy principles informed purpose, proportionality, accuracy, and security; NIST audit guidance informed event and accountability records; CISA informed named-account safeguards; and PSA technical notes informed definitions and reference periods. Their application here is FilipinoOutsource.com analysis, not a requirement stated by those sources.`,`For each example we separated source facts, coordinator labels, owner decisions, and later outcomes. The proposed minimum record was: ${s.record}. A second reading tested whether another reviewer could reconstruct the state without private explanation.`]},
      {heading:'Finding and inference limits',paragraphs:[`${s.finding} Counts alone do not establish cause. Every figure needs an eligible population, observation period, exclusions, and the instruction version used during that period.`,`A coordinator may maintain the record and flag a client-defined condition. Decisions about staffing, access, policy, compliance, payment, or customer treatment remain with an authorized owner. The examples support process design, not judgments about a worker or provider.`]},
      {heading:'Boundary case',paragraphs:[s.caseStudy,`The defensible handoff preserves the original state and the later evidence, identifies what changed, and names the paused action. Replacing the first record would make the timeline look cleaner while removing review context.`]},
      {heading:'Practical test routine',paragraphs:[`Start with five consecutive eligible items and one intentionally selected exception. Have a second reviewer locate the sources, apply the written definitions, identify the waiting owner, and reproduce the final state. Record disagreement instead of forcing agreement after the fact.`,`If reviewers use a category differently, revise its inclusion and exclusion examples, assign an effective date, and retain the superseded version. Do not recalculate earlier periods silently.`]},
      {heading:'Limitations and conclusion',paragraphs:[s.limitation,`This research supports a narrow conclusion: ${s.finding.toLowerCase()} A buyer should validate the proposed fields with its own systems, owners, data classes, and review obligations before scaling the routine.`,`Legal, accounting, clinical, employment, security, safety, and commercial determinations require the appropriate client owner or qualified professional. Nothing in this study is a country, provider, or worker comparison.`]},
    ],
    methodology:`Qualitative desk analysis applying official Philippine privacy guidance, NIST audit-control guidance, CISA account-security guidance, and PSA technical-note practices to five hypothetical ${s.cluster.toLowerCase()} records. No provider, worker, customer, or business outcome was measured.`,
    faq:[{q:'Does this study set a performance benchmark?',a:'No. It proposes observable fields and interpretation limits for a buyer to test in its own queue.'},{q:'Can a coordinator make the underlying decision?',a:'The coordinator can document and route evidence; the authorized client owner makes consequential decisions.'},{q:'What is the smallest useful validation?',a:'Review five eligible items and one exception against original sources with a second reviewer.'}],sources,related:[{label:'Build a staffing plan',href:'/blog/Filipino-outsource-staffing-planning'},{label:'Review the onboarding checklist',href:'/blog/Filipino-outsource-staffing-onboarding-checklist'}]};
}

export const september8ResearchPosts: readonly ResearchPost[] = studies.map(makeStudy);
