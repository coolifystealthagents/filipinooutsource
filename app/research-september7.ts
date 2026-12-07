import type { ResearchPost } from './fleet-data';

const sources = [
  {name:'National Privacy Commission , Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'NIST SP 800-53 Rev. 5 , Audit and Accountability',url:'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final'},
  {name:'CISA , Require Multifactor Authentication',url:'https://www.cisa.gov/secure-our-world/require-multifactor-authentication'},
  {name:'Philippine Statistics Authority , Technical Notes',url:'https://psa.gov.ph/statistics/technical-notes/165790'},
] as const;

type Study = {slug:string;title:string;excerpt:string;cluster:string;question:string;setting:string;model:string;caseStudy:string;limit:string;finding:string;labels:readonly [string,string,string]};
const studies: readonly Study[] = [];

function makeStudy(s: Study): ResearchPost {
  const [first,second,third]=s.labels;
  return {slug:s.slug,title:s.title,excerpt:s.excerpt,published:'September 7, 2026',datePublished:'2026-09-07',dateModified:'2026-09-07',readTime:'11 minute read',cluster:s.cluster,cardHighlight:s.finding,
    keyTakeaways:[s.finding,'A measure needs a defined event, denominator, time window, and decision owner.','Observed records should remain separate from inference and business judgment.'],
    stats:[{label:first,value:'5',width:76},{label:second,value:'1',width:42},{label:third,value:'0',width:18}],
    graphicCaption:`The review separates ${first.toLowerCase()}, ${second.toLowerCase()}, and the limits of any ${third.toLowerCase()}.`,heroImage:'/images/research-2026-08-21-topic-distinctness.png',
    sections:[
      {heading:'Research question and operating context',paragraphs:[s.question,`The analysis uses ${s.setting} as bounded examples. It asks what a coordinator can observe and preserve before an authorized client owner acts. It does not transfer approval authority or turn a queue measure into a performance promise.`]},
      {heading:'Evidence scope and method',paragraphs:[`The National Privacy Commission source informs purpose, proportionality, accuracy, and security. NIST audit guidance supports recording events, times, actors, and outcomes. CISA contributes an account-control lens, while PSA technical notes illustrate why definitions and reference periods should accompany figures. Applying these sources to outsourced operations is our analytical model, not a rule stated by those sources.`,`Five hypothetical records were examined across the listed settings. Each review separated source facts, coordinator classifications, owner decisions, and later outcomes. The proposed record is: ${s.model}.`]},
      {heading:'What the measure can and cannot show',paragraphs:[`${s.finding} A raw count cannot establish cause. It needs the eligible population, observation period, exclusions, and any instruction change during that period.`,`A coordinator can maintain the record and flag a client-defined threshold. The owner decides whether the pattern changes access, staffing, policy, or workflow. A small sample may diagnose a process without supporting claims about a person or provider.`]},
      {heading:'Boundary case',paragraphs:[s.caseStudy,`The sound handoff preserves the earlier state and later evidence, names what changed, and identifies the action that remains paused. Replacing the first record would erase useful context.`]},
      {heading:'Practical review routine',paragraphs:[`Begin with five consecutive eligible records and one deliberately chosen exception. Ask a second reviewer to reproduce the state from approved sources, check the category, and locate the decision owner. Record disagreement rather than forcing the first label to appear certain.`,`Review the definitions after the sample. If reviewers apply one label differently, revise the example or split the category. Keep the old version and effective date so historical figures are not silently compared under a new rule.`]},
      {heading:'Limitations and conclusion',paragraphs:[s.limit,`The evidence supports a narrow conclusion: ${s.finding.toLowerCase()} The useful next step for a FilipinoOutsource.com buyer is a small, dated sample with visible source links and owner decisions, not a benchmark borrowed from another queue.`,`Access, retention, professional review, and individual rights depend on the buyer's setting. Legal, accounting, clinical, employment, security, and commercial determinations stay with an authorized professional or client owner.`]},
    ],
    methodology:`Qualitative desk analysis applying official Philippine privacy guidance, NIST audit-control guidance, CISA account-security guidance, and PSA definition practices to five hypothetical ${s.cluster.toLowerCase()} records. No provider, worker, customer, or business outcome was measured.`,
    faq:[{q:'Does this research set a performance target?',a:'No. It proposes observable fields and limits; each buyer defines any target for its own queue.'},{q:'Can a coordinator resolve the exception?',a:'The coordinator can document and route it. The authorized client owner makes the consequential decision.'},{q:'What is the smallest useful test?',a:'Review five eligible records and one exception against original sources with a second reviewer.'}],sources,related:[{label:'Build a staffing plan',href:'/blog/Filipino-outsource-staffing-planning'},{label:'Review the onboarding checklist',href:'/blog/Filipino-outsource-staffing-onboarding-checklist'}]};
}

export const september7ResearchPosts: readonly ResearchPost[] = studies.map(makeStudy);
