type ServiceOperatingGuide = {
  title: string;
  start: string;
  example: string;
  handoff: string;
  question: string;
  answer: string;
};

export const serviceOperatingGuide: Record<string, ServiceOperatingGuide | undefined> = {
  "bookkeeping-support": {
    "title": "Reconcile the source trail before marking work ready",
    "start": "Start with the approved ledger, the statement cutoff and the person responsible for signing off classifications. A draft workbook should show source item, ledger ID, amount and whether a difference is a timing item or needs the controller’s judgment.",
    "example": "A recurring software charge appears twice, once on the card feed and once in an invoice batch. Link both entries as a candidate match and keep the unresolved amounts separate until the bookkeeper verifies the correct treatment.",
    "handoff": "Hand over a source-indexed reconciliation with unmatched lines, receipt gaps, and reviewer status. The controller retains posting and payment authority and can trace why a row was excluded.",
    "question": "What happens when a receipt is missing?",
    "answer": "Keep the statement entry visible, request the approved supporting record and flag the classification for review before any posting decision."
  },
  "customer-support-operations": {
    "title": "Turn approved policies into a ticket workflow",
    "start": "Agree which channels and queue hours are covered, what information agents may use to verify a request, and what questions need a transfer. A first calibration batch should include ordinary requests, pending decisions and high-priority escalations.",
    "example": "A customer sends a screenshot of an invoice through public social messaging. Move the case to the approved private channel, log the public contact according to policy and avoid repeating account details in the public reply.",
    "handoff": "Return a categorized ticket list, quality notes, recurring issues and a clear owner for each pending decision. Preserve the original interaction IDs so the manager can review selected cases without gathering the history again.",
    "question": "Who decides whether a refund goes through?",
    "answer": "Apply the merchant’s published handling procedure and route an authorization request to the permitted retailer or finance owner whenever the approved rules require it."
  },
  "data-processing-support": {
    "title": "Define a row the receiving system can accept",
    "start": "Document required fields, source priority, allowed transformations and how duplicates are recognized. Provide an approved validation sample and reserve a separate review queue for values that cannot be safely converted.",
    "example": "A file uses one header for both a regional identifier and a distribution code. Preserve the original header and sample rows, then ask the data owner to confirm the target mapping before importing.",
    "handoff": "Deliver the validated file, import-ready records, rejects and row-level source references. Summarize control totals and document any manual correction so the owner can reconcile the output to the source.",
    "question": "Can the team estimate missing values?",
    "answer": "Use only documented transformations. Mark missing or ambiguous values for review unless the data owner has supplied an approved default and told you when to use it."
  },
  "digital-marketing-support": {
    "title": "Make the publishing checklist reflect the real approval chain",
    "start": "Agree where campaign briefs live, which claims and assets have approval, and how links and tracking are checked. Record who approves the final copy and who can publish in each channel.",
    "example": "A promotion changes while a scheduled email still points to the old landing page. Compare the approved campaign brief and staging links, record every affected message and pause publication until the campaign lead confirms the new terms.",
    "handoff": "Hand back an editorial calendar with asset versions, publication status, quality checks and pending owner decisions. Keep the published URL with the approved content version for later troubleshooting.",
    "question": "Can this role authorize ad spend?",
    "answer": "Use the designated budget owner for spend, audience or material offer changes. The support role can prepare and validate the campaign materials within the approved scope."
  },
  "ecommerce-operations": {
    "title": "Establish which system owns each order update",
    "start": "Map the source of order status, inventory, buyer communication and return history. Clarify which values agents can correct directly and which decisions are owned by the merchant or fulfillment partner.",
    "example": "A marketplace shows an item in stock while the picking system has a hold. Capture the order reference and both inventory statuses, route the mismatch to the fulfillment owner and use the approved pending response.",
    "handoff": "Return a daily report with open orders, stock discrepancies, returns waiting on approval and escalation owners. Each exception should point to the relevant order and source event.",
    "question": "What happens if a product listing changes during an active order?",
    "answer": "Record the version the buyer saw and send the difference to the catalog owner. Apply approved tracking steps without independently changing the buyer’s terms."
  },
  "executive-assistance": {
    "title": "Work from the executive’s permission and priority map",
    "start": "Collect the principal’s scheduling constraints, typical inbox treatments, priority contacts and conditions for escalation. Build examples of requests that can be resolved within delegated authority and those that require a decision.",
    "example": "A supplier asks an executive to join a call during a protected preparation period. Verify the deadline and attendance options, prepare a brief for the principal, and wait for the scheduling decision that the rules reserve.",
    "handoff": "Provide a compact executive pack with upcoming commitments, decisions, and follow-ups. Keep request history accessible so a backup assistant can read the current status before approaching participants.",
    "question": "What can a backup assistant see?",
    "answer": "Agree role-based access and share the current task record, next step, and escalation owner. Keep personal calendars and sensitive correspondence limited to authorized people."
  },
  "healthcare-administration": {
    "title": "Define the allowed administrative queue before granting access",
    "start": "Identify which demographic, scheduling or payer details the administrative task needs and how to verify them through approved sources. Clarify the difference between recording a payer response and making a clinical or coverage decision.",
    "example": "Two records show inconsistent appointment eligibility dates. Keep both references in the restricted case record, identify the affected appointment and ask the designated clinical or billing reviewer to resolve the conflict before any promises are made.",
    "handoff": "Return an appointment or verification worklist, a dated source trail and a review queue for incomplete requests. Ensure authorized staff can locate the original source without circulating private records outside the approved system.",
    "question": "Can the assistant interpret coverage or clinical eligibility?",
    "answer": "Use the organization’s authorised reviewer for decisions and interpretation. The assistant can collect documentation, record responses and flag inconsistencies through approved channels."
  },
  "property-management-support": {
    "title": "Connect resident communications to the property record",
    "start": "Agree approved channels, response templates and urgent maintenance rules. Connect each inquiry to the authorized resident or property record and keep responsibility for notices, terms and dispatch decisions with the designated manager.",
    "example": "A tenant requests an update on a recurring leak after the work order was marked complete. Check the job history, retain the earlier completion note and route the continuing issue to the maintenance lead under the agreed urgency rules.",
    "handoff": "Provide a resident and vendor follow-up log with request date, property reference, last update and next action. Keep decisions that require manager authorization in a visible queue instead of treating a promised follow-up as a closed case.",
    "question": "Who can send a formal resident notice?",
    "answer": "The property manager or authorized reviewer approves notices. Support staff can prepare drafts and document approved communication using the established policy."
  },
  "recruitment-coordination": {
    "title": "Keep each candidate stage tied to an approved requisition",
    "start": "Open the recruiting queue with assigned dates, assessment owners and the authorized ways to contact applicants. Separate scheduling, document receipt and collection of feedback from independent candidate evaluation.",
    "example": "An interviewer adds an unscheduled assessment after a candidate accepted the meeting. Route the change to the recruiting owner and send updated instructions only after the new assessment step is approved.",
    "handoff": "Return a status report with calendar links, stage completion and delayed reviews. Preserve restricted source records and keep work moving by naming the owner of each unanswered decision.",
    "question": "Can support staff create screening criteria?",
    "answer": "The employer defines criteria and eligibility decisions. The coordinator can maintain the approved checklist and flag missing or conflicting information for authorised review."
  },
  "sales-development-support": {
    "title": "Preserve contact preference and CRM ownership",
    "start": "Define approved accounts, allowed outreach channels, contact data sources and who owns the next sales action. Establish a review path for duplicates, opt-outs and ambiguous ownership before the first worklist is distributed.",
    "example": "A prospect requests no further email but offers a business referral. Record the opt-out immediately and give the referral to the campaign owner for review under the approved outreach policy.",
    "handoff": "Return an activity report with source, stage, next action and owner for each active record. Flag requests that require a commercial decision rather than turning outreach progress into unsupported pipeline claims.",
    "question": "What defines a sales-ready handoff?",
    "answer": "Agree the minimum verified facts and contact permissions with the sales lead. Include outstanding questions and the activity history so the owner can choose the next step."
  }
};
