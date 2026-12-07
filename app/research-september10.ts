import type { ResearchPost } from './fleet-data';

const sources = [
  {name:'National Privacy Commission: Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'NIST: Digital Identity Guidelines, Authentication and Lifecycle Management',url:'https://pages.nist.gov/800-63-4/sp800-63b.html'},
  {name:'CISA: Logging Made Easy',url:'https://www.cisa.gov/resources-tools/services/logging-made-easy'},
  {name:'Philippine Statistics Authority: Technical Notes',url:'https://psa.gov.ph/statistics/technical-notes/165790'},
] as const;

type Study = {slug:string;title:string;excerpt:string;cluster:string;question:string;contexts:string;fields:string;caseStudy:string;limitation:string;finding:string;labels:readonly [string,string,string]};
const studies: readonly Study[] = [];

function makeStudy(s: Study): ResearchPost {
  const [first,second,third]=s.labels;
  return {slug:s.slug,title:s.title,excerpt:s.excerpt,published:'September 10, 2026',datePublished:'2026-09-10',dateModified:'2026-09-10',readTime:'11 minute read',cluster:s.cluster,cardHighlight:s.finding,
    keyTakeaways:[s.finding,'Definitions, source timestamps, exclusions, and instruction versions must accompany any count.','Observable facts, coordinator labels, analyst inferences, and owner decisions are different evidence classes.'],
    stats:[{label:first,value:'5',width:74},{label:second,value:'2',width:46},{label:third,value:'0',width:16}],graphicCaption:`The framework records ${first.toLowerCase()} and ${second.toLowerCase()} while withholding an unsupported ${third.toLowerCase()}.`,heroImage:'/images/research-2026-08-21-source-attribution.png',
    sections:[
      {heading:'Research question and scope',paragraphs:[s.question,`This qualitative desk study uses ${s.contexts} as designed examples. Its scope is the observable record between task preparation and an authorized owner decision. It does not evaluate a staffing provider, country, worker, or business result.`]},
      {heading:'Methodology and source use',paragraphs:[`We applied four primary public sources to five hypothetical records. Philippine privacy law informed purpose limitation, proportionality, accuracy, and security. NIST identity guidance informed account lifecycle evidence. CISA logging guidance informed event capture. PSA technical notes informed definitions, reference periods, and coverage statements. The workflow application is FilipinoOutsource.com analysis, not a rule published by those institutions.`,`Each record was read twice using this proposed field set: ${s.fields}. The second reading asked whether a reviewer could reproduce the recorded state without private messages or an unstated source hierarchy.`]},
      {heading:'Finding and inference boundary',paragraphs:[`${s.finding} The finding concerns record design. It does not show that a particular event caused a delay, error, saving, compliance result, or customer outcome.`,`An assistant can retrieve approved evidence, record events, apply client-defined labels, and route an exception. Access, financial, clinical, legal, safety, employment, regulatory, and commercial decisions stay with authorized owners.`]},
      {heading:'Boundary case',paragraphs:[s.caseStudy,`The reviewable response keeps the original state, later evidence, event times, and paused action. It does not rewrite the earlier record merely because the later state is clearer.`]},
      {heading:'A limited validation routine',paragraphs:[`Select five consecutive eligible records from a declared start event, plus every exclusion encountered before the fifth completion. A second reviewer should locate each source, reconstruct the timeline, apply the written rule, and name the waiting owner.`,`Record disagreement as a result. If the reviewers use different definitions, revise the instruction with inclusion and exclusion examples, give it an effective time, and retain the old version for earlier records.`]},
      {heading:'Limitations and conclusion',paragraphs:[s.limitation,`The supported conclusion is narrow: ${s.finding.toLowerCase()} A buyer must validate fields, retention, access, definitions, owners, and sector obligations in its own environment before increasing volume.`,`This article is workflow research, not legal, financial, statistical, security, clinical, employment, or compliance advice. No live personal data, customer records, production systems, vendors, or workers were studied.`]},
    ],
    methodology:`Qualitative desk analysis of five designed ${s.cluster.toLowerCase()} records. FilipinoOutsource.com applied primary guidance from the Philippine National Privacy Commission, NIST, CISA, and the Philippine Statistics Authority. The study separated source facts, administrative labels, analyst inferences, and owner decisions. It collected no live provider, worker, client, customer, or outcome data and makes no benchmark or causal claim.`,
    faq:[{q:'Does this research establish a performance benchmark?',a:'No. It proposes observable fields and a small validation method for a buyer to test in its own queue.'},{q:'What may a coordinator decide?',a:'A coordinator may apply written administrative labels and route evidence. Authorized owners retain consequential decisions.'},{q:'What is the smallest review described here?',a:'Five consecutive eligible records, every intervening exclusion, and a second reviewer using the same dated instructions.'}],sources,related:[{label:'Build a staffing plan',href:'/blog/Filipino-outsource-staffing-planning'},{label:'Review the onboarding checklist',href:'/blog/Filipino-outsource-staffing-onboarding-checklist'}]};
}

export const september10ResearchPosts: readonly ResearchPost[] = studies.map(makeStudy);
