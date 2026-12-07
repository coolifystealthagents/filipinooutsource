import type { ResearchPost } from './fleet-data';

const sources = [
  {name:'National Privacy Commission , Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'NIST , Security and Privacy Controls for Information Systems and Organizations',url:'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final'},
  {name:'CISA , Require Multifactor Authentication',url:'https://www.cisa.gov/secure-our-world/require-multifactor-authentication'},
  {name:'Philippine Statistics Authority , Technical Notes',url:'https://psa.gov.ph/statistics/technical-notes/165790'},
] as const;

type Study = {slug:string;title:string;excerpt:string;cluster:string;question:string;settings:string;record:string;caseStudy:string;limitation:string;finding:string;labels:readonly [string,string,string]};
const studies: readonly Study[] = [];

function makeStudy(s: Study): ResearchPost {
  const [first,second,third]=s.labels;
  return {slug:s.slug,title:s.title,excerpt:s.excerpt,published:'September 9, 2026',datePublished:'2026-09-09',dateModified:'2026-09-09',readTime:'11 minute read',cluster:s.cluster,cardHighlight:s.finding,
    keyTakeaways:[s.finding,'Every rate needs an eligible population, time window, exclusions, and definition version.','Source facts, coordinator labels, inferences, and client decisions should remain separate.'],
    stats:[{label:first,value:'5',width:76},{label:second,value:'1',width:42},{label:third,value:'0',width:18}],graphicCaption:`The method separates ${first.toLowerCase()}, ${second.toLowerCase()}, and the limits of an ${third.toLowerCase()}.`,heroImage:'/images/research-2026-08-21-source-attribution.png',
    sections:[
      {heading:'Research question and scope',paragraphs:[s.question,`This desk analysis uses ${s.settings} as bounded examples. It examines records a coordinator can preserve before an authorized client owner acts. It does not assess a provider, workforce, or business result.`]},
      {heading:'Methodology and evidence',paragraphs:[`We applied four public sources to five hypothetical records. Philippine privacy principles informed purpose, proportionality, accuracy, and security; NIST audit guidance informed event records and accountability; CISA informed named-account safeguards; and PSA technical notes informed definitions, coverage, and reference periods. Applying those sources to outsourced queue design is FilipinoOutsource.com analysis, not a requirement stated by the publishers.`,`For each example we separated source facts, coordinator classification, owner decision, and later outcome. The proposed minimum record was: ${s.record}. A second reading tested whether another reviewer could reconstruct the state from approved evidence.`]},
      {heading:'Finding and inference limits',paragraphs:[`${s.finding} A count does not establish cause. It must travel with the eligible population, observation period, exclusions, and written definition used at that time.`,`Coordinators may maintain records and flag client-defined conditions. Staffing, access, policy, compliance, payment, safety, clinical, or commercial decisions remain with authorized owners. The examples support process design, not judgments about individual workers.`]},
      {heading:'Boundary case',paragraphs:[s.caseStudy,`The defensible handoff preserves the original record and later evidence, identifies what changed, and names the paused action. Quietly replacing the first state would make the history easier to read but harder to audit.`]},
      {heading:'A small validation routine',paragraphs:[`Start with five consecutive eligible items and one deliberately selected exception. Ask a second reviewer to locate the sources, apply the written definitions, identify the waiting owner, and reproduce each state. Record disagreement rather than resolving it from memory.`,`If reviewers interpret a category differently, revise its inclusion and exclusion examples, assign an effective date, and retain the superseded version. Earlier periods should not be silently restated.`]},
      {heading:'Limitations and conclusion',paragraphs:[s.limitation,`The narrow conclusion is that ${s.finding.toLowerCase()} Buyers should validate the fields against their own systems, owners, data classes, contractual duties, and professional requirements before scaling.`,`This is qualitative workflow research, not legal, accounting, clinical, employment, security, safety, or statistical advice. No country, vendor, worker, or outcome comparison was conducted.`]},
    ],
    methodology:`Qualitative desk analysis applying official Philippine privacy guidance, NIST audit-control guidance, CISA account-security guidance, and PSA technical-note practices to five hypothetical ${s.cluster.toLowerCase()} records. Scope was limited to observable workflow evidence; no live provider, worker, customer, or outcome data was collected. Inferences were reviewed only for internal reconstructability.`,
    faq:[{q:'Does this study establish a benchmark?',a:'No. It proposes observable fields and interpretation limits for a buyer to test in its own queue.'},{q:'Can a coordinator make the underlying decision?',a:'A coordinator can document and route evidence; an authorized client owner makes consequential decisions.'},{q:'What is the smallest useful test?',a:'Review five consecutive eligible items and one exception against original sources with a second reviewer.'}],sources,related:[{label:'Build a staffing plan',href:'/blog/Filipino-outsource-staffing-planning'},{label:'Review the onboarding checklist',href:'/blog/Filipino-outsource-staffing-onboarding-checklist'}]};
}

export const september9ResearchPosts: readonly ResearchPost[] = studies.map(makeStudy);
