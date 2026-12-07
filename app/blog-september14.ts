const published = '2026-09-14' as const;

type Brief = {
  slug: string;
  title: string;
  excerpt: string;
  queue: string;
  owner: string;
  fields: string;
  boundary: string;
  scenario: string;
};

const briefs: readonly Brief[] = [];

function detail(b: Brief) {
  const sections = [
    { title:'Define the eligible queue', paragraphs:[`${b.queue} needs a written entry rule and one authoritative work list. Each item should retain ${b.fields}. Missing evidence stays visible instead of being inferred from a similar record.`,`Document the event that starts work, the action that marks administrative completion, and the named reviewer. This prevents an assistant from inheriting authority simply because an item is old or urgent.`] },
    { title:'Keep decisions with the accountable owner', paragraphs:[`The assistant may retrieve approved records, compare stated fields, apply client-defined labels, request missing documents, and assemble a review packet. The ${b.owner} keeps the consequential decision.`,`Stop when ${b.boundary}. An escalation should cite the conflicting source, identify the blocked action, and ask one question that the owner can answer.`] },
    { title:'Test the rule with a boundary case', paragraphs:[`${b.scenario} Preserve both sources and their retrieval times; do not silently choose the version that appears newest or most convenient.`,`Training should include this boundary case, one complete case, and one item with a missing required source. If reviewers choose different routes, revise the rule before increasing volume.`] },
    { title:'Limit access and exports', paragraphs:[`Provide named accounts with only the systems and actions needed for ${b.queue}. Use multifactor authentication where supported and set a removal trigger before access begins.`,`Mask personal, financial, health, legal, employment, or commercial fields that the task does not require. Store exports only in approved locations and record who received them.`] },
    { title:'Preserve corrections and handoffs', paragraphs:[`A correction log should keep the old value, new value, source, reason, actor, and event time. Replacing history with a clean final record makes later review less reliable.`,`At handoff, list items received, packets prepared, missing evidence, approaching deadlines, and the owner of each paused decision. Avoid using private chat as the only decision record.`] },
    { title:'Review a bounded first-week sample', paragraphs:[`From September 8 through September 14, 2026, review consecutive eligible items under one dated instruction version. Count completeness, source conflicts, corrections, owner questions, and exclusions rather than selecting only polished examples.`,`The result describes that queue and observation window only. It is not proof of provider quality, savings, compliance, or business impact; report outages and excluded records beside the totals.`] },
  ];
  return {
    datePublished: published, dateModified: published,
    image:{src:'/article-planning.svg',alt:`Planning board for ${b.queue}`,caption:'A bounded workflow keeps sources, decisions, access, and review ownership visible.'},
    shortAnswer:`A Filipino assistant can support ${b.queue} when eligibility, evidence, stop conditions, and the ${b.owner} are documented before live work begins.`,
    takeaways:['Define entry and completion events in writing.','Retain missing and conflicting source evidence.',`Keep consequential approval with the ${b.owner}.`,'Review consecutive work under a dated instruction version.'],
    sections,
    sourceArticleText:`${b.title}. ${b.excerpt} ${sections.flatMap(section=>section.paragraphs).join(' ')}`,
    sources:[
      {name:'National Privacy Commission: Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/',note:'Primary guidance for purpose limitation, proportionality, accuracy, and security.'},
      {name:'NIST: Digital Identity Guidelines',url:'https://pages.nist.gov/800-63-4/',note:'Primary guidance for identity, authentication, and access lifecycle controls.'},
    ],
    faqs:[
      {question:'What may the assistant complete?',answer:`The assistant may prepare, document, and route the defined ${b.queue} packet.`},
      {question:'Who decides an exception?',answer:`The ${b.owner} decides any consequential exception or approval.`},
      {question:'What should the first audit inspect?',answer:'Inspect consecutive complete, incomplete, and conflicting items against their original sources.'},
    ],
    tags:[b.queue,'Filipino outsourcing','Operations controls'],
    related:[{href:'/blog/filipino-procurement-intake-coordinator',label:'Review another controlled workflow'},{href:'/research/philippines-outsourcing-source-conflict-research-2026',label:'Read the source-conflict research'}],
  };
}

export const september14BlogPosts = briefs.map(({slug,title,excerpt}) => ({slug,title,excerpt,minutes:10,image:'/article-planning.svg'}));
export const september14BlogDetails = Object.fromEntries(briefs.map(brief => [brief.slug, detail(brief)]));
