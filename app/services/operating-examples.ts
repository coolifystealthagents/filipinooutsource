type OperatingExample = { title: string; intake: string; handoff: string };

export const operatingExamples: Partial<Record<string, OperatingExample>> = {
  'executive-assistance': {
    title: 'Reviewing the calendar across the time-zone handoff',
    intake: 'A Manila-based assistant starts with approved calendar permissions, meeting rules, and a list of people who can move protected time. A meeting request missing its purpose goes back to the requester. A request that overlaps an investor call goes to the executive’s delegate with two workable options.',
    handoff: 'The assistant sends a daily note listing confirmed changes, the source of each request, and decisions waiting on the delegate. The executive keeps control of sensitive replies and appointments outside the scheduling rules.',
  },
  'customer-support-operations': {
    title: 'Taking over a queue when two shifts overlap',
    intake: 'The incoming team reviews unresolved email, chat, and phone cases at shift change. A duplicate contact is linked to the active ticket and assigned one owner. A refund request outside policy is prepared for the supervisor with the order, ticket history, and the customer’s requested outcome.',
    handoff: 'The outgoing lead hands over an exception list and pending callbacks. During training, the client’s supervisor reviews examples from each channel and confirms which cases the team can close independently.',
  },
  'bookkeeping-support': {
    title: 'Preparing a month-end review in the client’s ledger',
    intake: 'A bookkeeper checking the month-end queue in QuickBooks or Xero finds a vendor bill with two possible purchase orders and a bank entry without a matching receipt. The bookkeeper links supporting records where the evidence agrees and logs ambiguous items for the controller.',
    handoff: 'The controller receives reconciliation notes, the open AP and AR items, and the payroll documents waiting for review. The controller confirms uncertain coding, approves payments, and signs off the close. The quote depends on the ledger, transaction volume, close cadence, and review responsibilities.',
  },
  'recruitment-coordination': {
    title: 'Scheduling a hiring panel without losing candidate context',
    intake: 'The coordinator starts with a sourcing brief, approved criteria, and the hiring team’s availability. They confirm the candidate’s time zone, reserve the panel slot, send the approved instructions, and flag any missing information in the applicant system.',
    handoff: 'The agreed reporting cadence covers candidate stages, interview status, missing scorecards, and onboarding steps for candidates the employer has selected. The hiring owner reviews the evidence and retains decisions about assessment, selection, and offers.',
  },
  'digital-marketing-support': {
    title: 'Preparing a campaign release for the marketing owner',
    intake: 'A marketer hands over approved copy, channel access, a landing page, and a launch date. The assistant logs each asset, checks links and tracking fields, and sends any conflicting copy or missing approval back to the marketer before scheduling it.',
    handoff: 'The monthly activity log shows what was prepared, what was published, the source of the reported activity, and items awaiting review. The marketer approves messaging and material changes to the campaign or budget.',
  },
  'ecommerce-operations': {
    title: 'Reconciling a supplier update with an already published listing',
    intake: 'A supplier update changes a variant description and shipment date. The assistant matches the supplier’s reference to the marketplace listing, checks open orders using that variant, and drafts the approved catalog change and customer update.',
    handoff: 'The merchandising owner receives the affected listing IDs, proposed changes, and orders waiting on a stock or policy decision. The owner approves changes to price, refund exceptions, and ambiguous product attributes.',
  },
  'sales-development-support': {
    title: 'Handing a researched account from prospecting to sales',
    intake: 'The assistant checks a prospect against the buyer profile and exclusion list, records the source and date for contact fields, and verifies the company against the CRM before queuing approved outreach. Uncertain records stay in a review queue.',
    handoff: 'Sales receives the account context, outreach history, any scheduled appointment, and unresolved research questions. The reporting sample shows which records passed the agreed accuracy checks and who owns corrections. A sales lead handles qualification and commercial decisions.',
  },
  'data-processing-support': {
    title: 'Making an incoming document batch reviewable',
    intake: 'The assistant logs the source files, enters fields using the approved definitions, and checks required dates, document IDs, and duplicates. A handwritten value that could be read two ways is recorded as an exception for review.',
    handoff: 'The data owner gets the accepted batch, the number of records reviewed, corrections by field, open exceptions, and the source file references. Counts describe work actually reviewed. The owner approves any bulk correction or change to the field rules.',
  },
  'healthcare-administration': {
    title: 'Routing a scheduling request with a records exception',
    intake: 'An administrative team member uses the clinic’s approved scheduling system and minimum access. An appointment can be booked under the written scheduling rules. When a required record is missing, the team member logs the exception in the approved system and routes it to the named clinic contact.',
    handoff: 'The clinic contact receives the appointment status, the record still needed, and the owner of the follow-up. Requests involving clinical judgment, unusual disclosure, or permissions go to the designated clinician or privacy lead under the clinic’s own procedures.',
  },
};
