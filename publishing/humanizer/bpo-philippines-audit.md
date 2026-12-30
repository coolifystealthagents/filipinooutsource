# Humanizer audit: BPO Philippines

Policy: plain-language-humanizer-2026-12-08. Skill commit a32f24407364c74c812b43c15926d638bee1e072.

Source: the saved pre-edit draft `publishing/2026-12-29/before-bpo-philippines.md` (sha256 d2210fd5965151357b8be601defdae63b1a5ded47406dd78447ee7309cc7e8c6). Final reviewed prose: `publishing/2026-12-29/bpo-philippines.md` (sha256 55b6acb6c14595a4111cb6280fbd7b901c89ac97e82ef1faf748bde5180d2ae2). All three passes ran in order on the whole article: humanize, audit, final_fix.

## Metrics (humanizer_gate.metrics)
- Before: 1,135 prose words, 79 sentences, average 14.37 words per sentence, estimated grade 9.54, 8 sentences over 25 words.
- After: 1,176 prose words, 112 sentences, average 10.50 words per sentence, estimated grade 3.32, 0 sentences over 25 words. Total article words including headings and table: 1,370, inside the 1,100 to 1,700 sheet range.
- Every body paragraph has 2 or 3 sentences. No em dashes or en dashes.
- Audit-feedback repair on 2026-12-30: replaced the unsupported line "It pays wages to millions of staff" in Community and Economic Impact with "It pays wages to roughly 1.3 million staff, based on a 2024 Wikipedia estimate." The cited 2024 estimate matches the roughly 1.3 million staff figure already used in Industry Growth and keeps it separate from IBPAP's 1.9 million talent-pool count. The sentence still fits the 25-word limit, and the paragraph stays at three sentences.

## Tells marked in the audit pass
- Long stacked sentences (over 25 words) in the intro, services, growth, impact, and community sections hid several ideas in one breath. Split each into two or three short sentences with one idea per sentence.
- Jargon and formal terms: "knowledge process outsourcing", "medical transcription", "real-time work", "multinational call center", "digitally-enabled and customer-centric services", "export revenue", "Philippines Development Plan", "priority development areas". Replaced with short everyday wording ("expert work", "typing doctor notes", "live work", "a firm from many lands", "work that runs on tech and puts the client first", "new cash into the country", "the national plan", "a top growth area") while keeping each fact.
- Inline link verification notes ("checked December 29, 2026") appeared in public prose. Removed from the article body per the owner rule to keep verification dates private; source URLs remain as inline links and in the review source ledger.
- Unverified-looking phrase "This guide explains..." was rewritten into two direct, short paragraphs.
- Heading "Sources" with a dated source ledger at the end of the draft was removed from the public article. Citations stay inline at the claims, and the full ledger lives in the review evidence instead of a page section that would enter the ToC.

## What changed in the final_fix pass
- Split five-sentence paragraphs into two-sentence and three-sentence paragraphs across Key Services, Industry Growth, Community, and Resources.
- Moved the three-sentence BPO definition to the article lead above Short answer so the page matches the site's structured lead, Short answer, and What to settle first order.
- Replaced "pipeline" with "sales pipe", "benefits and promotion paths" with "perks and paths to a raise", and "work conditions deserve honest attention" with "Work life needs a fair look too".
- Rewrote the resource bullet list as short prose paragraphs so the page renders the same readable list items without raw Markdown dashes.
- Kept the phone, chat, claim, and back-office definition, all five outline H2 headings, the required asset heading, the executive assistance handoff paragraph with its internal link, and the r/BPOinPH community section.
- Fixed a typo ("cal plans") and made the handoff advice concrete with a small-test step.

## Section review (all headings checked in order)
- BPO Philippines: H1 kept exact from the sheet metadata.
- Short answer: three plain sentences defining BPO and the Philippine hub.
- What to settle first: four short bullets, no filler.
- Introduction to the BPO Industry in the Philippines: kept the 1.9 million talent workforce and $40 billion revenue figures attributed to IBPAP, and the English skills, time zone, and college-degree worker pool points. Removed "checked" dates.
- Key Services Offered by Philippine BPO Companies: kept customer support, sales and lead work, back-office admin, finance and accounting, and IT services. Kept the eight Wikipedia sub-sectors in plain words and the handoff advice with the executive assistance link.
- Concrete Example: Overview of popular BPO service categories: kept the illustrative-only note and the six-row table; no prices or measured claims added.
- Industry Growth and Market Trends: kept the 1995 law, 1997 SYKES opening, 2004 101,000 workers, first quarter 2014 over 930,000, the 2024 $38.7 billion and 1.3 million Wikipedia figures, the IBPAP $40 billion and 1.9 million figures, the Roadmap 2028 $59 billion target, the Can You HackIT 2026 hackathon, Republic Act 11927, and the Outsource Accelerator limits.
- Community and Economic Impact: kept spending on rent, food, rides, and family needs; export cash; national plan priority; the 2012 Asian Development Bank weak-link finding per Wikipedia; call-center work-condition findings; and skill building.
- Resources and Communities like r/BPOinPH: kept the Reddit community note, the personal-opinion caveat, and the IBPAP, Outsource Accelerator, PEZA, DOLE, TESDA, and job-board resources plus staff and buyer checks.

## Fact preservation
- All names, dates, dollar figures, worker counts, laws, and link targets match the before draft: IBPAP 1.9 million and $40 billion, Roadmap 2028 $59 billion, Can You HackIT 2026, $38.7 billion and 1.3 million (2024, Wikipedia), 101,000 (2004), over 930,000 (Q1 2014), SYKES 1997, Special Economic Zone Act 1995, Republic Act 11927, 2012 Asian Development Bank report, PEZA, DOLE, TESDA, r/BPOinPH, and https://filipinooutsource.com/services/executive-assistance.
- The service table stays labeled as an illustrative example. No prices, survey results, quotes, or new claims were added.
- The 2026-12-30 repair removes the unsupported "millions of staff" multiplier and replaces it with the already cited 2024 Wikipedia estimate of roughly 1.3 million staff. It does not treat IBPAP's 1.9 million talent-pool figure as a worker count or mix the two definitions.
