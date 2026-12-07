const date = '2026-09-01' as const;

type Topic = { slug:string; title:string; excerpt:string; lane:string; owner:string; inputs:string; stop:string; exception:string; measures:string };

const topics: readonly Topic[] = [];

function buildDetail(t: Topic) {
  const sections = [
    {title:'Define the source packet',paragraphs:[`A ${t.lane} queue begins with ${t.inputs}. Preserve the source location and checking time for every consequential field.`,`Completeness means the packet is ready for review, not that the requested outcome is approved. The ${t.owner} remains visible beside every decision field.`]},
    {title:'Set an explicit authority boundary',paragraphs:[`A Filipino coordinator may collect, label, compare, and route approved records. The role stops before ${t.stop}.`,`Use a written “owner review required” state. Silence, an approaching deadline, or a clean checklist does not expand authority.`]},
    {title:'Test conflicting evidence',paragraphs:[`Practice this stop case before launch: ${t.exception}. Keep both sources, state the disagreement exactly, pause the consequential action, and route one focused question.`,`Also test one ordinary record and one incomplete record. Corrections should update the written example with an effective date rather than remain in private chat.`]},
    {title:'Limit access and preserve continuity',paragraphs:[`Grant named access only to systems required for ${t.lane}. Record purpose, permission, approver, review date, and same-day removal steps.`,`A handoff names the last source checked, open question, current status, next owner, and approved substitute path. A substitute should never need to guess.`]},
    {title:'Review the source, not only the tracker',paragraphs:[`Sample the original evidence against the prepared packet. Classify returns as missing evidence, transcription error, stale source, source conflict, weak instruction, or judgment outside the role.`,`Track ${t.measures}. These are workflow signals, not guarantees of compliance, savings, accuracy, speed, revenue, or another business outcome.`]},
    {title:'Expand only after the lane is reproducible',paragraphs:[`Before increasing volume, ask a second reviewer to explain the intake, finish point, source hierarchy, stop case, access boundary, and ${t.owner} decision path.`,`If the explanation depends on memory, narrow the queue. New systems, data classes, audiences, or decisions require a fresh scope and access review.`]},
  ];
  const sourceArticleText = `${t.title}. ${t.excerpt} ` + sections.flatMap(s=>s.paragraphs).join(' ');
  return {datePublished:date,dateModified:date,image:{src:'/article-planning.svg',alt:`Planning board for ${t.lane}`,caption:`A bounded ${t.lane} workflow keeps sources and ownership visible.`},shortAnswer:`Scope ${t.lane} around a finite source packet, tested exceptions, limited access, and a named ${t.owner}.`,takeaways:[`Define the source and finish point for ${t.lane}.`,'Preserve gaps and conflicting evidence.',`Keep consequential decisions with the ${t.owner}.`,'Expand only after sampled work is reproducible.'],sections,sourceArticleText,sources:[{name:'CISA: Require multifactor authentication',url:'https://www.cisa.gov/secure-our-world/require-multifactor-authentication',note:'Account-security guidance for named access.'}],faqs:[{question:'What can the coordinator complete?',answer:'The coordinator can prepare and route the defined evidence packet using approved systems and examples.'},{question:'Who decides exceptions?',answer:`The ${t.owner} decides exceptions and approves any scope expansion.`},{question:'What should the first review include?',answer:'Review an ordinary record, an incomplete record, and the documented stop case.'}],tags:[t.lane,'Philippines staffing','Operations controls'],related:[{href:'/blog/Filipino-outsource-staffing-planning',label:'Staffing plan'},{href:'/blog/Filipino-outsource-staffing-onboarding-checklist',label:'Onboarding checklist'}]};
}

export const september1BlogPosts = topics.map(({slug,title,excerpt})=>({slug,title,excerpt,minutes:10}));
export const september1BlogDetails = Object.fromEntries(topics.map(t=>[t.slug,buildDetail(t)]));
