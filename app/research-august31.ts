import type { ResearchPost } from './fleet-data';

type Study = {
  slug:string; title:string; cluster:string; question:string; finding:string; caseStudy:string;
  sourceName:string; sourceUrl:string; sourceScope:string; limitations:string; fields:string[];
};

const studies: readonly Study[] = [];

function buildStudy(study: Study): ResearchPost {
  const sections = [
    { heading:'Research question and decision boundary', paragraphs:[study.question, `${study.finding} The research question is deliberately narrower than “can this work be outsourced?” It asks which evidence can be prepared repeatably and which conclusion remains with a client-side owner.`] },
    { heading:'Source scope and reading method', paragraphs:[`The anchor publication is ${study.sourceName}. Its scope is: ${study.sourceScope}`, `The method records the source publisher, publication or reference period, population or subject, definition used, and the claim the source can support. The operational interpretation is then labeled separately. A public authority can establish context without endorsing FilipinoOutsource.com or a particular staffing arrangement.`] },
    { heading:'Evidence fields for a reproducible handoff', paragraphs:[`The proposed record contains ${study.fields.join(', ')}. Each field carries a source location, checking time, and status so another reviewer can retrace the preparation.`, `A missing field remains missing; it does not become a negative finding. A reported statement remains attributed to its speaker. A calculation shows its inputs. An owner decision records the person and effective time. Those distinctions reduce false certainty when a queue crosses Philippine and client working hours.`], bullets:study.fields },
    { heading:'Applied case analysis', paragraphs:[study.caseStudy, `The coordinator first preserves the original records, then links duplicates, states the exact disagreement, and routes one focused question. The coordinator does not select the more convenient source, infer approval from silence, or communicate a consequential outcome. The client-side owner decides what governs and records that decision in the approved system.`] },
    { heading:'Sampling and measurement', paragraphs:[`A first-cycle review should include one ordinary item, one incomplete item, and the case above. For each sample, compare the written rule, source fields, access used, status, escalation, and reviewer correction.`, `Useful measures are items received, missing-source fields, conflicts, duplicates, returns, owner waits, and age of unresolved decisions. These describe preparation and queue condition. They do not prove accuracy, compliance, savings, response speed, customer satisfaction, worker quality, or a future business result.`] },
    { heading:'Limitations', paragraphs:[study.limitations, `The field list is a proposed operating control, not a claim that six fields are sufficient for every buyer. Public pages can move or change, definitions may differ across systems, and an official source can still be too broad for a company-specific conclusion. A qualified owner should review sensitive legal, privacy, security, financial, employment, health, or safety questions.`] },
    { heading:'Evidence-led conclusion', paragraphs:[`The evidence supports a bounded preparation role: collect approved sources, preserve disagreements, minimize access, and give the owner a reproducible question. It does not support transferring the owner’s judgment merely because the record is organized.`, `For FilipinoOutsource.com buyers, the practical test is whether a second reviewer can trace each consequential field and explain the stop rule without private context. If not, narrow the queue or improve the example before adding volume.`] },
  ];
  return {
    slug:study.slug,title:study.title,excerpt:`A source-backed analysis of ${study.question.charAt(0).toLowerCase()+study.question.slice(1)}`,
    published:'August 31, 2026',datePublished:'2026-08-31',readTime:'10 minute read',cluster:study.cluster,
    cardHighlight:study.finding,keyTakeaways:[study.finding,'Source facts, operating interpretation, and owner decisions should remain separate.','A normal, incomplete, and stop-case sample make the workflow testable.','Queue measures are not business-outcome claims.'],
    stats:[{label:'Evidence fields',value:String(study.fields.length),width:78},{label:'Review samples',value:'3',width:58},{label:'Decision owner',value:'1',width:38}],
    graphicCaption:`A bounded evidence model for ${study.title.replace(' Research 2026','').toLowerCase()}.`,sections,
    table:{heading:'Evidence-to-owner handoff',headers:['Stage','Record','Boundary'],rows:[['Intake',study.fields.slice(0,2).join(' and '),'Preserve source and wording'],['Preparation',study.fields.slice(2,4).join(' and '),'Label gaps and conflicts'],['Decision',study.fields.slice(4).join(' and '),'Named owner decides']]},
    methodology:`Qualitative source-scope analysis using ${study.sourceName} as the anchor publication. The method separates source claims from a proposed FilipinoOutsource.com workflow, applies the fields to one hypothetical exception, and states limitations. It does not measure provider performance or establish compliance.`,
    faq:[{q:'Does this research approve a specific workflow?',a:'No. It provides a source-backed preparation model; the buyer’s authorized owner must approve the actual workflow and access.'},{q:'Why use three samples?',a:'An ordinary, incomplete, and stop-case sample exposes gaps that a normal example alone may hide.'}],
    sources:[{name:study.sourceName,url:study.sourceUrl},{name:'National Privacy Commission: Data Privacy Act',url:'https://privacy.gov.ph/data-privacy-act/'},{name:'Philippine Statistics Authority: Labor Force Survey',url:'https://psa.gov.ph/statistics/labor-force-survey/index'}],
    related:[{label:'Build a staffing plan',href:'/blog/Filipino-outsource-staffing-planning'},{label:'Use the onboarding checklist',href:'/blog/Filipino-outsource-staffing-onboarding-checklist'},{label:'Review data processing support',href:'/services/data-processing-support'}]
  };
}

export const august31ResearchPosts: readonly ResearchPost[] = studies.map(buildStudy);
