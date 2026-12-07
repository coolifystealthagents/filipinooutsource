import type { ResearchPost } from './fleet-data';

const date = '2026-09-18' as const;
const checked = 'Accessed September 18, 2026';

type Topic = {
  slug: string; title: string; excerpt: string; cluster: string; question: string;
  facts: readonly string[]; application: readonly string[]; uncertainty: string;
  sources: readonly { name: string; url: string }[];
  service: { heading: string; copy: string; label: string; href: string };
  related: readonly { label: string; href: string }[];
};

const topics: readonly Topic[] = [];

function makePost(t: Topic): ResearchPost {
  const factText = t.facts.map((fact, index) => `${index + 1}. ${fact}`).join(' ');
  const appText = t.application.map((item, index) => `${index + 1}. ${item}`).join(' ');
  return {
    slug: t.slug, title: t.title, excerpt: t.excerpt, published: 'Published September 18, 2026',
    datePublished: date, readTime: '11 minute read', cluster: t.cluster,
    cardHighlight: t.application[0],
    keyTakeaways: [t.facts[0], t.application[0], t.uncertainty],
    stats: [
      { label: 'Primary sources', value: String(t.sources.length), width: 82 },
      { label: 'Operating tests', value: String(t.application.length), width: 68 },
      { label: 'Decision owner', value: 'Named', width: 54 }
    ],
    graphicCaption: 'A planning framework showing source coverage and operating checks. Bar widths are illustrative, not measured performance results.',
    sections: [
      {
        heading: 'The buyer decision this research addresses',
        paragraphs: [
          t.question,
          `This is a desk study for companies considering Philippines-based support. It translates public primary sources into questions a buyer can take into scoping, contracting, onboarding, and review. It does not rate providers or workers, estimate savings, or promise an outcome. The narrow aim is to make a consequential decision inspectable before work begins.`,
          `The distinction between fact and application matters. Government sources establish rules, definitions, or public guidance within their scope. The workflow recommendations in this article are FilipinoOutsource.com’s analysis of how a buyer might preserve evidence and ownership. They are not statements by the source institutions, and those institutions have not reviewed or endorsed this article.`
        ]
      },
      {
        heading: 'What the primary sources establish',
        paragraphs: [
          factText,
          `These propositions should be read together rather than reduced to a single checklist item. A signed document, paid invoice, completed ticket, or available worker can prove one event while leaving the governing decision unresolved. The buyer needs evidence that identifies the responsible party, applicable rule, source date, affected record, and next owner.`,
          `Source currency also has a boundary. Each source below was checked on September 18, 2026, but a public page may later be amended, replaced, or supplemented. Before relying on the framework for a live decision, the accountable owner should check the current issuance and any facts specific to the company, employment relationship, data flow, location, or event.`
        ]
      },
      {
        heading: 'From authority to an operating record',
        paragraphs: [
          appText,
          `A useful operating record is small enough to use and complete enough to audit. At minimum it should identify the item, source, observed time, governing instruction, action taken, action deliberately not taken, exception, decision owner, requested response, and final disposition. When a value changes, retain the former value and reason rather than silently overwriting it.`,
          `The record should distinguish four layers: a source fact, a worker’s transcription, an operational classification under an approved rule, and an owner’s decision. Combining those layers creates false certainty. Separating them lets a reviewer correct a copied value without rewriting policy, or revise a policy without pretending the earlier source never existed.`
        ]
      },
      {
        heading: 'A five-case validation before scale',
        paragraphs: [
          `Test the proposed workflow on five consecutive, appropriately redacted cases rather than five polished examples selected after the result is known. Include the first five cases after a declared start point and retain incomplete, paused, and conflicting records. Consecutive review does not produce a market benchmark, but it exposes whether the instruction works at the edges.`,
          `The sample should contain, where naturally present, a complete case, a missing-field case, a source conflict, an authorization boundary, and a timing problem. Do not manufacture sensitive data or force every category to appear. Record which category was absent. A reviewer should be able to reproduce the status using the cited source and written rule, without relying on a private chat.`,
          `For each case, ask whether the input was necessary, access was appropriate, the output matched the source, uncertainty was labeled, the stopped action was visible, and the escalation question went to someone authorized to answer it. Disagreement between reviewers is a finding: document it and improve the rule before increasing volume.`,
          `A passing sample does not prove future compliance or quality. It only shows that the current instruction was usable for that bounded set. Repeat the review after a system, policy, source, location, data category, schedule, or responsible owner changes.`
        ]
      },
      {
        heading: 'Access, handoff, and correction controls',
        paragraphs: [
          `Access should follow the required output. Give a named account only the systems, records, and functions needed for the approved task. Avoid shared credentials, broad exports, standing administrator rights, and personal-data fields kept merely because they are available. Record the approver, grant time, review date, removal trigger, and completion evidence.`,
          `Every handoff needs a receiving owner and a usable state. “Done” is not a state when an exception remains. Record completed work, unresolved items, evidence links, deadlines, customer or worker impact, and the next permitted action. If the receiver is unavailable, route to a declared backup instead of asking the support role to infer authority.`,
          `Correction history is part of the evidence. Preserve the original identifier, old value, new value, source for the change, actor, timestamp, reason, and downstream notification. A neat final record without its correction path can conceal whether an earlier decision or message used the wrong state.`,
          `Metrics should describe the process honestly: cases sampled, missing sources, conflicting sources, paused actions, reviewer disagreements, corrections, and unresolved owner decisions. Do not turn a five-case review into an accuracy rate, provider comparison, productivity claim, or claim about Filipino workers generally.`
        ]
      },
      {
        heading: 'Responsibility boundary and uncertainty',
        paragraphs: [
          t.uncertainty,
          `An assistant may retrieve approved records, transcribe defined fields, apply a written administrative label, prepare a comparison, and route a focused question. The accountable employer, controller, client manager, counsel, privacy professional, payroll professional, safety lead, or other qualified owner retains decisions that affect rights, pay, classification, security, legal compliance, safety, or commercial commitments.`,
          `Escalation should state the conflict, evidence already checked, action paused, deadline, affected party, and one question within the owner’s authority. It should not ask the owner to reconstruct the entire file, and it should not hide urgency behind a generic “please advise.” A response becomes part of the record with its author and time.`,
          `If no qualified owner exists, the workflow is not ready to scale. More staffing does not cure missing authority. The appropriate next step is to narrow the task, remove sensitive access, pause the consequential action, and obtain professional advice where the decision requires it.`
        ]
      },
      {
        heading: 'Buyer implementation sequence',
        paragraphs: [
          `First, write the exact output and why it is needed. Second, map the authoritative inputs and minimum fields. Third, name the reviewer and every decision that remains outside the support role. Fourth, set access and retention to the smallest practical scope. Fifth, run the consecutive sample and record disagreements. Sixth, revise the instruction and only then decide whether to expand volume.`,
          `The commercial discussion should mirror the operating design. Ask who employs or contracts with the worker, who supervises daily work, who owns each system, who responds to incidents, who supplies backup coverage, and what evidence the buyer receives. Avoid assuming that an agency label answers questions the underlying agreement does not address.`,
          `During the first month, review exceptions more closely than throughput. A queue with few escalations may be clear, or workers may be guessing. Sample source-to-output accuracy and ask why work was not escalated. Reward visible uncertainty and timely stops when the instruction requires them.`,
          `At the end of the first review period, keep a decision register: what changed, why, which source supported the change, who approved it, and when it will be revisited. This turns onboarding into a controlled learning cycle rather than a one-time transfer of undocumented manager habits.`
        ]
      }
    ],
    methodology: `Qualitative desk review of ${t.sources.length} primary Philippine government sources, checked September 18, 2026. The analysis separated explicit source statements from buyer-side workflow inferences, then tested the proposed record against complete, missing, conflicting, authorization-boundary, and timing scenarios. No provider, worker, client, production system, personal data, pricing, or operating outcome was studied. The method cannot establish prevalence, performance, legal compliance, or causation.`,
    faq: [
      { q: 'Is this legal, payroll, privacy, safety, or tax advice?', a: 'No. It is a buyer-side research and workflow framework. Qualified advisers and accountable owners must decide how current rules apply to the real facts.' },
      { q: 'Does a five-case sample prove performance?', a: 'No. It tests whether a written instruction is usable on a bounded set and makes exclusions and disagreement visible.' },
      { q: 'What should the support role own?', a: 'Approved evidence gathering, defined administrative fields, status preparation, correction records, and focused escalation,not consequential decisions outside written authority.' },
      { q: 'When should the workflow be reviewed again?', a: 'After a change in law or guidance, purpose, system, data, location, schedule, responsible owner, or recurring exception pattern.' }
    ],
    sources: t.sources, related: t.related, serviceHandoff: t.service, heroImage: '/article-planning.svg'
  };
}

export const september18ResearchPosts: readonly ResearchPost[] = topics.map(makePost);
