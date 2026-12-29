(function () {
  const SITE_ORIGIN = 'https://www.aaccounting.me';
  const INSIGHTS_BASE = '/insights';

  const PAGE_TO_PATH = {
    home: '/',
    services: '/services',
    'service-vat': '/services/vat',
    'service-corporate-tax': '/services/corporate-tax',
    'service-bookkeeping': '/services/bookkeeping',
    'service-audit-support': '/services/audit-support',
    'service-valuations': '/services/valuations',
    'service-transaction-advisory': '/services/transaction-advisory',
    'service-cfo': '/services/cfo-services',
    'service-financial-statements': '/services/financial-statements',
    'service-tax-planning': '/services/tax-planning',
    'service-ct-filing': '/services/corporate-tax-filing',
    'service-vat-filing': '/services/vat-return-filing',
    'service-vat-refund': '/services/vat-refund',
    'service-tax-advisory': '/services/tax-advisory',
    'service-transfer-pricing': '/services/transfer-pricing',
    'service-vat-registration': '/services/vat-registration',
    'service-fixed-asset-tagging': '/services/fixed-asset-tagging',
    'service-forensic-accounting': '/services/forensic-accounting',
    'service-internal-controls': '/services/internal-controls',
    'service-financial-modelling': '/services/financial-modelling',
    'service-feasibility-studies': '/services/feasibility-studies',
    'service-strategic-advisory': '/services/strategic-advisory',
    'e-invoicing': '/e-invoicing',
    'einv-deadline': '/e-invoicing/30-october-2026',
    industries: '/industries',
    'industry-real-estate': '/industries/real-estate',
    'industry-construction': '/industries/construction',
    'industry-trading': '/industries/trading',
    'industry-hospitality': '/industries/hospitality',
    'industry-ecommerce': '/industries/ecommerce',
    'industry-manufacturing': '/industries/manufacturing',
    'location-abu-dhabi': '/locations/abu-dhabi',
    'location-sharjah': '/locations/sharjah',
    'location-ajman': '/locations/ajman',
    'location-ras-al-khaimah': '/locations/ras-al-khaimah',
    'location-fujairah': '/locations/fujairah',
    'location-umm-al-quwain': '/locations/umm-al-quwain',
    about: '/about',
    insights: '/insights',
    careers: '/careers',
    contact: '/contact',
    privacy: '/privacy',
    terms: '/terms',
    tools: '/tools',
    'tool-gratuity': '/tools/gratuity-calculator',
    'tool-vat': '/tools/vat-calculator',
  };

  const PATH_ALIASES = {
    '/service-vat': 'service-vat',
  };

  // Tool pages load their body from dist/tools/<slug>.<hash>.js (scripts/build.mjs).
  // page id -> chunk slug. Keep in sync with prerender.py's mirror.
  const TOOL_SLUGS = { 'tool-gratuity': 'gratuity-calculator', 'tool-vat': 'vat-calculator' };
  // Pages that mount a tool with <ToolEmbed>: page id, or 'insight:<slug>' for a
  // note. prerender.py (TOOL_HOSTS, kept in sync) loads the tool's libraries and
  // chunk on those pages so the first render already has the tool.
  const TOOL_HOSTS = { 'insight:uae-vat-5-percent-primer': ['vat-calculator'] };

  // 'insight' is a valid page id (single-article view) but has no fixed entry in
  // PAGE_TO_PATH — its URL is /insights/<slug>, resolved via pathForInsight().
  const VALID_PAGES = new Set([...Object.keys(PAGE_TO_PATH), 'insight']);

  // ---- Insights registry: single source of truth for every article card ----
  // `published: true` articles have a written body in page-other.jsx; the rest
  // render an honest "in preparation" state so a card never shows the wrong note.
  const INSIGHTS = [
    {
      slug: 'md-269-e-invoicing-exclusions',
      seoTitle: 'Ministerial Decision 269 of 2026: New E-Invoicing Exclusions', seoDesc: 'MD 269 of 2026 rewrites the e-invoicing exclusions: board member duties, individuals who are not Taxable Persons, and imports under AED 1,000 to 30 June 2027.',
      tag: 'E-Invoicing', date: '21 Dec 2026', added: '22 Dec 2026', read: '5 min',
      title: 'Three new e-invoicing exclusions: Ministerial Decision 269 of 2026 rewrites the list.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'Ministerial Decision No. 269 of 2026 (issued 10 December 2026) amending Ministerial Decision No. 243 of 2025 on the Electronic Invoicing System; Ministerial Decision No. 197 of 2026; Ministry of Finance announcement of 21 December 2026',
      excerpt: 'Ministerial Decision 269 of 2026 replaces the list of transactions excluded from UAE e-invoicing. Three cases are added: duties a board member performs for the board or its sub-committees, business transactions of an individual who is not a Taxable Person, and imports with a customs value of AED 1,000 or less cleared through a VAT-registered import agent by 30 June 2027. The full list as it now reads, and what to set up before go-live.',
      chips: ['Board members', 'Imports ≤ AED 1,000', 'To 30 Jun 2027'],
      published: true,
    },
    {
      slug: 'cash-payments-input-vat-2027',
      seoTitle: 'Ministerial Decision 256 of 2026: Cash Purchases and Input VAT', seoDesc: 'From 1 January 2027: AED 100,000 a supply and AED 1 million in 12 months. The cash thresholds for input VAT, what counts as cash, and what to do now.',
      tag: 'VAT', date: '21 Dec 2026', read: '5 min',
      title: 'Cash-paid purchases and input VAT from 1 January 2027: Ministerial Decision 256 sets the threshold.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'Ministerial Decision No. 256 of 2026 on the Financial Threshold and Controls Relating to Disallowance of Input Tax Recovery Where the Consideration is Paid, or Intended to be Paid, in Cash; Article 54(3) of Cabinet Decision No. 52 of 2017 as added by Cabinet Decision No. 149 of 2026; FTA Decision No. 13 of 2026',
      excerpt: 'Ministerial Decision 256 of 2026 puts a figure on the cash rule in Article 54(3) of the VAT Executive Regulation: no input VAT on a supply paid, or intended to be paid, in cash above AED 100,000, with a second threshold of AED 1,000,000 for all such supplies in 12 consecutive months. It applies to supplies dated on or after 1 January 2027. What counts as cash, the rule against splitting, and what to do before January.',
      chips: ['AED 100,000', 'AED 1m in 12 months', 'From 1 Jan 2027'],
      published: true,
    },
    {
      slug: 'tax-procedures-law-amendments-2026',
      seoTitle: 'UAE Tax Procedures Law Amendments 2026: Decree-Law 15 of 2026', seoDesc: 'Federal Decree-Law 15 of 2026: substance over form in FTA audits, voluntary disclosure limits, six months to correct estimated assessments, refunds held.',
      tag: 'Compliance', date: '11 Dec 2026', added: '22 Dec 2026', read: '7 min',
      title: 'The Tax Procedures Law changes: substance over form, voluntary disclosures and refunds under Decree-Law 15 of 2026.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'Federal Decree-Law No. 15 of 2026 amending Federal Decree-Law No. 28 of 2022 on Tax Procedures (consolidated text as published by the Ministry of Finance, December 2026), Arts 10(3), 16(5), 17, 18, 23(2)(a), 26(1), 29(5), 38(5), 39, 40, 46, 50(3), 52 and 55 bis, and Art 28; Ministry of Finance announcement of 11 December 2026',
      excerpt: 'Federal Decree-Law No. 15 of 2026, issued on 2 October and announced on 11 December, amends the Tax Procedures Law behind every VAT and Corporate Tax return. An auditor may now accept a tax treatment on other evidence when documents are missing; a voluntary disclosure can no longer reduce tax the FTA has assessed; an estimated assessment must be amended for new documents within six months; reconsideration can take late evidence for a reason; and refunds may be held while transactions are verified.',
      chips: ['Substance over form', 'Six-month window', 'Refunds held'],
      published: true,
    },
    {
      slug: 'ctp013-ctp014-tax-loss-transfer',
      seoTitle: 'FTA CTP013 and CTP014: Transferring Corporate Tax Losses', seoDesc: 'FTA CTP013 and CTP014: one owner must hold 75% of both companies, unbroken from the start of the loss period to the end of the period the loss is used.',
      tag: 'Corporate Tax', date: '27 Nov 2026', added: '22 Dec 2026', read: '5 min',
      title: 'Moving a tax loss between companies: one 75% owner, without a break, under FTA clarifications CTP013 and CTP014.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'FTA Public Clarifications CTP013 and CTP014 (27 November 2026); Articles 37 to 39 of Federal Decree-Law No. 47 of 2022 on the Taxation of Corporations and Businesses',
      excerpt: 'Two FTA Public Clarifications of 27 November settle how the 75% ownership test works when a Corporate Tax loss moves between companies under Article 38. CTP013: the 75% must be held by one owner, so two 50% shareholders do not qualify. CTP014: the ownership must run from the start of the period in which the loss arose to the end of the period in which it is used, with the FTA’s examples for a new subsidiary and a mid-year acquisition.',
      chips: ['One 75% owner', 'No aggregation', 'Continuous ownership'],
      published: true,
    },
    {
      slug: 'taxp010-free-zone-designated-zone',
      seoTitle: 'FTA TAXP010: Free Zone vs Designated Zone (CT, VAT, Excise)', seoDesc: 'FTA TAXP010: a VAT designated zone is not automatically a Corporate Tax designated zone. The four zone tests, and what free-zone distributors must check.',
      tag: 'Corporate Tax', date: '12 Oct 2026', read: '6 min',
      title: 'Free zone or designated zone? One address, three tax answers: FTA Public Clarification TAXP010.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'FTA Public Clarification TAXP010, Free Zones and Designated Zones for Tax Purposes (October 2026); Federal Decree-Law No. 47 of 2022, Art 1; Cabinet Decision No. 100 of 2023, Art 1; Ministerial Decision No. 229 of 2025, Arts 2 and 5; VAT Executive Regulation, Art 51(1); Excise Tax Executive Regulation, Art 15(2)',
      excerpt: 'FTA Public Clarification TAXP010 (October 2026) separates four tests: the Corporate Tax free zone, the Corporate Tax designated zone, the VAT designated zone and the Excise designated zone. A VAT designated zone is not automatically a Corporate Tax designated zone, and a Qualifying Free Zone Person earns 0% on distribution only when it distributes in or from a Corporate Tax designated zone. What to confirm, with whom, and why the answer reaches back to earlier periods.',
      chips: ['Four tests', 'Distribution', 'VAT Article 51(1)'],
      published: true,
    },
    {
      slug: 'fta-decision-17-employee-benefits-input-vat',
      seoTitle: 'FTA Decision 17 of 2026: VAT on Staff Housing & Benefits', seoDesc: 'FTA Decision 17 of 2026: the six cases, from staff housing to phones and parking, in which input VAT on contract or policy benefits stays recoverable.',
      tag: 'VAT', date: '28 Sep 2026', updated: '21 Dec 2026', read: '7 min',
      title: 'Staff benefits and input VAT from 1 October: the six cases in FTA Decision 17 of 2026, and the cash-allowance test.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'FTA Decision No. 17 of 2026 on the Cases and Conditions for the Recovery of Input Tax Incurred on Employee Expenses; Article 53 of Cabinet Decision No. 52 of 2017, the Executive Regulation of Federal Decree-Law No. 8 of 2017 on VAT, as amended by Cabinet Decision No. 149 of 2026',
      excerpt: 'FTA Decision 17 of 2026, in force from 1 October, sets the cases in which input VAT on benefits given to staff under a contract or documented policy stays recoverable: transport, food and drink for staff living in remote areas, accommodation, up to 30 days’ housing for new employees, phones and home internet, and parking. Every condition in a case must be met. For accommodation other than a new joiner’s stay of up to 30 days, it must be related to the operational requirements of the work rather than part of the employee’s benefits or ordinary compensation, and the employee must not be able to take a cash allowance instead.',
      chips: ['Six cases', 'Cash-allowance test', 'Accommodation'],
      published: true,
    },
    {
      slug: 'fta-decision-15-corporate-tax-exemption',
      seoTitle: 'FTA Decision 15 of 2026: Corporate Tax Exemption Deadlines', seoDesc: 'FTA Decision 15 of 2026 replaces the 2023 rules: 90 business days to apply for Corporate Tax exemption, and catch-ups due 31 October and 31 December 2026.',
      tag: 'Corporate Tax', date: '24 Sep 2026', updated: '21 Dec 2026', read: '8 min',
      title: 'Corporate Tax exemption applications: 90 business days now, and a 31 October catch-up for government-owned companies.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'FTA Decision No. 15 of 2026 on the Provisions of Exemption from Corporate Tax, repealing FTA Decision No. 7 of 2023; Articles 4 and 51 of Federal Decree-Law No. 47 of 2022; Cabinet Decision No. 34 of 2025; Cabinet Decision No. 55 of 2025; Cabinet Decision No. 1 of 2026',
      excerpt: 'FTA Decision 15 of 2026, in force from 15 September, replaces the 2023 procedure for applying for Corporate Tax exemption. Qualifying investment funds, pension funds, exempt-owned companies and persons exempted by Cabinet decision now have 90 business days after the tax period ends, not 60. Three catch-up deadlines reopen periods already past: 31 October 2026 for companies wholly owned by a government entity, and 31 December 2026 for foreign companies owned by exempt owners and for qualifying limited partnerships.',
      published: true,
    },
    {
      slug: 'vat-executive-regulation-amendments-october-2026',
      seoTitle: 'UAE VAT Changes from 1 October 2026: Cabinet Decision 149', seoDesc: 'In force since 1 October 2026: the cash-purchase rule (AED 100,000 threshold from 2027), staff housing, composite supplies, and the apportionment change in 2028.',
      tag: 'VAT', date: '11 Sep 2026', updated: '21 Dec 2026', read: '9 min',
      title: 'The VAT Executive Regulation changes on 1 October 2026 — every amended article, and the one that waits until 2028.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'Cabinet Decision No. 149 of 2026 amending Cabinet Decision No. 52 of 2017, the Executive Regulation of Federal Decree-Law No. 8 of 2017 on VAT (consolidated text published by the Ministry of Finance, September 2026); Article 54 of Federal Decree-Law No. 8 of 2017; FTA VAT Guide on Input Tax Apportionment (VATGIT1); FTA Decision No. 17 of 2026',
      excerpt: 'Issued on 1 September and in force from 1 October 2026, Cabinet Decision 149 touches twelve points in the VAT Executive Regulation. Most are narrow. Three are not: input VAT lost on purchases paid in cash above a threshold since set at AED 100,000 a supply from 1 January 2027, staff accommodation taken out of the mandatory-benefits exception unless MoHRE mandates it, with housing under a contract or policy now held to FTA Decision 17’s conditions, and — from the first tax year starting after 1 October 2027 — a partial-exemption ratio that runs on turnover instead of input tax. Every article, checked against the Ministry’s text, with a worked example of the 2027 switch.',
      published: true,
    },
    {
      slug: 'uae-tax-changes-october-2026',
      seoTitle: 'UAE Tax & Reporting Changes October 2026: Every Deadline', seoDesc: 'Decisions 13 and 17 and the amended VAT Regulation from 1 October, the 30 October e-invoicing deadline, Decision 4 records rules, CT and VAT dates.',
      tag: 'Compliance', date: '6 Sep 2026', updated: '29 Dec 2026', read: '7 min',
      title: 'What changes in UAE tax and reporting in October 2026: the dates, in order.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'FTA Decisions No. 4, No. 13, No. 15 and No. 17 of 2026; Cabinet Decision No. 149 of 2026 amending the VAT Executive Regulation; Article 54 bis of Federal Decree-Law No. 8 of 2017; Federal Decree-Law No. 47 of 2022; Federal Decree-Law No. 28 of 2022 and Cabinet Decision No. 74 of 2023 as amended by Cabinet Decision No. 17 of 2026; Ministry of Finance e-invoicing timeline',
      excerpt: 'FTA decisions on supplier checks, staff benefits and Corporate Tax exemptions, a Cabinet Decision amending the VAT Executive Regulation and one e-invoicing deadline arrive within weeks of each other, with the routine Corporate Tax and VAT dates around them. Decision 4 has applied since 30 July; Decisions 13 and 17 and Cabinet Decision 149 start on 1 October; Phase 1 businesses appoint an ASP by 30 October; government-owned companies apply for the exemption catch-up by 31 October. Every date on one line, in order, with the detail behind each.',
      published: true,
    },
    {
      slug: 'fta-decision-4-accounting-records',
      seoTitle: 'FTA Decision No. 4 of 2026: UAE Scanned Records Rules', seoDesc: 'In force since 30 July 2026: scanned and electronic accounting records must meet the FTA standard. No partial scans, legible copies, password access.',
      tag: 'Compliance', date: '23 Aug 2026', updated: '29 Dec 2026', read: '8 min',
      title: 'Your scanned records have a standard now — and it has applied since 30 July.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'FTA Decision No. 4 of 2026 on the Rules and Requirements for Maintaining the Information Contained in Accounting Records and Commercial Books; Federal Decree-Law No. 28 of 2022 on Tax Procedures; Cabinet Decision No. 74 of 2023 as amended by Cabinet Decision No. 17 of 2026',
      excerpt: 'FTA Decision No. 4 of 2026 sets a published standard for the scans, exports and photocopies almost every business keeps its books in. It took effect on 30 July 2026 and was published on the FTA website on 20 August, so it already applies to the records you keep today. Partial scans are expressly not accepted, copies must stay legible across a retention period that can run to 15 years or more, the Authority can require your encryption keys, and outsourcing the records does not move the responsibility.',
      published: true,
    },
    {
      slug: 'fta-decision-13-supplier-verification',
      seoTitle: 'FTA Decision No. 13 of 2026: Supplier Checks for Input VAT', seoDesc: 'FTA Decision No. 13 of 2026, in force since 1 October: which supplier checks apply before you claim input VAT, the three thresholds, and a free checker.',
      tag: 'VAT', date: '20 Aug 2026', updated: '22 Dec 2026', read: '11 min',
      title: 'Supplier checks before you claim input VAT: what changes on 1 October 2026.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan', reference: 'FTA Decision No. 13 of 2026; Article 54 bis of Federal Decree-Law No. 8 of 2017 on VAT, as inserted by Federal Decree-Law No. 16 of 2025; Federal Decree-Law No. 28 of 2022 on Tax Procedures; FTA Public Clarification VATP048 (11 November 2026)',
      excerpt: 'FTA Decision No. 13 of 2026 takes effect on 1 October and reached the FTA website on 20 August. It does not make input VAT conditional on supplier checks; both limbs of Article 54 bis require tax evasion in the chain. What it removes is the defence that you could not have known. The three thresholds, the AED 10,000 let-off that switches itself off, the two points the Decision leaves open, and what the FTA’s clarification VATP048 of 11 November adds.',
      published: true,
    },
    {
      slug: 'small-business-relief-evidence-test',
      seoTitle: 'Small Business Relief UAE: How to Prove You Qualify', seoDesc: 'The AED 3m test looks at every tax period since June 2023. Which revenue counts, what records the law actually requires, and how long to keep them.',
      tag: 'Corporate Tax', date: '12 Aug 2026', read: '7 min',
      title: 'Proving Small Business Relief: what “every period since June 2023” really means.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'Ministerial Decisions 73 of 2023 and 131 of 2026; Cabinet Decision 74 of 2023; FTA Guide CTGSBR1 and Public Clarification CTP003',
      excerpt: 'Three more years of Small Business Relief is three more years of evidence. Which periods you actually have to test, why nothing is pro-rated in a first tax period, what counts as revenue beyond your sales ledger, and the record the law requires that almost nobody keeps.',
      published: true,
    },
    {
      slug: 'small-business-relief-extended-2029',
      seoTitle: 'Small Business Relief UAE Extended to 2029: Who Qualifies', seoDesc: 'Small Business Relief now runs to tax periods ending 31 December 2029. The AED 3m threshold and the all-previous-periods test did not change.',
      tag: 'Corporate Tax', date: '7 Aug 2026', read: '4 min',
      title: 'Three more years: Small Business Relief now runs to 2029.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'Ministerial Decision No. 131 of 2026 amending Ministerial Decision No. 73 of 2023, UAE Ministry of Finance',
      excerpt: 'Ministerial Decision 131 of 2026 extends UAE Small Business Relief to tax periods ending on or before 31 December 2029. The threshold did not move: AED 3m or less in the relevant period and every period since June 2023. Cross it once and eligibility is gone. It is still an election on the return.',
      published: true,
    },
    {
      slug: 'ifrs-financial-statements-uae',
      seoTitle: 'UAE Financial Reporting Rules: Who Needs IFRS Statements', seoDesc: 'Which standard applies in the UAE (IFRS or IFRS for SMEs), who must prepare and audit financial statements for Corporate Tax, and what a full set contains.',
      tag: 'Financial Reporting', date: '15 Apr 2026', updated: '12 Oct 2026', read: '7 min',
      title: 'IFRS financial statements in the UAE: who needs them, and what a full set contains.',
      author: 'Sabith Abdul Rahman', reviewer: 'Jinu Govindan', reference: 'Ministerial Decision No. 114 of 2023 (accounting standards for UAE Corporate Tax); Ministerial Decision No. 84 of 2025 (audited financial statements)',
      excerpt: 'Who must prepare IFRS financial statements in the UAE, the accounting standards Corporate Tax requires (IFRS, IFRS for SMEs up to AED 50M, cash basis up to AED 3M), what a complete set contains, and why audit-ready statements matter for free zones, banks and the FTA.',
      published: true,
    },
    {
      slug: 'prepare-erp-for-uae-e-invoicing',
      seoTitle: 'UAE E-Invoicing ERP Readiness Checklist', seoDesc: 'Master-data hygiene, field mapping, tax-code cleanup and testing — the ERP groundwork that decides whether your UAE e-invoicing go-live is smooth.',
      tag: 'E-Invoicing', date: '10 Mar 2026', read: '6 min',
      title: 'Getting your ERP ready for UAE e-invoicing: a practical checklist.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'Ministerial Decisions 243 and 244 of 2025 (as amended by MD 66 of 2026), UAE Ministry of Finance', updated: '20 Jul 2026',
      excerpt: 'E-invoicing is not just a tax change — it is a data change. The master-data hygiene, field mapping and testing that decide whether your go-live is smooth or painful.',
      published: true,
    },
    {
      slug: 'choosing-accredited-service-provider-asp',
      seoTitle: 'UAE E-Invoicing ASP List: 92 Accredited Providers (Dec 2026)', seoDesc: 'The Ministry of Finance list of accredited e-invoicing service providers: 92 at 21 December 2026 under MD 168 of 2026, and what to ask before you sign.',
      tag: 'E-Invoicing', date: '22 Jan 2026', updated: '21 Dec 2026', read: '6 min',
      title: 'Choosing an Accredited Service Provider (ASP) for UAE e-invoicing.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'Ministerial Decisions 243 and 244 of 2025 (as amended by MD 197 and MD 66 of 2026) and Ministerial Decision 168 of 2026, UAE Ministry of Finance; MoF eInvoicing Accredited Service Providers register (21 December 2026)',
      excerpt: 'Every in-scope business must appoint an Accredited Service Provider to transmit its e-invoices. What an ASP does, what changed when Ministerial Decision 168 of 2026 removed the pre-approval stage, the full MoF accredited list (92 providers, 21 December 2026), and the questions to ask before you sign.',
      published: true,
    },
    {
      slug: 'uae-e-invoicing-deadlines-phases',
      seoTitle: 'UAE E-Invoicing Deadlines & Phases: Full Timeline', seoDesc: 'The UAE e-invoicing rollout tier by tier: ASP appointment deadlines and mandatory go-live dates by annual revenue, laid out in one clear timeline.',
      tag: 'E-Invoicing', date: '08 Dec 2025', read: '5 min',
      title: 'UAE e-invoicing deadlines and phases: who must comply, and by when.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'Ministerial Decisions 243 and 244 of 2025 (as amended by MD 66 of 2026), UAE Ministry of Finance', updated: '20 Jul 2026',
      excerpt: 'The rollout is phased by annual revenue, with two dates that matter for each business — the deadline to appoint an Accredited Service Provider, and the mandatory go-live. Here is the full timeline, tier by tier.',
      published: true,
    },
    {
      slug: 'uae-e-invoicing-explained',
      seoTitle: 'UAE E-Invoicing Explained: Peppol 5-Corner Guide', seoDesc: 'Plain-English guide to the UAE’s mandatory B2B and B2G e-invoicing: what actually changes, why, and how the Peppol 5-corner model reshapes invoicing.',
      tag: 'E-Invoicing', date: '17 Nov 2025', read: '7 min',
      title: 'UAE e-invoicing explained: a plain-English guide for businesses.',
      author: 'CA Kiran Prasad S', reviewer: 'Jinu Govindan', reference: 'Ministerial Decision 243 of 2025 (as amended by MD 197 and MD 269 of 2026) and Ministerial Decision 244 of 2025 (as amended by MD 66 of 2026), UAE Ministry of Finance', updated: '29 Dec 2026',
      excerpt: 'The UAE is moving to mandatory structured e-invoicing for B2B and B2G transactions. What that actually means, why it is happening, and how the OpenPeppol 5-corner model changes the way you issue an invoice.',
      published: true,
    },
    {
      slug: 'free-zone-qualifying-income',
      seoTitle: 'Free Zone Qualifying Income UAE — QFZP 0% Rules & Traps', seoDesc: 'What counts as qualifying income for a Qualifying Free Zone Person, the 5% / AED 5m de minimis cap, and three traps that cost the 0% rate at filing.',
      tag: 'Corporate Tax', date: '06 May 2025', read: '6 min',
      title: 'Free zone qualifying income — three traps in the UAE free-zone tax rules.',
      author: 'Sabith Abdul Rahman', updated: '29 Dec 2026', reviewer: 'Jinu Govindan', reference: 'Cabinet Decision 100 of 2023 · Ministerial Decision 229 of 2025 (replacing MD 265 of 2023)',
      excerpt: 'The UAE’s free-zone tax rules — Cabinet Decision 100 of 2023 and Ministerial Decision 229 of 2025 (which replaced MD 265 of 2023) — are being read three different ways by tax teams in the UAE. We unpack the three traps we keep seeing in client positions, and what the consequence is at filing.',
      published: true,
    },
    {
      slug: 'uae-corporate-tax-guide-sme',
      seoTitle: 'UAE Corporate Tax Guide for SMEs & Free Zones 2026', seoDesc: 'Who pays 0% and 9%, registration and the AED 10,000 late penalty, Small Business Relief now running to 2029, QFZP status and the 15% top-up tax.',
      tag: 'Corporate Tax', date: '18 Feb 2025', read: '8 min',
      title: 'UAE Corporate Tax: a complete guide for SMEs and free-zone businesses.',
      author: 'Jinu Govindan', updated: '29 Dec 2026', reviewer: 'Sabith Abdul Rahman', reference: 'Federal Decree-Law No. 47 of 2022 (UAE Corporate Tax)',
      excerpt: 'Who pays UAE Corporate Tax, the 0% and 9% bands, registration and the AED 10,000 late-registration penalty, the nine-month filing deadline, Small Business Relief now extended to 31 December 2029, free-zone QFZP status, and the 15% domestic minimum top-up tax — in plain English for UAE businesses.',
      published: true,
    },
    {
      slug: 'outsourced-bookkeeping-dubai',
      seoTitle: 'Outsourced Bookkeeping in Dubai: What Good Looks Like', seoDesc: 'What proper outsourced bookkeeping covers in a VAT and Corporate Tax world, the record-retention rules, and when to outsource versus hire in-house.',
      tag: 'Bookkeeping', date: '12 Sep 2023', read: '6 min',
      title: 'Outsourced bookkeeping in Dubai: what good looks like in a VAT and Corporate Tax world.',
      author: 'Johncy', updated: '29 Dec 2026', reviewer: 'Jinu Govindan', reference: 'UAE VAT (FDL 8 of 2017) & Corporate Tax (FDL 47 of 2022) record-keeping requirements',
      excerpt: 'Since VAT and Corporate Tax arrived, clean books are a legal requirement, not a nicety. What proper outsourced bookkeeping covers, the record-retention rules (five years for VAT, 15 for real estate, seven for Corporate Tax), and when to outsource versus hire in-house.',
      published: true,
    },
    {
      slug: 'uae-vat-guide-dubai',
      seoTitle: 'UAE VAT Registration, Filing & Recovery: Dubai Guide', seoDesc: 'The 5% rate, AED 375,000 and AED 187,500 registration thresholds, EmaraTax filing deadlines, input-VAT recovery and the zero-rated vs exempt line.',
      tag: 'VAT', date: '20 Mar 2023', read: '7 min',
      title: 'VAT in the UAE: registration, filing and recovery — a Dubai business guide.',
      author: 'Jinu Govindan', updated: '29 Dec 2026', reviewer: 'Sabith Abdul Rahman', reference: 'Federal Decree-Law No. 8 of 2017 on VAT (as amended)',
      excerpt: 'The 5% standard rate, the AED 375,000 mandatory and AED 187,500 voluntary registration thresholds, EmaraTax filing and the 28-day deadline, input-VAT recovery, and the zero-rated vs exempt distinction — what every UAE business needs to get right.',
      published: true,
    },
    {
      slug: 'uae-corporate-tax-is-coming',
      seoTitle: 'When UAE Corporate Tax Was Announced — Our 2022 Note', seoDesc: 'Our September 2022 note, written as the UAE announced the 9% federal Corporate Tax. An archive — for the rules as enacted from 1 June 2023, see our SME guide.',
      tag: 'Corporate Tax', date: '28 Sep 2022', read: '5 min',
      title: 'When UAE Corporate Tax was announced: what we told clients in 2022.',
      author: 'Jinu Govindan', reviewer: 'Sabith Abdul Rahman', reference: 'UAE Ministry of Finance Corporate Tax announcement (2022)',
      excerpt: 'Our note from September 2022, published as the Ministry of Finance announced a 9% federal Corporate Tax. Kept as a record of what we advised at the time — the regime has been law since 1 June 2023, and our SME guide covers it as enacted.',
      published: true,
    },
    {
      slug: 'management-accounts-that-drive-decisions',
      seoTitle: 'Management Accounts That Drive Decisions: UAE Guide', seoDesc: 'What belongs in a monthly management pack a UAE owner-manager can actually steer by — the KPIs, cash view and variances that lead to decisions.',
      tag: 'Advisory', date: '14 Oct 2021', read: '5 min',
      title: 'Management accounts that actually drive decisions.',
      author: 'Sabith Abdul Rahman', reviewer: 'Jinu Govindan',
      excerpt: 'Statutory accounts look backward; management accounts should help you steer. What belongs in a monthly pack a UAE owner-manager can actually run the business on.',
      published: true,
    },
    {
      slug: 'protecting-cash-flow-downturn',
      seoTitle: 'Protecting Cash Flow in a Downturn: 13-Week Method', seoDesc: 'Profit is an opinion, cash is a fact. A practical 13-week cash-flow discipline for UAE SMEs when revenue suddenly slows, written in the 2020 slowdown.',
      tag: 'Advisory', date: '20 May 2020', read: '5 min',
      title: 'Protecting cash flow when revenue stalls.',
      author: 'Jinu Kurikesu', reviewer: 'Jinu Govindan',
      excerpt: 'Written in the 2020 slowdown: profit is an opinion, cash is a fact. A practical 13-week cash discipline for UAE SMEs when revenue suddenly slows.',
      published: true,
    },
    {
      slug: 'economic-substance-regulations-uae',
      seoTitle: 'Economic Substance Regulations UAE: Cancelled from 2023', seoDesc: 'Cabinet Decision 98 of 2024 ended UAE ESR filings for financial years ending after 31 December 2022. Penalties for those years are cancelled.',
      tag: 'Compliance', date: '16 Sep 2019', read: '5 min', updated: '8 Aug 2026',
      title: 'Economic Substance Regulations: cancelled for years after 2022.',
      author: 'Rijo Mathew', reviewer: 'Jinu Govindan', reference: 'Cabinet Decision No. 98 of 2024 amending Cabinet Decision No. 57 of 2020, UAE Ministry of Finance',
      excerpt: 'Cabinet Decision No. 98 of 2024 ended the UAE Economic Substance Regulations for financial years ending after 31 December 2022 — no notification, no report, no substance test, and penalties for those years cancelled. ESR still covers 2019 to 2022.',
      published: true,
    },
    {
      slug: 'uae-vat-5-percent-primer',
      seoTitle: 'UAE VAT at 5%: A First-Principles Primer (2018)', seoDesc: 'From 1 January 2018 the UAE introduced 5% VAT. A first-principles primer from the year it landed — who registers, what to charge, which records to keep.',
      tag: 'VAT', date: '26 Feb 2018', read: '4 min',
      title: 'VAT has arrived: a 5% primer for UAE businesses.',
      author: 'Rijo Mathew', updated: '29 Dec 2026', reviewer: 'Jinu Govindan', reference: 'Federal Decree-Law No. 8 of 2017 on VAT',
      excerpt: 'From 1 January 2018 the UAE introduced a 5% Value Added Tax. A first-principles primer from the year it landed — who registers, what to charge, and the records to keep from day one.',
      published: true,
    },
    {
      slug: 'bookkeeping-foundation',
      seoTitle: 'Bookkeeping Discipline: The Foundation of a Business', seoDesc: 'Clean, reconciled books are not overhead — they are what every financing, audit and tax position is built on. The firm’s founding note from 2017.',
      tag: 'Bookkeeping', date: '11 Dec 2017', read: '4 min',
      title: 'Why disciplined bookkeeping is the foundation of every business.',
      author: 'Jinu Govindan', reviewer: 'Johncy',
      excerpt: 'Our first note, from the firm’s founding: clean, reconciled books are not overhead — they are the foundation every financing, audit and tax position is built on. The discipline we have run on ever since.',
      published: true,
    },
    {
      slug: 'dcf-terminal-values-family-office',
      seoTitle: 'DCF Terminal Values: Where UAE Family Offices Drift', seoDesc: 'Terminal value carries most of a DCF’s weight — and it is where UAE family-office valuations most often go wrong. The assumptions we test first.',
      tag: 'Valuations', date: '24 Mar 2021', read: '9 min',
      title: 'Why DCF terminal values are mispriced for UAE family-office holdings.',
      author: 'Jinu Govindan',
      excerpt: 'Terminal value carries most of the weight in a DCF, yet it is where UAE family-office valuations most often drift. A note on the assumptions we test first.',
      published: true,
    },
    {
      slug: 'control-framework-erp-migrations',
      seoTitle: 'Internal Controls That Survive ERP Migrations', seoDesc: 'Most control breaks trace back to an ERP migration. The controls that must survive the cutover, and how to test them before go-live rather than after.',
      tag: 'Controls', date: '09 May 2023', read: '11 min',
      title: 'A control framework that survives ERP migrations: a practitioner’s note.',
      author: 'Jinu Kurikesu',
      excerpt: 'Most control breaks we are called in to fix trace back to an ERP migration. A practitioner’s note on the controls that have to survive the cutover.',
      published: true,
    },
    {
      slug: 'designated-zone-reclassification',
      seoTitle: 'Designated Zone VAT: The Movement Trail to Keep', seoDesc: 'Goods in a UAE designated zone can be reclassified as taxable supplies when the movement trail is thin. The records that keep your position defensible.',
      tag: 'VAT', date: '22 Feb 2024', read: '5 min',
      title: 'Designated zone reclassification — the trail you must keep.',
      author: 'Sabith Abdul Rahman', reviewer: 'Jinu Govindan',
      excerpt: 'Goods in a VAT designated zone can be reclassified as taxable supplies when the movement trail is thin. What records keep the position defensible.',
      published: true,
    },
    {
      slug: 'working-capital-pegs-uae-deals',
      seoTitle: 'Working Capital Pegs in UAE Deals: Setting the Target', seoDesc: 'The working-capital peg is where UAE deals quietly gain or lose value at close. Closing-mechanic patterns we keep seeing, and how to set the peg well.',
      tag: 'M&A', date: '14 Apr 2022', read: '8 min',
      title: 'Working capital pegs in UAE deals: closing-mechanic patterns we keep seeing.',
      author: 'Jinu Govindan',
      excerpt: 'The working-capital peg is where UAE deals quietly gain or lose value at close. Patterns we keep seeing in closing mechanics, and how to set the target.',
      published: true,
    },
    {
      slug: 'transfer-pricing-thresholds-board',
      seoTitle: 'UAE Transfer Pricing Thresholds & Documentation Guide', seoDesc: 'The thresholds that make UAE transfer pricing documentation mandatory — disclosure form, master file, local file — and what a Board should expect to see.',
      tag: 'Corporate Tax', date: '16 Sep 2024', read: '7 min',
      title: 'Transfer pricing thresholds and the documentation a Board should expect.',
      author: 'Sabith Abdul Rahman', updated: '29 Dec 2026', reviewer: 'Jinu Govindan',
      excerpt: 'What documentation a UAE Board should expect to see on transfer pricing, and the thresholds that decide how much of it is mandatory.',
      published: true,
    },
    {
      slug: 'reconciliation-resolve-to-zero',
      seoTitle: 'Why Every Reconciliation Should Resolve to Zero', seoDesc: 'A reconciliation that closes to a tolerance is not reconciled. Why we hold the line at zero, and the disciplined way to clear any residual balance.',
      tag: 'Controls', date: '18 Nov 2020', read: '6 min',
      title: 'Why every reconciliation should resolve to zero — and what to do when it does not.',
      author: 'Jinu Kurikesu',
      excerpt: 'A reconciliation that closes to a tolerance is not reconciled. Why we hold the line at zero, and the disciplined way to clear a residual.',
      published: true,
    },
    {
      slug: 'cost-of-equity-gcc-buildup',
      seoTitle: 'Cost of Equity in the GCC: A Practitioner’s Build-Up', seoDesc: 'Off-the-shelf cost-of-equity inputs travel badly to the GCC. A component-by-component build-up with the local adjustments that actually matter.',
      tag: 'Valuations', date: '12 Jun 2019', read: '10 min',
      title: 'Cost-of-equity in the GCC: a practitioner’s build-up.',
      author: 'Jinu Govindan',
      excerpt: 'Off-the-shelf cost-of-equity inputs travel badly to the GCC. A practitioner’s build-up, component by component, with the local adjustments that matter.',
      published: true,
    },
  ];

  const INSIGHTS_BY_SLUG = INSIGHTS.reduce((m, a) => { m[a.slug] = a; return m; }, {});
  const DEFAULT_INSIGHT = INSIGHTS[0];

  function insightBySlug(slug) {
    return INSIGHTS_BY_SLUG[slug] || null;
  }

  const PAGE_SEO = {
    home: {
      title: 'Accounting, VAT, Corporate Tax & E-Invoicing — Dubai, UAE',
      description: 'Accounting, VAT, Corporate Tax and E-Invoicing for UAE businesses across all 7 emirates since 2017. Free CT estimator, VAT checker and readiness tools.',
    },
    services: {
      title: 'Accounting, VAT & Corporate Tax Consultancy Dubai, UAE',
      description: 'Full-scope services for UAE businesses: accounting, VAT consultancy, Corporate Tax, IFRS financial statements, valuations and e-invoicing readiness.',
    },
    'service-vat': {
      title: 'VAT Registration & Compliance UAE — Free VAT Checker',
      description: 'UAE VAT registration, scoping, voluntary disclosures and FTA correspondence support — plus a free VAT registration checker and live deadline countdown.',
    },
    'service-corporate-tax': {
      title: 'Corporate Tax Registration UAE — 9% Rules & Estimator',
      description: 'UAE Corporate Tax registration, computation and FTA filing — 0% and 9% bands, Small Business Relief, QFZP analysis and a free Corporate Tax estimator.',
    },
    'service-bookkeeping': {
      title: 'Outsourced Bookkeeping & Accounting Services Dubai',
      description: 'Outsourced bookkeeping in Dubai: daily recording, bank reconciliations, monthly close and management accounts — VAT and Corporate Tax-ready books.',
    },
    'service-audit-support': {
      title: 'Audit Support & Preparation Services Dubai, UAE',
      description: 'Audit-ready trial balance, lead schedules, reconciliations and auditor liaison for statutory and group audits under IFRS — a faster, cleaner external audit.',
    },
    'service-valuations': {
      title: 'Business Valuation Services Dubai, UAE — DCF & Fair Value',
      description: 'Independent business valuations in the UAE — DCF, market multiples and asset-based — for M&A, disputes, IFRS 13 fair value and fundraising.',
    },
    'service-transaction-advisory': {
      title: 'Financial Due Diligence & M&A Support Dubai, UAE',
      description: 'Buy-side and sell-side financial due diligence in the UAE — quality of earnings, working capital and net debt analysis, deal structuring and closing support.',
    },
    'service-cfo': {
      title: 'Outsourced & Fractional CFO Services Dubai, UAE',
      description: 'Fractional and outsourced CFO services in the UAE — board reporting, budgeting, cash and treasury, fundraising support and finance team build-out.',
    },
    'service-financial-statements': {
      title: 'IFRS Financial Statements Preparation Dubai, UAE',
      description: 'IFRS and IFRS for SMEs financial statements in the UAE — full sets with notes and disclosures, group consolidation, audit- and Corporate Tax-ready.',
    },
    'service-tax-planning': {
      title: 'Tax Planning & Structuring UAE — QFZP, Groups, Elections',
      description: 'UAE Corporate Tax advisory — group and transaction structuring, free-zone QFZP optimisation, transfer pricing alignment and defensible position memos.',
    },
    'service-fixed-asset-tagging': {
      title: 'Asset Tagging Services in the UAE: Dubai, RAK, UAQ, Sharjah',
      description: 'Physical fixed-asset verification and tagging, register reconstruction and depreciation review — on site across Dubai, RAK, UAQ and all seven emirates.',
    },
    'service-forensic-accounting': {
      title: 'Forensic Accounting & Fraud Investigation Dubai, UAE',
      description: 'Forensic accounting in the UAE — fraud investigation, dispute and litigation support, expert testimony and evidence reconstruction for contested matters.',
    },
    'service-internal-controls': {
      title: 'Internal Controls & Internal Audit Support Dubai, UAE',
      description: 'Internal controls design, walkthroughs and remediation for UAE businesses, regulated entities and pre-IPO issuers — risk-and-control matrices and testing.',
    },
    'service-financial-modelling': {
      title: 'Financial Modelling Services Dubai — FAST-Standard Models',
      description: 'Auditable financial models for UAE businesses — operating, transaction, LBO and board-pack models with scenario and sensitivity analysis built in.',
    },
    'service-feasibility-studies': {
      title: 'Project Feasibility Study Services Dubai, UAE',
      description: 'Project feasibility studies in the UAE — financial modelling, sensitivity and scenario analysis, and a clear pre-investment recommendation for new ventures.',
    },
    'service-strategic-advisory': {
      title: 'Accounting Policy & Strategic Advisory UAE — Board-Level',
      description: 'Accounting policy advisory and strategic financial advice for UAE boards — policy selection, complex transactions, restructuring and defensible positions.',
    },
    'service-ct-filing': {
      title: 'Corporate Tax Return Filing UAE — Deadline & EmaraTax',
      description: 'UAE Corporate Tax returns are due, with payment, within 9 months of financial year-end on EmaraTax. Partner-reviewed computation, disclosures and filing.',
    },
    'service-vat-filing': {
      title: 'VAT Return Filing Dubai & UAE — Quarterly VAT201 Service',
      description: 'Quarterly VAT201 preparation and filing for UAE businesses — due with payment within 28 days of period end. Partner-reviewed, defensible line by line.',
    },
    'service-vat-refund': {
      title: 'VAT Refund UAE & Dubai: Claim Excess Input VAT (VAT311)',
      description: 'Claim excess input VAT via the VAT311 form on EmaraTax; by law the FTA has 20 business days to decide, or longer if it tells you. Refund claims, Dubai & all UAE.',
    },
    'service-tax-advisory': {
      title: 'Tax Advisory UAE — Corporate Tax & VAT Consultants Dubai',
      description: 'Standing counsel across UAE Corporate Tax, VAT, transfer pricing and e-invoicing — a position memo behind every judgement call. Dubai, all seven emirates.',
    },
    'location-abu-dhabi': {
      title: 'Accounting, VAT & Corporate Tax Services for Abu Dhabi',
      description: 'VAT, Corporate Tax and IFRS financial statements for Abu Dhabi businesses — served from Dubai since 2017, with on-site visits when the work needs it.',
    },
    'location-sharjah': {
      title: 'VAT Consultancy & Accounting for Sharjah Businesses',
      description: 'VAT consultancy, registration, accounting and Corporate Tax advisory for Sharjah businesses — Hamriyah & SAIF designated-zone expertise, served from Dubai.',
    },
    'location-ajman': {
      title: 'Accounting & VAT Consultancy for Ajman Businesses',
      description: 'Accounting, VAT and Corporate Tax for Ajman and Ajman Free Zone businesses — designated-zone goods and QFZP conditions, served from our Dubai office.',
    },
    'location-ras-al-khaimah': {
      title: 'Asset Tagging Services in Ras Al Khaimah — VAT & Tax',
      description: 'Fixed asset tagging, VAT consultancy and Corporate Tax for Ras Al Khaimah businesses — on-site counts at RAKEZ facilities, served from Dubai since 2017.',
    },
    'location-fujairah': {
      title: 'Accounting, Audit Support & VAT Consultancy for Fujairah',
      description: 'Accounting, VAT consultancy, Corporate Tax and audit support for Fujairah businesses — port, bunkering, oil storage, trading — served from Dubai since 2017.',
    },
    'location-umm-al-quwain': {
      title: 'Asset Tagging Services in Umm Al Quwain — Accounting & VAT',
      description: 'On-site fixed asset tagging, bookkeeping, VAT and Corporate Tax filing for Umm Al Quwain businesses — served from Dubai across all seven emirates since 2017.',
    },
    'einv-deadline': {
      title: '30 October 2026 UAE E-Invoicing Deadline — Missed It? What Now',
      description: 'The 30 October 2026 ASP deadline for AED 50M+ businesses has passed. The penalties under Cabinet Decision 173 of 2026, and what to do before go-live.',
    },
    'service-transfer-pricing': {
      title: 'Transfer Pricing Services Dubai & UAE — Master & Local File',
      description: 'UAE transfer pricing services — arm’s-length benchmarking, the Corporate Tax return disclosure schedule, and Master and Local File where thresholds are met.',
    },
    'service-vat-registration': {
      title: 'VAT Registration UAE — How to Register & Get a TRN',
      description: 'Mandatory VAT registration above AED 375,000, voluntary above AED 187,500 — the EmaraTax application, document pack and TRN, run as one reviewed engagement.',
    },
    'e-invoicing': {
      title: 'UAE E-Invoicing Readiness — ASP, Peppol & 2027 Go-Live',
      description: 'Get ready for UAE e-invoicing go-live: 1 January 2027 for AED 50M+ businesses, 1 July 2027 for others. ASP selection, Peppol readiness and a free PDF.',
    },
    industries: {
      title: 'Industries — Accounting & Advisory by Sector, UAE',
      description: 'Sector-focused accounting and advisory for real estate, construction, trading, hospitality, e-commerce and manufacturing businesses across Dubai and the UAE.',
    },
    'industry-real-estate': {
      title: 'Real Estate Accounting Dubai — Developers & Property',
      description: 'Accounting, VAT and Corporate Tax for UAE developers and property managers — IFRS 15 revenue, escrow and service-charge accounting, audit-ready books.',
    },
    'industry-construction': {
      title: 'Construction & Contracting Accounting Dubai, UAE',
      description: 'Accounting for UAE construction and contracting firms — IFRS 15 over-time revenue, WIP and cost-to-complete, retentions and audit-ready project reporting.',
    },
    'industry-trading': {
      title: 'Trading & Distribution Accounting Dubai, UAE',
      description: 'Accounting, VAT and Corporate Tax for UAE trading and distribution companies — inventory and COGS, import VAT and reverse charge, designated-zone treatment.',
    },
    'industry-hospitality': {
      title: 'Hospitality, F&B & Restaurant Accounting Dubai, UAE',
      description: 'Accounting for UAE hotels, restaurants and F&B groups — multi-outlet consolidation, daily POS reconciliation, cost control and VAT compliance.',
    },
    'industry-ecommerce': {
      title: 'E-commerce & Retail Accounting Dubai, UAE',
      description: 'Accounting and VAT for UAE e-commerce and retail — marketplace and payment-gateway reconciliation, multi-channel revenue, import VAT, inventory and returns.',
    },
    'industry-manufacturing': {
      title: 'Manufacturing Accounting Dubai — Cost & Inventory',
      description: 'Accounting for UAE manufacturers — cost and overhead allocation, WIP and finished-goods inventory valuation, fixed assets, VAT and Corporate Tax compliance.',
    },
    about: {
      title: 'About Us — Dubai Accounting & Advisory Firm Since 2017',
      description: 'Authentic Accounting and Bookkeeping L.L.C — Dubai firm serving all 7 emirates since 2017. Reconciliation-led accounting, tax and Board-grade advisory.',
    },
    insights: {
      title: 'UAE VAT, Corporate Tax & E-Invoicing Insights',
      description: 'Practical articles on UAE VAT, Corporate Tax, e-invoicing and IFRS from a Dubai accounting team — plain-English guides plus free calculators and tools.',
    },
    careers: {
      title: 'Careers — Accounting Jobs in Dubai, UAE',
      description: 'Explore open roles at a Dubai accounting and advisory firm serving all 7 emirates since 2017. Send your CV and grow with a compliance-first team.',
    },
    contact: {
      title: 'Contact — Book an Accounting Consultation in Dubai',
      description: 'Speak to our Dubai team about accounting, VAT, Corporate Tax or E-Invoicing. Call, email or book a consultation — we serve businesses across the UAE.',
    },
    privacy: {
      title: 'Privacy Policy — How We Handle Your Data',
      description: 'How Authentic Accounting collects, uses, retains and protects personal data submitted via aaccounting.me, in line with the UAE Personal Data Protection Law.',
    },
    terms: {
      title: 'Terms of Use — aaccounting.me',
      description: 'Terms governing use of the aaccounting.me website — general information, not professional advice or an engagement; governed by UAE law as applied in Dubai.',
    },
    tools: {
      title: 'Free UAE Tax & Finance Calculators — Authentic Accounting',
      description: 'Free calculators built from the law they apply: UAE gratuity, Corporate Tax estimate, VAT registration check, supplier verification and e-invoicing readiness.',
    },
    'tool-vat': {
      title: 'UAE VAT Calculator — Add or Remove 5%, Rounded to the Fils',
      description: 'Add 5% or take the VAT out of a gross amount, with the formula shown and rounding to the fils as the FTA describes it, each rule cited to the VAT law.',
    },
    'tool-gratuity': {
      title: 'UAE Gratuity Calculator 2026: End of Service & Settlement',
      description: 'UAE gratuity under Decree-Law 33 of 2021, each figure cited to its article: 21 and 30 days of basic wage, the cap, part-time, and a final settlement sheet.',
    },
  };

  function normalizePath(pathname) {
    let path = decodeURIComponent(pathname || '/').trim();
    if (!path.startsWith('/')) path = '/' + path;
    path = path.replace(/\/+$/, '') || '/';
    return path.toLowerCase();
  }

  // Returns the article slug for an article URL (/insights/<slug>), the default
  // slug for the legacy /insight URL, or null for any non-article path.
  function insightSlugFromPath(pathname) {
    const path = normalizePath(pathname);
    if (path === '/insight') return DEFAULT_INSIGHT.slug;
    if (path.startsWith(INSIGHTS_BASE + '/')) {
      const slug = path.slice((INSIGHTS_BASE + '/').length).split('/')[0];
      return slug || null;
    }
    return null;
  }

  function pageFromPath(pathname) {
    const path = normalizePath(pathname);
    if (PATH_ALIASES[path]) return PATH_ALIASES[path];
    if (path === '/insight') return 'insight';            // legacy single-article URL
    if (path === INSIGHTS_BASE) return 'insights';
    if (path.startsWith(INSIGHTS_BASE + '/')) return 'insight';
    for (const [page, pagePath] of Object.entries(PAGE_TO_PATH)) {
      if (pagePath === path) return page;
    }
    return 'home';
  }

  function pathForInsight(slug) {
    const s = slug && INSIGHTS_BY_SLUG[slug] ? slug : DEFAULT_INSIGHT.slug;
    return INSIGHTS_BASE + '/' + s;
  }

  function pathForPage(page, slug) {
    const id = VALID_PAGES.has(page) ? page : 'home';
    if (id === 'insight') return pathForInsight(slug);
    return PAGE_TO_PATH[id];
  }

  function fullUrlForPage(page, slug) {
    const path = pathForPage(page, slug);
    return SITE_ORIGIN + (path === '/' ? '/' : path);
  }

  function setMetaContent(selector, content) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  }

  // ---- Per-page structured data (JSON-LD) ----
  const BREADCRUMB_LABELS = {
    home: 'Home', services: 'Services', 'service-vat': 'VAT Compliance',
    'service-corporate-tax': 'Corporate Tax', 'service-bookkeeping': 'Bookkeeping',
    'service-audit-support': 'Audit Support', 'service-valuations': 'Valuations',
    'service-transaction-advisory': 'Transaction Advisory', 'service-cfo': 'CFO Services',
    'service-financial-statements': 'Financial Statements', 'service-tax-planning': 'Tax Planning',
    'service-ct-filing': 'Corporate Tax Filing', 'service-vat-filing': 'VAT Return Filing',
    'service-vat-refund': 'VAT Refunds', 'service-tax-advisory': 'Tax Advisory',
    'service-transfer-pricing': 'Transfer Pricing', 'service-vat-registration': 'VAT Registration',
    'service-fixed-asset-tagging': 'Fixed Asset Tagging', 'service-forensic-accounting': 'Forensic Accounting',
    'service-internal-controls': 'Internal Controls', 'service-financial-modelling': 'Financial Modelling',
    'service-feasibility-studies': 'Feasibility Studies', 'service-strategic-advisory': 'Strategic Advisory',
    'e-invoicing': 'E-Invoicing', 'einv-deadline': '30 October 2026 Deadline',
    industries: 'Industries', about: 'About',
    'industry-real-estate': 'Real Estate', 'industry-construction': 'Construction & Contracting',
    'industry-trading': 'Trading & Distribution', 'industry-hospitality': 'Hospitality & F&B',
    'industry-ecommerce': 'E-commerce & Retail', 'industry-manufacturing': 'Manufacturing',
    'location-abu-dhabi': 'Abu Dhabi', 'location-sharjah': 'Sharjah', 'location-ajman': 'Ajman',
    'location-ras-al-khaimah': 'Ras Al Khaimah', 'location-fujairah': 'Fujairah', 'location-umm-al-quwain': 'Umm Al Quwain',
    insights: 'Insights', careers: 'Careers', contact: 'Contact',
    privacy: 'Privacy Policy', terms: 'Terms of Use',
    tools: 'Tools', 'tool-gratuity': 'UAE Gratuity Calculator', 'tool-vat': 'UAE VAT Calculator',
  };

  const MONTHS = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
  function isoDate(d) {
    const m = /^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/.exec(d || '');
    if (!m) return undefined;
    return m[3] + '-' + (MONTHS[m[2]] || '01') + '-' + m[1].padStart(2, '0');
  }

  const ORG = {
    '@type': 'Organization',
    name: 'Authentic Accounting and Bookkeeping L.L.C',
    url: SITE_ORIGIN + '/',
    logo: { '@type': 'ImageObject', url: SITE_ORIGIN + '/assets/logos/aab-short-eng.png' },
  };
  // The site-wide 1200x630 share card: the Article image for notes without a card of their own.
  const SITE_CARD = { '@type': 'ImageObject', url: SITE_ORIGIN + '/assets/og/og-card.jpg?v=6', width: 1200, height: 630 };

  // E-invoicing FAQ — single source for (a) the FAQPage JSON-LD below and
  // (b) the visible Q&A rendered on the page (page-einvoicing.jsx).
  // Keep in sync with the EINVOICE_FAQ mirror in scripts/prerender.py.
  const EINVOICE_FAQ = [
    { q: 'Is e-invoicing mandatory in the UAE?',
      a: 'Yes. The UAE is introducing mandatory structured e-invoicing for business-to-business (B2B) and business-to-government (B2G) transactions, under Ministerial Decisions 243 and 244 of 2025. Sales to consumers (B2C) are outside the system for now. The rollout is phased by annual revenue.' },
    { q: 'When is the UAE e-invoicing deadline for my business?',
      a: 'It depends on your annual revenue. Businesses with revenue of AED 50 million or more had to appoint an Accredited Service Provider (ASP) by 30 October 2026 and go live on 1 January 2027. Businesses under AED 50 million appoint by 31 March 2027 and go live on 1 July 2027. Government entities appoint by 31 March 2027 and go live on 1 October 2027.' },
    { q: 'What is an Accredited Service Provider (ASP)?',
      a: 'An ASP is a provider accredited by the UAE Ministry of Finance, under Ministerial Decision 168 of 2026, to transmit e-invoices through the official network. Every in-scope business must appoint one. Since 1 October 2026 there is a single accreditation stage and no separate pre-approved list, so check that a provider is on the Ministry’s accredited register, with its accreditation number, before you sign.' },
    { q: 'What is the 5-corner (OpenPeppol) model?',
      a: 'The UAE uses the OpenPeppol "5-corner" model: each invoice is exchanged as structured data between your ASP and your counterparty’s ASP, with the Federal Tax Authority as a reporting corner — replacing PDFs and paper.' },
    { q: 'Will PDF or paper invoices still be valid?',
      a: 'No. From your phase’s go-live date, only structured invoices transmitted through an accredited ASP will be valid for the covered transactions. PDF and paper invoices will not.' },
    { q: 'Does a free zone company have to comply?',
      a: 'Yes. The mandate applies to B2B and B2G transactions across the UAE, including free zone companies, based on the same revenue thresholds.' },
    { q: 'What is the legal basis for UAE e-invoicing?',
      a: 'Ministerial Decision 243 of 2025 establishes the system (as amended by MD 197 and MD 269 of 2026) and MD 244 of 2025 sets the phased timeline (as amended by MD 66 of 2026); ASP accreditation is governed by MD 168 of 2026, which replaced MD 64 of 2025 — all issued by the UAE Ministry of Finance under the framework created by Federal Decree-Laws 16 and 17 of 2024.' },
    { q: 'How do I get my business ready?',
      a: 'Assess your transaction scope, appoint an Accredited Service Provider, map your ERP / accounting-system fields to the required e-invoice format, and run end-to-end testing before your go-live date.' },
  ];

  // UAE Corporate Tax FAQ — single source for (a) the FAQPage JSON-LD and
  // (b) the visible Q&A on the Corporate Tax service page (page-services.jsx).
  // Keep in sync with the CORPTAX_FAQ mirror in scripts/prerender.py.
  const CORPTAX_FAQ = [
    { q: 'Who has to pay UAE Corporate Tax?',
      a: 'UAE Corporate Tax applies to businesses and commercial activities for financial years starting on or after 1 June 2023, under Federal Decree-Law No. 47 of 2022. The rate is 0% on taxable income up to AED 375,000 and 9% on taxable income above AED 375,000.' },
    { q: 'Do I still need to register if my income is below AED 375,000?',
      a: 'Yes. The AED 375,000 threshold is a 0% rate band, not an exemption. Every taxable person must register for Corporate Tax, obtain a Tax Registration Number and file an annual return — even when the tax due is zero.' },
    { q: 'What is Small Business Relief?',
      a: 'Businesses with revenue of AED 3 million or less in the relevant tax period AND all previous tax periods can elect Small Business Relief and be treated as having no taxable income. It is a transitional measure, extended by Ministerial Decision 131 of 2026 to tax periods ending on or before 31 December 2029 (it was to end in 2026). It is not available to Qualifying Free Zone Persons or to constituent companies of multinational groups with consolidated revenue of AED 3.15 billion or more (Cabinet Decision 44 of 2020), and it must be elected on the return in every tax period.' },
    { q: 'Do free zone companies pay Corporate Tax?',
      a: 'A Qualifying Free Zone Person (QFZP) can benefit from a 0% rate on its qualifying income if it meets every condition: adequate substance in the zone, qualifying income, non-qualifying revenue within the de minimis limits, audited financial statements, market prices with related parties and the transfer pricing papers to show them, and no election to pay the normal rates. The rules are in Article 18 of the Corporate Tax Law, Cabinet Decision 100 of 2023 and Ministerial Decision 229 of 2025. Its other taxable income is taxed at 9% from the first dirham, and free zone businesses must still register and file.' },
    { q: 'When is my Corporate Tax return due?',
      a: 'The return must be filed, and any tax paid, within nine months of the end of your tax period. For a 31 December year-end, the return is due by 30 September of the following year.' },
    { q: 'What is the penalty for registering late?',
      a: 'Late Corporate Tax registration carries an administrative penalty of AED 10,000. The FTA has waived this penalty where a business files its first Corporate Tax return within seven months of the end of its first tax period.' },
    { q: 'What about large multinational groups?',
      a: 'Multinational groups with consolidated global revenue of EUR 750 million or more in at least two of the four preceding financial years are subject to a 15% Domestic Minimum Top-up Tax (DMTT) for financial years starting on or after 1 January 2025, in line with the OECD Pillar Two rules.' },
  ];

  // Bookkeeping FAQ — single source for the FAQPage JSON-LD and the visible
  // Q&A on the bookkeeping service page. Keep in sync with prerender.py.
  const BOOKKEEPING_FAQ = [
    { q: 'What does outsourced bookkeeping include?',
      a: 'A complete day-to-day finance function: recording sales, purchases and expenses, bank and ledger reconciliations, a disciplined monthly close, and a management accounts pack (profit & loss, balance sheet and cash flow). Your books stay current, accurate and audit-ready.' },
    { q: 'Which accounting software do you work with?',
      a: 'We work in your existing system — Tally, Zoho Books, QuickBooks, Xero, SAP, Microsoft Dynamics and others — or recommend and set up the right one if you are starting fresh.' },
    { q: 'How does bookkeeping keep me VAT and Corporate Tax compliant?',
      a: 'Accurate, reconciled books are the foundation of every correct VAT return and Corporate Tax computation. We tag transactions at source so your filings are straightforward and defensible, and your records meet the FTA’s retention requirements.' },
    { q: 'Can you clear a backlog of unrecorded months?',
      a: 'Yes. We run a catch-up scope to reconstruct and reconcile prior periods, bring your books fully up to date, and then move you onto a steady monthly cycle.' },
    { q: 'How often will I receive reports?',
      a: 'Reporting follows your engagement — from weekly through monthly, quarterly or yearly. We agree the cadence and the pack contents up front, and can move to a tighter cycle whenever you need a closer view of cash and performance.' },
    { q: 'Who owns the data and the books?',
      a: 'You do. The records are maintained in your accounting system, and everything is exportable on request.' },
  ];

  // Audit support FAQ — single source for the FAQPage JSON-LD and the visible
  // Q&A on the audit support service page. Keep in sync with prerender.py.
  const AUDIT_FAQ = [
    { q: 'Do you perform the audit?',
      a: 'No. We are not your statutory auditor. We prepare your books, schedules and supporting evidence, act as the single point of contact with your appointed audit firm, and close out findings — so the external audit runs quickly and cleanly. You appoint the licensed auditor, and we can recommend suitable firms.' },
    { q: 'Does my UAE company need an audit?',
      a: 'Often, yes. Corporate Tax asks for audited financial statements when revenue is above AED 50 million, and from every free zone company that uses the 0% rate (Ministerial Decision 84 of 2025). A tax group prepares audited special purpose statements. Many free zones ask for them to renew the licence, and the companies law has its own rules on appointing an auditor. Even where none of these applies, lenders, investors and group reporting usually require an audit.' },
    { q: 'What do you prepare for the audit?',
      a: 'An audit-ready file: a tied-out trial balance, lead schedules for each material balance, reconciliations, and the supporting documents and explanations that answer the auditor’s prepared-by-client (PBC) list.' },
    { q: 'Which reporting standards do you work to?',
      a: 'IFRS and IFRS for SMEs — the financial reporting frameworks used across the UAE — including the disclosures and notes your auditor will expect.' },
    { q: 'Can you help if our books are behind?',
      a: 'Yes. We run a catch-up and clean-up before the audit — reconstructing and reconciling prior periods — so you go into fieldwork with complete, defensible records.' },
    { q: 'Do you handle group and consolidated audits?',
      a: 'Yes. We prepare consolidation schedules, intercompany eliminations and group reporting packs, and coordinate across entities and auditors for a group audit.' },
  ];

  // Business valuations FAQ — single source for the FAQPage JSON-LD and the
  // visible Q&A on the valuations service page. Keep in sync with prerender.py.
  const VALUATIONS_FAQ = [
    { q: 'How do you value a business?',
      a: 'We use the three recognised approaches — income (discounted cash flow), market (comparable companies and precedent transactions) and asset-based (net asset value) — and select and weight them based on the company, the industry and the purpose of the valuation.' },
    { q: 'What can the valuation be used for?',
      a: 'Mergers and acquisitions, share transfers and buy-outs, shareholder or partner disputes, financial reporting (purchase price allocation and impairment under IFRS), fundraising, employee share schemes, and statutory or regulatory requirements.' },
    { q: 'Which valuation standards do you follow?',
      a: 'We work to the International Valuation Standards (IVS), and to IFRS 13 fair value where the valuation is for financial reporting — so the result is independent and defensible to auditors, investors and courts.' },
    { q: 'What information do you need from us?',
      a: 'Typically three to five years of financial statements, current management accounts, forecasts or a business plan, the cap table, and key contracts. We confirm a tailored information request once we understand the purpose and valuation date.' },
    { q: 'How long does a valuation take?',
      a: 'Most engagements take around two to four weeks from receiving complete information, depending on the complexity of the business and the level of assurance required.' },
    { q: 'Is the valuation independent and defensible?',
      a: 'Yes. Every valuation is methodology-led, with documented assumptions, cross-checked approaches and sensitivity analysis, set out in a report suitable for third parties such as auditors, investors and courts.' },
  ];

  // Transaction advisory (M&A + due diligence) FAQ — single source for the
  // FAQPage JSON-LD and the visible Q&A. Keep in sync with prerender.py.
  const TRANSACTION_FAQ = [
    { q: 'Do you act buy-side or sell-side?',
      a: 'Both. We run buy-side financial due diligence for acquirers and investors, and sell-side (vendor) due diligence and readiness for owners preparing to sell — so each side goes into the deal with the numbers proven.' },
    { q: 'What does financial due diligence cover?',
      a: 'Quality of earnings, revenue and margin sustainability, working capital, net debt and debt-like items, the forecast and the key commercial risks — summarised in a red-flag report focused on what moves price or risk.' },
    { q: 'What is quality of earnings?',
      a: 'Quality of earnings adjusts reported EBITDA to a normalised, sustainable run-rate by stripping out one-offs and accounting distortions. It is the number a buyer actually applies a multiple to, so it usually drives the headline price.' },
    { q: 'How do working capital and net debt affect the price?',
      a: 'A deal price typically bridges from enterprise value to equity value through a working-capital peg and net debt. We set and defend the peg and identify debt-like items, so value is not quietly lost at completion.' },
    { q: 'Do you help with the SPA and closing?',
      a: 'Yes. We provide the financial inputs to the sale and purchase agreement (SPA), prepare completion accounts and handle the post-close adjustment mechanics through to a clean close.' },
    { q: 'How long does due diligence take?',
      a: 'Most engagements run around two to four weeks depending on deal size and data availability, with expedited timelines possible for competitive processes.' },
  ];

  // CFO services FAQ — single source for the FAQPage JSON-LD and the visible
  // Q&A on the CFO services page. Keep in sync with prerender.py.
  const CFO_FAQ = [
    { q: 'What is a fractional or outsourced CFO?',
      a: 'Senior finance leadership on a part-time, interim or project basis. You get CFO-level strategy, reporting, cash management and controls — without the cost of a full-time hire — scaled to what your business needs right now.' },
    { q: 'When do I need a CFO rather than an accountant?',
      a: 'A bookkeeper or accountant keeps the records accurate; a CFO turns those numbers into decisions — forecasting, cash, fundraising, board reporting and controls. It is the right step when you are scaling, raising capital, or preparing for a transaction.' },
    { q: 'What does the engagement include?',
      a: 'Board and management reporting, budgeting and rolling forecasts, cash flow and treasury, KPI dashboards, fundraising and investor support, and building out your finance team, systems and controls.' },
    { q: 'Interim, fractional or project — which model?',
      a: 'Interim covers a full-time gap for a defined period; fractional is ongoing part-time leadership; project is a specific deliverable such as a fundraise, a budget cycle or a systems implementation. We scope the model to your stage.' },
    { q: 'Can you support fundraising and investors?',
      a: 'Yes. We prepare investor reporting, the financial model and the data room, and get you diligence-ready — then support the process through to close.' },
    { q: 'How quickly can you start?',
      a: 'Typically within a week or two of an initial scoping conversation, with a faster start where there is an urgent gap to cover.' },
  ];

  // Financial statements FAQ — single source for the FAQPage JSON-LD and the
  // visible Q&A on the financial statements page. Keep in sync with prerender.py.
  const FS_FAQ = [
    { q: 'What financial statements do you prepare?',
      a: 'A complete set under IFRS or IFRS for SMEs: the statement of financial position (balance sheet), the income statement (profit & loss), the statement of cash flows, the statement of changes in equity, and the accompanying notes and disclosures.' },
    { q: 'IFRS or IFRS for SMEs — which applies to me?',
      a: 'It depends on your size, ownership and reporting needs. Most UAE SMEs report under IFRS for SMEs, while larger or public-interest entities use full IFRS. We confirm the right framework and apply it consistently.' },
    { q: 'Are the financial statements audit-ready?',
      a: 'Yes. They are prepared with lead schedules, reconciliations and the disclosures auditors expect, so they go straight into the audit with minimal rework.' },
    { q: 'Do you handle group consolidation?',
      a: 'Yes. We prepare consolidated financial statements with intercompany eliminations, minority interests and group accounting policies applied across entities.' },
    { q: 'Do the financial statements support Corporate Tax?',
      a: 'Yes. Your financial statements are the starting point for the Corporate Tax computation, so we prepare them on a basis consistent with your Corporate Tax position.' },
    { q: 'How long does preparation take?',
      a: 'Typically one to three weeks once the trial balance is finalised, depending on the complexity of the business and whether a consolidation is involved.' },
  ];

  // Tax planning FAQ — single source for the FAQPage JSON-LD and the visible
  // Q&A on the tax planning page. Keep in sync with prerender.py.
  const TAXPLAN_FAQ = [
    { q: 'What is tax planning, and how is it different from avoidance?',
      a: 'Tax planning is arranging your affairs to manage tax efficiently within the law. We focus on compliant, FTA-defensible positions backed by the legislation — not aggressive schemes that create risk. The aim is certainty, not exposure.' },
    { q: 'What does UAE Corporate Tax planning cover?',
      a: 'Group and holding structure, mainland versus free-zone positioning, free-zone (QFZP) qualifying income, transfer pricing alignment, transaction and deal structuring, and documented Corporate Tax positions.' },
    { q: 'Can a free zone company keep the 0% Corporate Tax rate?',
      a: 'With the right structure and genuine substance, a Qualifying Free Zone Person can retain 0% on its qualifying income. We test the conditions and the de minimis limits and document the position so it holds up on review.' },
    { q: 'What is transfer pricing, and do I need documentation?',
      a: 'Transactions between related parties must be priced at arm’s length. Depending on the thresholds, you may need a transfer pricing disclosure and a master and local file. We align your pricing policy and prepare the documentation.' },
    { q: 'When should I plan?',
      a: 'Before transactions and before year-end. Structuring is far more effective — and defensible — when it is set up in advance rather than reconstructed after the fact.' },
    { q: 'Do you provide documented positions?',
      a: 'Yes. We set out each position in a memo with its legal basis, so your decisions are defensible if the FTA reviews them.' },
  ];

  // VAT FAQ — single source for the FAQPage JSON-LD and the visible Q&A on the
  // VAT service page. Keep in sync with prerender.py.
  const VAT_FAQ = [
    { q: 'When does my business need to register for VAT?',
      a: 'You must register if your taxable turnover crossed AED 375,000 in the past 12 months, or you reasonably expect it to in the next 30 days. Voluntary registration is available once taxable turnover or expenses exceed AED 187,500.' },
    { q: 'How often do I file VAT returns?',
      a: 'Most businesses file quarterly; some are assigned monthly periods by the FTA. Returns are filed and any VAT paid through the FTA’s EmaraTax portal within 28 days of the end of each period.' },
    { q: 'Can you handle a backlog of unfiled returns?',
      a: 'Yes. We run a recovery scope: reconstruct the source data, file the outstanding returns, and propose a voluntary disclosure pathway where penalties may be mitigated.' },
    { q: 'How do you handle designated-zone vs. mainland classification?',
      a: 'Every transaction is tagged at source against the relevant designated-zone schedule, and any reclassification is documented in a position memo and revisited each period.' },
    { q: 'What about zero-rated and exempt supplies?',
      a: 'Exports and certain services are zero-rated, while some supplies are exempt — and the distinction affects what input VAT you can recover. We classify each correctly so your recovery position is protected and defensible.' },
    { q: 'How do you price a VAT engagement?',
      a: 'There is no one-size-fits-all rate. We price every engagement around what you actually need — transaction volume, number of entities and the level of support — and give you a clear, tailored quote for that scope. Ask us for a quote.' },
  ];

  // --- Specialist service FAQs (single source for FAQPage JSON-LD + page Q&A) ---
  const FIXED_ASSET_FAQ = [
    { q: 'What does fixed asset tagging involve?',
      a: 'A physical verification of your assets, durable tagging (barcodes or asset labels), and reconciliation of what exists on the floor to your fixed-asset register — so the register reflects reality.' },
    { q: 'Why does my register need reconstruction?',
      a: 'Over time, registers drift: disposals are not removed, transfers are not recorded and additions are mislabelled. We rebuild a complete, accurate register that ties to the general ledger.' },
    { q: 'Do you review depreciation and impairment?',
      a: 'Yes. We review useful lives and depreciation policy for reasonableness and flag impairment indicators, so your carrying values are defensible at audit.' },
    { q: 'Is the output audit-ready?',
      a: 'Yes. You receive a reconciled register and supporting schedules that your auditor can rely on directly.' },
  ];
  const FORENSIC_FAQ = [
    { q: 'What is forensic accounting?',
      a: 'The use of accounting and investigative techniques to examine financial records for fraud, misappropriation or disputes — producing findings and evidence that can be relied on in negotiations or proceedings.' },
    { q: 'When should I engage a forensic accountant?',
      a: 'When you suspect fraud or misstatement, face a shareholder, contractual or matrimonial dispute, or need an independent expert to quantify a financial loss.' },
    { q: 'Can you act as an expert witness?',
      a: 'Yes. We provide expert reports and testimony, and reconstruct the evidence trail to a standard suitable for dispute resolution and the courts.' },
    { q: 'Is the engagement confidential?',
      a: 'Yes. Forensic work is handled discreetly and under strict confidentiality, with findings shared only with those you authorise.' },
  ];
  const CONTROLS_FAQ = [
    { q: 'What are internal controls?',
      a: 'The policies and procedures that keep your finances accurate and your assets safe — covering authorisation, segregation of duties, reconciliations and review. They reduce the risk of error and fraud.' },
    { q: 'What does an internal controls engagement deliver?',
      a: 'A risk-and-control matrix, walkthroughs and testing of key controls, a remediation plan for the gaps, and management attestation support.' },
    { q: 'Do you support pre-IPO and regulated entities?',
      a: 'Yes. We design and document control frameworks to the standard expected by regulators, auditors and investors ahead of a listing or licensing review.' },
    { q: 'How is this different from an audit?',
      a: 'An audit gives an opinion on your financial statements; an internal-controls engagement designs, tests and improves the controls that produce reliable numbers in the first place.' },
  ];
  const MODELLING_FAQ = [
    { q: 'What kinds of models do you build?',
      a: 'Operating and three-statement models, transaction and LBO models, refinancing models and board-pack scenario models — built to be transparent and auditable.' },
    { q: 'Are the models auditable?',
      a: 'Yes. We build to a consistent, FAST-style standard — clear inputs, no hard-coding in formulas, and a logical flow anyone can follow and stress-test.' },
    { q: 'Can the model handle scenarios and sensitivities?',
      a: 'Yes. Models include switchable scenarios and sensitivity tables on the drivers that matter, so you can see the range of outcomes, not just a single case.' },
    { q: 'Can you refresh or fix an existing model?',
      a: 'Yes. We review, repair and rebuild inherited models — fixing errors, adding structure and making them maintainable.' },
  ];
  const FEASIBILITY_FAQ = [
    { q: 'What does a feasibility study include?',
      a: 'A financial model of the project, market and cost assumptions, sensitivity and scenario analysis, key return metrics (NPV, IRR, payback) and a clear pre-investment recommendation.' },
    { q: 'When do I need a feasibility study?',
      a: 'Before committing capital to a new project, venture or expansion — and when a lender, investor or board requires an independent view of whether the numbers work.' },
    { q: 'Will it tell me whether to proceed?',
      a: 'Yes. We set out the returns, the risks and the break-evens, and give a clear, reasoned recommendation — go, no-go or proceed-with-conditions.' },
    { q: 'Can it support a funding application?',
      a: 'Yes. The study and model are prepared to a standard you can put in front of banks and investors.' },
  ];
  const STRATEGIC_FAQ = [
    { q: 'What does strategic financial advisory cover?',
      a: 'Board-level support on the questions that do not fit a standard engagement — accounting policy selection, complex or one-off transactions, restructuring, and documented positions for the Board.' },
    { q: 'How is it delivered?',
      a: 'As a focused advisory engagement, usually with periodic check-ins and a written position or recommendation you can take to the Board.' },
    { q: 'Can you help with complex or unusual transactions?',
      a: 'Yes. We work through the accounting, tax and reporting implications of complex transactions and set out a defensible treatment.' },
    { q: 'Do you provide written Board positions?',
      a: 'Yes. We document the recommendation and its basis so the Board has a clear, defensible record for its decision.' },
  ];

  // Gratuity calculator FAQ — mirrors the questions people type around
  // "gratuity calculator" (2026, formula, MOHRE, part-time, free zones).
  // Keep in sync with prerender.py's mirror.
  const GRATUITY_FAQ = [
    { q: 'How is gratuity calculated in the UAE in 2026?',
      a: 'Article 51 of Federal Decree-Law No. 33 of 2021 sets it: after one year of continuous service, 21 days of basic wage for each of the first five years, then 30 days of basic wage for each further year, with part years pro-rata and a ceiling of two years’ wage. Article 51 carries no amendment marker in the Ministry’s consolidated text of the law.' },
    { q: 'What is included in a UAE final settlement?',
      a: 'A final settlement is the gratuity plus everything else that falls due when employment ends. In practice it is unpaid salary to the last working day, payment for annual leave not taken (Article 29(9) of the Decree-Law and Article 19(2) of Cabinet Resolution No. 1 of 2022, on the basic wage), pay in lieu of notice where notice was not served (Article 43(4), on the full wage), the end-of-service gratuity under Article 51, and any repatriation cost the contract puts on the employer — less what the employee owes. Deductions from the wage are capped by Article 25 of the Decree-Law, and cannot exceed 50% in total. Everything is payable within 14 days of the end date (Article 53). What a settlement contains beyond this varies from one company to the next, so the settlement tab on this page is a worksheet you fill in, not a calculation.' },
    { q: 'Is gratuity calculated on basic salary or total salary?',
      a: 'Basic wage. Article 51(2) says the benefit is calculated according to the basic wage, and Article 1 defines basic wage as the contract wage excluding allowances and benefits in kind. Housing, transport and similar allowances are not in the base.' },
    { q: 'Does resigning reduce my gratuity?',
      a: 'Not under the current law. The 1980 labour law reduced the gratuity of an employee who resigned before five years; Federal Decree-Law No. 33 of 2021 contains no such provision. The entitlement is the same whether the contract ends by resignation, non-renewal or termination.' },
    { q: 'What if I have worked for less than one year?',
      a: 'No gratuity is due. Article 51(2) requires a year of continuous service, and Article 51(4) excludes unpaid days of absence from the count. Temporary employment of under a year is also excluded by Cabinet Resolution No. 1 of 2022, Article 30.' },
    { q: 'How is gratuity calculated for part-time employees?',
      a: 'Cabinet Resolution No. 1 of 2022, Article 30: divide the contracted hours per year by the hours in a full-time contract, and apply that percentage to the full-time gratuity. The calculator uses contracted hours per week against the 48-hour full-time week.' },
    { q: 'Is there a maximum gratuity?',
      a: 'Yes. Article 51(6) caps the total at two years’ wage. The calculator applies 24 times the last monthly basic wage, the reading used in practice; the article’s word is “wage”, the wider defined term, so the true ceiling may be higher. The cap only bites after roughly 25 years of service.' },
    { q: 'Does this apply in free zones such as JAFZA, or in Abu Dhabi?',
      a: 'Yes. The Decree-Law applies to private-sector employment across the UAE, including free zones, where a free zone’s own employment regulations apply alongside it. There are two exceptions: the DIFC and ADGM have their own employment laws and end-of-service rules. UAE nationals come under the pension legislation rather than Article 51.' },
    { q: 'When must gratuity be paid?',
      a: 'Within 14 days of the end date of the contract, together with wages and other entitlements — Article 53. The employer may deduct amounts lawfully due from the worker under Article 51(7), on the conditions in Cabinet Resolution No. 1 of 2022, Article 29.' },
    { q: 'What is the alternative end-of-service savings scheme?',
      a: 'A voluntary scheme under Cabinet Resolution No. 96 of 2023 in which the employer pays monthly contributions into an approved investment fund — 5.83% of basic wage for service under five years and 8.33% after — instead of accruing a gratuity. Benefits accrued under the Decree-Law before joining are calculated at that date, on the basic wage at that time, and paid when employment ends.' },
  ];

  // VAT calculator FAQ — mirrors the questions people type around "vat calculator uae".
  // Keep in sync with prerender.py's mirror.
  const VAT_CALC_FAQ = [
    { q: 'What is the VAT rate in the UAE?',
      a: '5%, charged on the value of the supply — Article 3 of Federal Decree-Law No. 8 of 2017 — since 1 January 2018. It is a federal tax, so the rate is the same in Dubai, Abu Dhabi and every emirate (the law’s “State” is the United Arab Emirates). The 2024 and 2026 amendments to the Decree-Law did not touch Article 3: the FTA’s own list of amended articles in Public Clarification VATP046 omits it.' },
    { q: 'How do I add 5% VAT to an amount?',
      a: 'VAT = net × 5 ÷ 100, and the gross is the net plus that VAT. On AED 1,000 the VAT is AED 50 and the customer pays AED 1,050. In Excel: =ROUND(A2*5%,2), rounding to the fils as the FTA describes.' },
    { q: 'How do I calculate the VAT included in a total?',
      a: 'Article 34(1) of the Decree-Law defines the value of a supply as the consideration less the tax, so the VAT inside a gross amount is gross × 5 ÷ 105 — which the FTA’s Taxable Person Guide writes as gross ÷ 21. The net is the gross less that VAT. Taking 5% of the total instead overstates the tax: AED 1,000 including VAT holds AED 47.62 of tax, not AED 50. In Excel: =ROUND(A2/21,2).' },
    { q: 'Do I round VAT up or down?',
      a: 'To the nearest fils, and a half rounds up. Article 61 of the Executive Regulation permits rounding the tax on a supply to the nearest fils on a mathematical basis; the FTA’s Taxable Person Guide states the tie-break — a fraction of a half or more rounds up, less than a half rounds down. The FTA’s examples in Public Clarification VATP006: 2.357 becomes 2.36, 9.862 becomes 9.86. Rounding a bill to 25 fils is coin practice, not VAT.' },
    { q: 'Is VAT rounded per line or on the invoice total?',
      a: 'It depends on the invoice. For a full tax invoice on paper, the FTA’s Public Clarification VATP006 says the tax is calculated line by line, so any rounding is done line by line too; a simplified tax invoice shows one gross total and one VAT figure. For electronic invoices, the Ministry of Finance’s e-invoicing guidelines (June 2026) say rounding applies at the invoice-level total only, not per line or per tax category. The two conventions can differ by a fils on the same invoice, which is why this calculator works one amount at a time and says so.' },
    { q: 'Do displayed prices have to include VAT?',
      a: 'Yes. Article 38 of the Decree-Law requires the advertised price of a taxable supply to include the tax, and Article 27 of the Executive Regulation allows an exclusive price only for exports and for customers who are registrants, and then only if the price is clearly identified as exclusive. Failing to display inclusive prices carries an administrative penalty of AED 5,000 under Cabinet Decision No. 40 of 2017 as amended.' },
    { q: 'Is “reverse VAT” the same as the reverse charge?',
      a: 'No. “Reverse VAT” is what people call taking the tax out of a gross amount — the ÷ 21 arithmetic above. The reverse charge is Article 48 of the Decree-Law: a business importing concerned goods or services accounts for the tax itself, at 5% on the value of the supply (Article 34(3)), so it adds tax rather than extracting it. From 1 January 2026 the article says the importer does this “with the exception of issuing a Tax Invoice to himself”.' },
    { q: 'Does the FTA have its own VAT calculator?',
      a: 'Yes. The FTA’s website carries a two-field calculator: type a before-tax amount and it adds 5%; type an after-tax amount and it extracts 5/105. It shows the figures without the formula or a rounding statement. This page does the same arithmetic and shows its working and its sources; neither is “approved” — the arithmetic follows from Articles 3 and 34(1).' },
    { q: 'Can I invoice in US dollars?',
      a: 'You can price in another currency, but Article 69 of the Decree-Law requires the tax invoice to state the amount converted to dirhams at the Central Bank of the UAE rate on the date of supply, and Article 59(1)(k) of the Executive Regulation requires the invoice to show the tax in AED together with the exchange rate applied. Public Clarification VATP004 explains which rate to use. This calculator works in dirhams; convert first.' },
  ];
  function breadcrumbChain(page, slug) {
    const items = [{ name: 'Home', url: SITE_ORIGIN + '/' }];
    if (page === 'home') return items;
    if (page.indexOf('tool-') === 0 && BREADCRUMB_LABELS[page]) {
      items.push({ name: 'Tools', url: SITE_ORIGIN + PAGE_TO_PATH.tools });
      items.push({ name: BREADCRUMB_LABELS[page], url: fullUrlForPage(page) });
      return items;
    }
    if (page.indexOf('service-') === 0 && BREADCRUMB_LABELS[page]) {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS[page], url: fullUrlForPage(page) });
      return items;
    }
    if (page.indexOf('industry-') === 0 && BREADCRUMB_LABELS[page]) {
      items.push({ name: 'Industries', url: SITE_ORIGIN + PAGE_TO_PATH.industries });
      items.push({ name: BREADCRUMB_LABELS[page], url: fullUrlForPage(page) });
      return items;
    }
    if (page === 'einv-deadline') {
      items.push({ name: 'E-Invoicing', url: fullUrlForPage('e-invoicing') });
      items.push({ name: BREADCRUMB_LABELS[page], url: fullUrlForPage(page) });
      return items;
    }
    if (page === 'service-vat') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-vat'], url: fullUrlForPage('service-vat') });
      return items;
    }
    if (page === 'service-corporate-tax') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-corporate-tax'], url: fullUrlForPage('service-corporate-tax') });
      return items;
    }
    if (page === 'service-bookkeeping') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-bookkeeping'], url: fullUrlForPage('service-bookkeeping') });
      return items;
    }
    if (page === 'service-audit-support') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-audit-support'], url: fullUrlForPage('service-audit-support') });
      return items;
    }
    if (page === 'service-valuations') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-valuations'], url: fullUrlForPage('service-valuations') });
      return items;
    }
    if (page === 'service-transaction-advisory') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-transaction-advisory'], url: fullUrlForPage('service-transaction-advisory') });
      return items;
    }
    if (page === 'service-cfo') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-cfo'], url: fullUrlForPage('service-cfo') });
      return items;
    }
    if (page === 'service-financial-statements') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-financial-statements'], url: fullUrlForPage('service-financial-statements') });
      return items;
    }
    if (page === 'service-tax-planning') {
      items.push({ name: 'Services', url: SITE_ORIGIN + PAGE_TO_PATH.services });
      items.push({ name: BREADCRUMB_LABELS['service-tax-planning'], url: fullUrlForPage('service-tax-planning') });
      return items;
    }
    if (page === 'insight') {
      const a = insightBySlug(slug) || DEFAULT_INSIGHT;
      items.push({ name: 'Insights', url: SITE_ORIGIN + PAGE_TO_PATH.insights });
      items.push({ name: a.title.replace(/\.\s*$/, ''), url: SITE_ORIGIN + pathForInsight(a.slug) });
      return items;
    }
    if (BREADCRUMB_LABELS[page]) items.push({ name: BREADCRUMB_LABELS[page], url: fullUrlForPage(page) });
    return items;
  }

  // /services FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const SERVICES_HUB_FAQ = [
    { q: 'What services does an accounting firm in Dubai typically provide?',
      a: 'A full-service Dubai accounting firm covers bookkeeping, VAT and Corporate Tax compliance, financial statements, audit support and advisory work such as valuations, due diligence and CFO services. Authentic Accounting delivers these under one engagement, spanning compliance — monthly close, FTA filings, IFRS statements — and advisory, including financial modelling, tax planning and transaction support.' },
    { q: 'When must a UAE business register for VAT?',
      a: 'A UAE business must register for VAT once its taxable supplies and imports exceed AED 375,000 over the previous 12 months, or are expected to within the next 30 days. Voluntary registration is available above AED 187,500. Registration, return preparation and FTA filing are part of our VAT compliance service, so thresholds are monitored before they become a problem.' },
    { q: 'What is the Corporate Tax rate in the UAE?',
      a: 'UAE Corporate Tax applies at 9% on taxable income above AED 375,000, with a 0% rate on taxable income up to that level. Qualifying free zone persons can access a 0% rate on qualifying income, subject to conditions. Our UAE Corporate Tax service handles registration, the period computation and return filing, including free-zone (QFZP) analysis where relevant.' },
    { q: 'When does e-invoicing become mandatory in the UAE?',
      a: 'UAE e-invoicing goes live in phases by revenue: businesses with annual revenue of AED 50 million or more go live on 1 January 2027 (their deadline to appoint an Accredited Service Provider was 30 October 2026); other businesses follow on 1 July 2027 and government entities on 1 October 2027. Our E-Invoicing support service covers readiness assessment, ASP selection and ERP data preparation ahead of your dates.' },
  ];

  // /industries FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const INDUSTRIES_HUB_FAQ = [
    { q: 'Does industry matter when choosing an accounting firm in Dubai?',
      a: 'Yes — the accounting judgements that matter most are sector-specific: IFRS 15 revenue for developers and contractors, designated-zone VAT for traders, daily POS reconciliation for F&B, cost absorption for manufacturers. A firm that knows your sector asks the right questions from day one. Authentic Accounting organises its work around these industry differences.' },
    { q: 'Which industries does Authentic Accounting work with in the UAE?',
      a: 'We work across government and public sector, large enterprises, SMEs and family offices, financial services, real estate and construction, and healthcare and education — with dedicated capability in trading, hospitality, e-commerce and manufacturing. The engagement model flexes from a full outsourced finance function to project-based advisory, sector by sector.' },
    { q: 'Do regulated financial firms in the UAE need specialised accounting support?',
      a: 'Yes — SCA and CBUAE-regulated entities carry obligations beyond standard bookkeeping, including controls attestation, risk-and-control matrix design and regulator-ready reporting. Asset managers, brokers and insurers each have their own reporting nuances. We support regulated entities with controls work alongside the core accounting engagement.' },
    { q: 'What accounting support do UAE healthcare and education providers need?',
      a: 'Healthcare and education providers face regulatory cost reporting and funder reconciliation on top of normal accounting — DOH cost submissions for healthcare and KHDA requirements for Dubai schools being common examples. Funder and insurer settlements need disciplined reconciliation. We support hospital groups and school operators with both.' },
  ];

  // /industries/real-estate FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const IND_REALESTATE_FAQ = [
    { q: 'How is VAT applied to real estate in the UAE?',
      a: 'The first supply of a new residential building, by sale or lease, is zero-rated if it is made within three years of completion. Later sales and ordinary home leases are exempt. Commercial property, hotels and serviced apartments are taxed at the standard 5% rate. Mixed-use buildings need the treatment applied line by line, which also affects how much input VAT a property business can recover. Our VAT compliance work for property companies covers exactly this analysis.' },
    { q: 'How do UAE developers recognise revenue on off-plan sales?',
      a: 'Under IFRS 15, off-plan revenue is recognised either over time as the project progresses or at a point in time on handover, depending on the contract terms and the developer’s enforceable right to payment. It is usually the biggest accounting judgement on a developer’s books, and one we document with audit-ready workings as part of our financial statements service.' },
    { q: 'What is service-charge accounting for jointly owned property in Dubai?',
      a: 'Service-charge accounting keeps owners’ contributions, budgets and spending for a jointly owned property in separate, auditable ledgers, distinct from the management company’s own books. RERA escrow discipline and Owners’-Committee reporting sit alongside it. We run service-charge ledgers and reporting as part of our bookkeeping work for property managers.' },
    { q: 'Do UAE companies pay Corporate Tax on rental income?',
      a: 'Yes — rental income earned by a UAE company forms part of its taxable income and is taxed at 9% above AED 375,000, with 0% below that level. The position can differ for individuals holding property personally, so ownership structure matters. Our Corporate Tax service computes taxable income for property holdings, including any free-zone analysis.' },
  ];

  // /industries/construction FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const IND_CONSTRUCTION_FAQ = [
    { q: 'How do construction companies recognise revenue in the UAE?',
      a: 'Most UAE contractors recognise revenue over time under IFRS 15, typically on a cost-to-cost (input) basis that is re-estimated each reporting period. That makes reliable cost-to-complete estimates and work-in-progress schedules essential, because they drive both revenue and margin. We compute and evidence over-time revenue and WIP so the numbers hold up at audit.' },
    { q: 'What accounting records must a UAE construction contractor keep?',
      a: 'A UAE contractor should keep per-project cost ledgers, work-in-progress and cost-to-complete schedules, retention ageing, variation and claim files, and VAT records for each milestone billing — on top of the general books UAE tax law requires every business to maintain. Our project bookkeeping service builds these records so contract margins stay visible and auditable.' },
    { q: 'How is retention money accounted for in construction contracts?',
      a: 'Retention should be tracked as a separate receivable (amounts clients withhold from you) and payable (amounts you withhold from sub-contractors), aged apart from normal trade balances. Because retention can stay outstanding for years, mixing it with trade debtors hides real collection risk. We keep retention ledgers separate and aged as standard for contracting clients.' },
    { q: 'How does VAT apply to construction contracts in the UAE?',
      a: 'Construction services in the UAE are generally subject to VAT at 5%, with tax points typically triggered by milestone billings, certified payments or receipts under the date-of-supply rules. Sub-contractor chains add input-recovery and timing questions of their own. Our VAT compliance service handles contract, milestone and sub-contractor treatment correctly.' },
  ];

  // /industries/trading FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const IND_TRADING_FAQ = [
    { q: 'How should a trading company in Dubai value its inventory?',
      a: 'Inventory should be valued under IAS 2 at the lower of cost and net realisable value, using FIFO or weighted average cost. Landed cost — duty, freight and handling — belongs in cost, otherwise reported margin is overstated. We set up perpetual inventory, COGS and landed-cost capture for trading clients so margin by SKU is real, not an estimate.' },
    { q: 'How does import VAT work for UAE trading companies?',
      a: 'A VAT-registered UAE importer generally self-accounts for import VAT through its VAT return under the reverse-charge mechanism, rather than paying at the border, and recovers it as input tax where the goods are used for taxable supplies. Getting the customs-to-return linkage right matters at FTA review. Our VAT compliance service manages import VAT and reverse charge end to end.' },
    { q: 'Are goods in a UAE designated zone subject to VAT?',
      a: 'Goods inside a designated zone can be treated as outside the scope of UAE VAT while certain conditions are met, but supplies become taxable when goods move to the mainland or the conditions fail. The rules are transaction-specific, so blanket assumptions are risky. We map designated-zone flows for trading clients as part of VAT compliance.' },
    { q: 'Do free zone trading companies pay Corporate Tax in the UAE?',
      a: 'Free zone companies are within the UAE Corporate Tax regime, but a Qualifying Free Zone Person can access a 0% rate on qualifying income if it meets the conditions; its other taxable income is taxed at 9% from the first dirham. Whether trading activity qualifies depends on the facts, including who the customers are. Our Corporate Tax service includes this free-zone analysis.' },
  ];

  // /industries/hospitality FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const IND_HOSPITALITY_FAQ = [
    { q: 'Do restaurants in Dubai need to register for VAT?',
      a: 'Yes — a restaurant must register for VAT once taxable supplies exceed AED 375,000 over the previous 12 months, and may register voluntarily above AED 187,500. Dine-in, delivery and aggregator sales all count towards the threshold, so multi-channel outlets often cross it earlier than expected. We handle VAT registration and returns for F&B businesses.' },
    { q: 'What is daily sales reconciliation for a restaurant?',
      a: 'Daily sales reconciliation matches what the POS says you sold to what actually arrived — cash counts, card settlements and aggregator payouts — every single day. It is the fastest way to catch leakage, missed settlements and aggregator fee errors in F&B. We run daily POS-to-bank reconciliation as part of multi-outlet bookkeeping for hospitality clients.' },
    { q: 'How are municipality and tourism fees accounted for by UAE restaurants?',
      a: 'Service charge, municipality and tourism fees should be identified and accounted for separately from food and beverage revenue, since they follow their own rules and remittance obligations by emirate. Bundling them into sales overstates revenue and muddies the VAT workings. We separate these fees in the ledgers as standard for hospitality clients.' },
    { q: 'How do multi-outlet F&B groups consolidate their accounts?',
      a: 'Consolidation works when every outlet uses a consistent chart of accounts, per-outlet ledgers roll into one group view, and inter-outlet transactions are eliminated. Done properly, you can compare outlets like-for-like on prime cost and margin. Our hospitality bookkeeping consolidates multi-outlet groups and produces outlet-level management accounts.' },
  ];

  // /industries/ecommerce FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const IND_ECOMMERCE_FAQ = [
    { q: 'How does VAT apply to e-commerce sales in the UAE?',
      a: 'VAT on e-commerce follows place-of-supply rules: sales delivered within the UAE are generally standard-rated at 5%, while cross-border sales and imported goods each have their own treatment. Selling through marketplaces adds questions about who accounts for the VAT. Our VAT compliance service maps the right treatment across website, marketplace and retail channels.' },
    { q: 'How do online sellers reconcile payment gateway and marketplace payouts?',
      a: 'Reconcile each payout back to the individual orders it settles, then tie the net amount to the bank — capturing the gateway’s fees, refunds and holdbacks in between. Skipping this step leaves revenue, fees and VAT all approximate. We reconcile Stripe, PayTabs, Amazon, Noon and similar settlements to orders and bank as core e-commerce bookkeeping.' },
    { q: 'Do e-commerce businesses in the UAE pay Corporate Tax?',
      a: 'Yes — UAE e-commerce businesses are subject to Corporate Tax like any other company: 9% on taxable income above AED 375,000 and 0% below. Online and omni-channel models raise their own computation questions, from channel-level revenue recognition to marketplace fees. Our Corporate Tax service handles registration, computation and filing for online sellers.' },
    { q: 'How should an online store account for returns and chargebacks?',
      a: 'Returns, refunds and chargebacks should reduce recognised revenue and flow back into stock and VAT adjustments in the period they happen, not sit unrecorded in a gateway balance. High-return categories can materially change true margin. We build returns and chargebacks into the monthly close so revenue and inventory stay accurate.' },
  ];

  // /industries/manufacturing FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const IND_MANUFACTURING_FAQ = [
    { q: 'What costing method should a UAE manufacturer use?',
      a: 'Most manufacturers use standard or absorption costing, allocating production overheads to units through defined cost centres — which is also what IAS 2 expects for inventory valuation. The real test is whether the overhead allocation is defensible at audit. We set up job and process costing with overhead absorption that stands up to that scrutiny.' },
    { q: 'How are raw materials, WIP and finished goods valued?',
      a: 'All three inventory categories are valued under IAS 2 at the lower of cost and net realisable value, with cost building up through the production process: materials, direct labour and absorbed production overheads. Each stage needs its own valuation workings. We maintain raw-material, WIP and finished-goods valuations as part of manufacturing bookkeeping.' },
    { q: 'Can UAE manufacturers recover VAT on machinery and raw materials?',
      a: 'Generally yes — input VAT on machinery, raw materials and production costs is recoverable where the purchases are used to make taxable supplies, subject to the normal documentation rules. Recovery gets harder if some output is exempt or out of scope. Our VAT compliance service manages input recovery and return filing for manufacturers.' },
    { q: 'Why do manufacturers need a fixed asset register?',
      a: 'A fixed asset register ties plant and machinery on the floor to the ledger — recording cost, location, depreciation and impairment indicators for every asset. It underpins the depreciation in your Corporate Tax computation and is one of the first things auditors test. Our fixed asset tagging service physically verifies assets and reconstructs the register.' },
  ];

  // service-ct-filing FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const CT_FILING_FAQ = [
    { q: 'What does a corporate tax return filing engagement cover?',
      a: 'The full annual cycle: closing the numbers, computing taxable income from accounting profit, weighing adjustments and elections, preparing the transfer pricing disclosure schedule, partner review of the complete file, then filing and payment on EmaraTax — all inside the nine-month deadline. Every judgement call along the way is backed by a position memo.' },
    { q: 'How is taxable income different from accounting profit?',
      a: 'Taxable income starts from your accounting profit and is adjusted under Federal Decree-Law 47 of 2022 — for exempt income, disallowed costs, reliefs and elections — before the 0% band to AED 375,000 and the 9% rate above it are applied. We schedule each adjustment and record its basis, so the computation reads as a review-ready file, not a black box.' },
    { q: 'Do I need to file a transfer pricing disclosure with my return?',
      a: 'If your related-party or connected-person transactions exceed the FTA’s disclosure thresholds, a transfer pricing disclosure schedule is filed with the return. We prepare it from the ledger, reconcile it to the financial statements, and flag where arm’s-length support needs strengthening before you file.' },
    { q: 'What happens if I miss the nine-month filing deadline?',
      a: 'Both the return and the payment are due within nine months of your financial year-end — miss it and FTA administrative penalties apply to each. There is no safe margin in filing at the wire, so we work the timetable backwards from your deadline and hold a buffer for partner review: filing day becomes a formality, not a scramble.' },
  ];

  // service-vat-filing FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const VAT_FILING_FAQ = [
    { q: 'What happens each quarter in your VAT return filing cycle?',
      a: 'Five controlled steps: we capture and reconcile the quarter’s source data, classify every line with its basis, write a position memo on any contested treatment, put the draft VAT201 through manager review and partner sign-off, then file with payment on EmaraTax inside the 28-day window. The full evidence file — return, workings and memos — goes into a five-year archive.' },
    { q: 'What is the penalty for filing a VAT return late in the UAE?',
      a: 'AED 1,000 for the first offence, and AED 2,000 if it is repeated within 24 months. Each VAT201 is due, with payment, within 28 days of the period end — shifted where the deadline falls on a UAE weekend or public holiday. Our cycle is built backwards from that date, so the partner-signed return is ready before the window closes.' },
    { q: 'Can I recover excess input VAT, and how long does a refund take?',
      a: 'Yes. Recoverable excess input VAT can be carried forward against future returns or reclaimed through the VAT311 refund form on EmaraTax, within five years of the end of the tax period it arose in. The law gives the FTA 20 business days to decide a claim, though it can take longer if it tells you, and it will ask for supporting evidence such as your top-value tax invoices. Because every return we file is archived with its workings, assembling that evidence is a retrieval exercise, not a reconstruction.' },
    { q: 'How long do VAT records need to be kept in the UAE?',
      a: 'Five years for most VAT records, and 15 years for records relating to real estate. That covers tax invoices, credit notes, import documents and the workings behind each return — and the FTA can request any of it during an audit or a refund review. We archive every filed VAT201 with its complete evidence file, so retrieval never depends on a scramble through old inboxes.' },
  ];

  // service-vat-refund FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const VAT_REFUND_FAQ = [
    { q: 'How do I claim a VAT refund from the FTA?',
      a: 'Through the VAT311 refund form on EmaraTax. Where your recoverable input VAT exceeds your output VAT, you can either carry the excess forward against future returns or file VAT311 to reclaim it. Both are limited to five years from the end of the tax period the excess arose in. The claim must reconcile to your filed VAT201 returns and be backed by supporting evidence — typically your top-value tax invoices — which the FTA can request before deciding. We prepare and file the claim with the evidence pack ready on day one.' },
    { q: 'Should I take a refund or carry the credit forward?',
      a: 'It depends on how the excess arose. Carry-forward suits a temporary credit your next returns will absorb; a VAT311 refund claim suits a sustained excess — common for exporters, zero-rated suppliers and businesses in heavy capital expenditure. A claim also invites FTA review, so it should only carry figures your evidence fully supports. We document the decision in a short position memo before anything is filed.' },
    { q: 'How long does a VAT refund take in the UAE?',
      a: 'The law gives the FTA 20 business days to decide a refund claim, and it can take longer if it tells you — particularly where it raises queries or asks for further evidence. The fastest claims are the ones that answer the first information request completely, which is why we build the invoice evidence pack before filing rather than after the questions arrive. No adviser can guarantee approval or a payment date.' },
    { q: 'Are there special VAT refund schemes outside the VAT311 business route?',
      a: 'Yes — separate schemes exist for UAE nationals building a new residence, for foreign business visitors, and for tourists, each with its own forms and conditions. This page covers business refunds of excess input VAT through VAT311; if you fall under a special scheme, we can point you to the right route in a short call.' },
  ];

  // service-tax-advisory FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const TAX_ADVISORY_FAQ = [
    { q: 'What does a tax advisor in the UAE actually cover?',
      a: 'Everything with a tax consequence: Corporate Tax at 9% above AED 375,000 of taxable income, VAT at 5%, free-zone (QFZP) status, transfer pricing, e-invoicing readiness and the FTA processes around them. The value is in the interplay — one supply-chain decision can move your VAT recovery, your qualifying income and your related-party pricing at once, so the advice has to read every tax together.' },
    { q: 'How is tax advisory different from tax planning?',
      a: 'Planning is episodic — structuring a group, an election or a transaction before it happens. Advisory is standing counsel: the questions that arrive all year, across every UAE tax, answered with the same discipline and documented the same way. Most clients retain us for advisory and commission planning work as specific structuring needs surface.' },
    { q: 'Can I get certainty from the FTA on an unclear tax position?',
      a: 'Yes. The FTA accepts private clarification requests where the tax treatment of your specific facts is genuinely uncertain. We draft the technical analysis and the request, support the submission on EmaraTax and manage the follow-up until the FTA responds. Where a clarification is not the right route, we document the position in a memo with its legal basis instead.' },
    { q: 'What does tax due diligence cover in an acquisition?',
      a: 'Whether the target’s tax affairs are what the seller says they are: Corporate Tax and VAT registrations and filings, open FTA matters, transfer pricing exposure on related-party dealings, and e-invoicing readiness against the phased 2027 go-lives. We quantify the exposures so they can be priced, warranted or fixed before completion — not discovered after it.' },
  ];

  // /locations/abu-dhabi FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const LOC_ABUDHABI_FAQ = [
    { q: 'Do you have an office in Abu Dhabi?',
      a: 'No — our one office is in Al Nahda 1, Dubai, and we have served Abu Dhabi businesses from it since 2017. UAE tax is federal: the FTA, EmaraTax, VAT and Corporate Tax are identical in every emirate, so filings, reviews and advisory run remotely without losing anything. Where the work is physical — stocktakes, fixed-asset verification and tagging, audit-support fieldwork, year-end closings — we travel to your site.' },
    { q: 'How does VAT work in KIZAD and the Khalifa Port free zone?',
      a: 'The Free Trade Zone of Khalifa Port, Abu Dhabi Airport Free Zone and KIZAD are designated zones under Cabinet Decision 59/2017 (as amended), so certain goods movements — into, within or between designated zones — can sit outside the normal 5% VAT treatment, while goods consumed inside a zone are generally taxed (unless used to produce other goods there). Services follow the standard rules regardless. Each flow needs classifying on its facts and evidencing — exactly the work our VAT engagements are built for.' },
    { q: 'Can you keep IFRS books for an ADGM holding company?',
      a: 'Yes. ADGM entities — holding companies especially — need proper IFRS accounting records and — depending on size and ADGM’s audit-exemption criteria — audited financial statements, always where the 0% QFZP rate is claimed. ADGM itself is a financial free zone where normal VAT rules apply rather than a designated zone. We keep the ledger, prepare full IFRS financial statements with audit referencing in mind, and handle the Corporate Tax analysis behind the structure. Partner review before anything is signed off.' },
    { q: 'We supply government entities — when does e-invoicing apply?',
      a: 'In phases. Businesses with revenue of AED 50 million or more fall in scope from 1 January 2027, other businesses from 1 July 2027, and government entities themselves go live from 1 October 2027 — but the invoices YOU issue to them follow your own phase go-live, not theirs — relevant to Abu Dhabi’s government and semi-government supply chains. Readiness is mostly a data-quality exercise: TRNs, addresses and tax categories in your master data have to be right before an accredited service provider can transmit a compliant invoice.' },
  ];

  // /locations/sharjah FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const LOC_SHARJAH_FAQ = [
    { q: 'Do you have an office in Sharjah?',
      a: 'No — our one office is in Al Nahda 1, Dubai, and we say so plainly. UAE tax is federal: VAT, Corporate Tax, the FTA and EmaraTax are identical in Sharjah and Dubai, so distance adds no compliance cost. The routine cycle runs remotely; where the work is physical — stocktakes, fixed-asset counts, audit walkthroughs, year-end closings — we travel to your Sharjah site. Businesses across all seven emirates have worked with us this way since 2017.' },
    { q: 'How does VAT work in Hamriyah Free Zone and SAIF Zone?',
      a: 'Both are designated zones under Cabinet Decision 59/2017, so certain movements of goods can fall outside UAE VAT — while services follow the normal rules. Whether a transfer, sale or consumption of goods inside the zone is taxed depends on the facts of each flow, and getting it wrong in either direction costs money or penalties. We document the treatment of each recurring flow once, then apply it consistently on every return.' },
    { q: 'Can you handle manufacturing accounts — inventory, WIP and costing?',
      a: 'Yes — Sharjah’s manufacturers and family industrial groups are exactly the businesses we build books for. Inventory and WIP need a costing method applied consistently, landed costs captured, and physical counts reconciled to the ledger — and Corporate Tax then relies on those same numbers. We run the monthly cycle remotely and attend stocktakes and fixed-asset verification at your plant in person.' },
    { q: 'Does a Sharjah free zone company automatically pay 0% Corporate Tax?',
      a: 'No. The 0% rate belongs only to a Qualifying Free Zone Person — which requires adequate substance, audited financial statements and qualifying income tested against the conditions; fail them and the standard 9% applies above AED 375,000. Mainland Sharjah companies follow the standard regime, and Small Business Relief can apply where revenue is AED 3 million or less in this and every earlier tax period, for periods ending on or before 31 December 2029 (extended from 2026 by Ministerial Decision 131 of 2026).' },
  ];

  // /locations/ajman FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const LOC_AJMAN_FAQ = [
    { q: 'Do you have an office in Ajman?',
      a: 'No — we work from one office in Dubai (Al Nahda 1) and have served Ajman businesses from it since 2017. UAE tax is federal: the FTA, EmaraTax, VAT and Corporate Tax are identical in every emirate, so distance changes nothing about your compliance. Day-to-day work runs remotely on cloud ledgers; when the job needs physical presence — stocktakes, fixed-asset verification, audit support, closings — we come to you.' },
    { q: 'We’re in Ajman Free Zone — can you handle the 0% Corporate Tax conditions?',
      a: 'Yes. The 0% Qualifying Free Zone Person rate is conditional — qualifying income, adequate substance, audited financial statements, de-minimis limits and transfer pricing compliance all have to hold, every year. We keep the books to that standard, test the conditions before you rely on them, and document the position. Where a condition fails, we quantify the 9% outcome early so you can plan for it.' },
    { q: 'Does being in a designated zone change our VAT?',
      a: 'It can — for goods. Ajman Free Zone is a designated zone under Cabinet Decision 59/2017, so goods moved into, out of or within the zone, or consumed inside it, can take a different VAT treatment from the mainland depending on the facts and the paper trail. Services follow the normal VAT rules regardless. We classify each flow, keep the movement evidence and carry the treatment through to your VAT201.' },
    { q: 'Can you run our whole finance function, not just the tax filings?',
      a: 'That is the most common shape of our Ajman engagements: bookkeeping and monthly close, receivables and payables, quarterly VAT returns, the annual Corporate Tax filing and year-end IFRS financial statements — one team, one cadence, partner-reviewed. You see management accounts every month, and deadlines are worked to a calendar rather than a scramble. Pricing is customised to your scope.' },
  ];

  // /locations/ras-al-khaimah FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const LOC_RAK_FAQ = [
    { q: 'Do you have an office in Ras Al Khaimah?',
      a: 'No — our one office is in Al Nahda, Dubai, and we have served businesses across all seven emirates from it since 2017. UAE tax is federal: the FTA, EmaraTax, VAT and Corporate Tax work identically in Ras Al Khaimah and Dubai, so distance changes nothing about your compliance. Books and filings run remotely, and we travel to your RAK site for the work that needs a physical presence — asset counts, tagging, stocktakes and audit-time visits.' },
    { q: 'How does fixed asset tagging work at a RAK facility?',
      a: 'It is an on-site engagement — tagging cannot be done remotely. We agree scope, locations and asset categories, then travel to your plant, warehouse or yard in Ras Al Khaimah, physically verify each asset, apply durable tags or barcodes, and reconcile the count to your register and general ledger. You receive a rebuilt fixed-asset register with depreciation policy and impairment indicators reviewed — ready for your auditor.' },
    { q: 'Can a RAKEZ company keep the 0% Corporate Tax rate?',
      a: 'Only as a Qualifying Free Zone Person, and the conditions are tested every year — audited IFRS financial statements, adequate substance in the zone, qualifying income assessed activity by activity, and arm’s-length pricing on related-party dealings. Fail a condition and the standard 9% regime can apply instead. We assess the position, keep the books and audited financials behind it, and document the conclusion so it can be defended.' },
    { q: 'How do designated zones in Ras Al Khaimah affect VAT?',
      a: 'RAK Port Free Zone, RAK Maritime City and the Al Hamra, Al Ghail and Al Hulaila industrial zones are designated zones — treated as outside the UAE for certain movements of goods. Goods moving into, out of or between the zones can fall outside the 5% charge, goods consumed inside them are generally taxed, and services follow the normal rules wherever you sit. The treatment turns on the exact flow, so we classify each route and keep the evidence behind it.' },
  ];

  // /locations/fujairah FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const LOC_FUJAIRAH_FAQ = [
    { q: 'Do you have an office in Fujairah?',
      a: 'No — our one office is in Al Nahda 1, Dubai, and we say so plainly. UAE tax is federal: the FTA, EmaraTax, VAT and Corporate Tax rules in Fujairah are identical to Dubai’s, so the recurring work runs remotely on cloud ledgers. We travel to the east coast for the work that is genuinely physical — stocktakes, fixed-asset verification and tagging, and audit-support fieldwork — and we have served clients across all seven emirates this way since 2017.' },
    { q: 'How does VAT work in the Fujairah Free Zone and FOIZ?',
      a: 'Both are designated zones under Cabinet Decision 59/2017 (as amended), so certain movements of goods — into, within or between designated zones — can fall outside the scope of UAE VAT, while goods consumed in the zone or moved to the mainland are generally taxed normally. Services follow the standard VAT rules regardless of the zone. The treatment turns on each flow’s facts, so we map and document it per movement rather than assuming a blanket answer.' },
    { q: 'Can you act as our statutory auditor in Fujairah?',
      a: 'No — we deliberately do not perform statutory audits, and we would not audit books we help prepare. What we provide is audit support: preparing the schedules, reconciliations and evidence packs your appointed auditor asks for, managing their queries and closing the findings afterwards. Free-zone entities that need audited IFRS financial statements — including QFZP claimants — lean on exactly this preparation.' },
    { q: 'What Corporate Tax rules apply to a Fujairah company?',
      a: 'The same federal rules as everywhere in the UAE: 9% on taxable income above AED 375,000 and 0% below it, with the return and payment due on EmaraTax within nine months of year-end. Small Business Relief can apply where revenue is AED 3 million or less in this and every earlier tax period (conditions apply, for periods ending by 31 December 2029 following Ministerial Decision 131 of 2026), and free-zone entities may access the 0% QFZP rate if they meet its conditions — audited IFRS financial statements included.' },
  ];

  // /locations/umm-al-quwain FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const LOC_UAQ_FAQ = [
    { q: 'Do you have an office in Umm Al Quwain?',
      a: 'No — our one office is in Al Nahda 1, Dubai, and we have served all seven emirates from it since 2017. UAE tax is federal: the FTA, EmaraTax, VAT and Corporate Tax work identically in Umm Al Quwain, so the ledger, the returns and the review happen the same way they would next door. Where the work is physical — asset counts, stocktakes, audit support, closings — we travel to your site.' },
    { q: 'How does fixed asset tagging work at a site in Umm Al Quwain?',
      a: 'It is on-site work by design — a register built at a desk is guesswork. We plan the scope and categories with you, travel to your facility, physically verify and tag every asset with durable tags or barcodes, then reconcile the count to the fixed-asset register and the general ledger. You end with a register that matches the floor, supports depreciation and stands up to your auditor.' },
    { q: 'Can you act for an Umm Al Quwain Free Trade Zone company?',
      a: 'Yes. UAQ FTZ entities are standard work for us — the free zone’s trading and light-industrial SMEs face exactly the tests every free-zone company does. If you want the 0% Qualifying Free Zone Person rate, you need audited IFRS financial statements, adequate substance and qualifying income; if you fall outside it, the normal 9% regime and Small Business Relief analysis apply. We keep the books to whichever standard your position demands, and document why.' },
    { q: 'Does the UAQ Free Trade Zone change how VAT applies to my business?',
      a: 'For goods, it can. Both UAQ FTZ sites — Ahmed Bin Rashid Port and Sheikh Mohammed Bin Zayed Road — are designated zones under Cabinet Decision 59/2017, so qualifying goods movements can fall outside UAE VAT while mainland transfers or in-zone consumption can bring it back. Services follow normal VAT rules wherever you sit. We map your actual flows and record the treatment of each, so the VAT201 rests on analysis rather than habit.' },
  ];

  // /e-invoicing/30-october-2026 FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const EINV_DEADLINE_FAQ = [
    { q: 'Who had to act by 30 October 2026?',
      a: 'Businesses with annual revenue of AED 50 million or more — Phase 1 of the UAE e-invoicing mandate. They had to appoint an Accredited Service Provider by that date, ahead of their 1 January 2027 go-live; a business that has not done so should appoint one now. Businesses under AED 50 million have until 31 March 2027 to appoint, with go-live on 1 July 2027; government entities also appoint by 31 March 2027, going live 1 October 2027.' },
    { q: 'What is the penalty for missing the ASP-appointment deadline?',
      a: 'Cabinet Decision 173 of 2026, which replaced Cabinet Decision 106 of 2025, sets AED 5,000 for failing to implement the e-invoicing system, including failing to appoint an Accredited Service Provider, and a further AED 5,000 for each month or part of a month the failure continues, up to AED 50,000 in any 12 consecutive months. Once the system is live, each e-invoice or e-credit note not issued and transmitted costs AED 100 (capped at AED 5,000 a month), and failing to tell your provider about changes to the data registered with the FTA costs AED 250 a day (capped at AED 5,000 a month).' },
    { q: 'Can we appoint any provider on the Ministry’s list?',
      a: 'Check the Ministry of Finance register before you sign. Ministerial Decision 168 of 2026, in force from 1 October 2026, replaced the two-stage regime of MD 64 of 2025: there is no longer a pre-approved stage, and providers that had been pre-approved had 30 days to complete accreditation. The register now lists accredited providers only, each with an accreditation number — 92 at its 21 December 2026 update. Write the accreditation number into the agreement.' },
    { q: 'We missed 30 October. What now?',
      a: 'Appoint an accredited provider now. The penalty for not implementing the system runs for each month or part of a month until you comply, and appointment is only the start: cleaning master data (TRNs, legal names, addresses), mapping your ERP fields to the e-invoice format and testing end to end still have to happen before the 1 January 2027 go-live. Providers onboard clients in queues, so ask for a committed onboarding date in writing.' },
  ];

  // /services/transfer-pricing FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const TRANSFER_PRICING_FAQ = [
    { q: 'When does a UAE business need a Master File and Local File?',
      a: 'Where the taxable person is part of a multinational group with consolidated group revenue of AED 3.15 billion or more in the period, or where its own revenue is AED 200 million or more. Below those thresholds there is no Master File or Local File duty — but a transfer pricing disclosure schedule is still filed with the Corporate Tax return where the FTA’s own thresholds are crossed: aggregate related-party transactions above AED 40 million (then per-category above AED 4 million), or payments and benefits to a single connected person and its related parties above AED 500,000. The Decision asks for both files in either case. They are produced to the FTA within 30 days of a request, so we build them before they are asked for.' },
    { q: 'Which transfer pricing methods does the UAE accept?',
      a: 'Five recognised methods: comparable uncontrolled price (CUP), resale price, cost plus, the transactional net margin method (TNMM) and profit split. Where none of them fits the facts, another method can be applied if it produces an arm’s-length result — but the reasoning has to be documented. Method choice carries the analysis, so we set out why the chosen method beats the alternatives, in a memo a partner has signed off.' },
    { q: 'Do payments to owners and directors need transfer pricing support?',
      a: 'Yes. Individual owners, directors and officers — and their related parties — are connected persons (a corporate shareholder is a related party instead, tested under the same arm’s-length principle), and payments to them — salary, management fees, rent, interest on shareholder loans — are deductible only to the extent they match market value and are incurred wholly and exclusively for the business. That makes the owner’s remuneration a transfer pricing question, not a payroll one. Benchmarking settles the market-value test; the business-purpose evidence settles the second, and we document both with the Corporate Tax file — so the deduction rests on analysis, not assertion, when the FTA asks.' },
    { q: 'Does a free zone company need transfer pricing documentation?',
      a: 'If it wants to keep the 0% rate, yes. Arm’s-length pricing and transfer pricing compliance are two of the five cumulative QFZP conditions — alongside qualifying income, adequate substance, the de-minimis limit (non-qualifying revenue not exceeding the lower of 5% of total revenue or AED 5 million) and audited financial statements. Fail any condition at any point in a period and QFZP status is lost from the start of that period and for the four periods after it — five tax periods on the ordinary 9% regime above AED 375,000, not one. We test the transfer pricing conditions each year and document the conclusion; the others are tested with your Corporate Tax file.' },
  ];

  // /services/vat-registration FAQ — single source for FAQPage JSON-LD + visible Q&A. Sync with prerender.py.
  const VAT_REGISTRATION_FAQ = [
    { q: 'How do I register for VAT in Dubai, and what documents does EmaraTax need?',
      a: 'Registration runs through the FTA’s EmaraTax portal: you create the taxable-person profile, complete the VAT registration application, and support it with the evidence the form calls for — trade licence, ownership and authorised-signatory details, banking details and turnover evidence that ties back to your ledger. Once the application is approved, the FTA issues your Tax Registration Number (TRN) — approval, timing and the effective date granted are the FTA’s decision. We assemble the pack and handle the FTA’s queries through the review.' },
    { q: 'What is the penalty for registering for VAT late in the UAE?',
      a: 'AED 10,000 — an administrative penalty for failing to register when you were required to. The trap is the forward-looking test: if you expect taxable supplies and imports to pass AED 375,000 within the next 30 days, the obligation arrives before the revenue does, so one large order deliverable inside the next 30 days can start the clock. We track the rolling 12-month figure and the pipeline, so the application goes in ahead of the line rather than after it.' },
    { q: 'Should I register for VAT voluntarily at AED 187,500?',
      a: 'You can, once taxable supplies or taxable expenses exceed AED 187,500 — the expenses limb can let a pre-revenue business register, provided you can satisfy the FTA you are carrying on a business in the UAE — and a voluntary registrant cannot apply to deregister within 12 months. It is a trade-off: registration opens input VAT recovery on costs used for making taxable supplies — subject to apportionment where you also have exempt activity, and to the blocked-expense rules, but it also commits you to returns, records and the full compliance cycle from that date. We work both positions on your numbers and document the recommendation, so it is a decision on record, not a default.' },
    { q: 'How does VAT registration work for tax groups and non-residents?',
      a: 'Entities that each have a UAE place of establishment or fixed establishment, are related parties and are under common control may apply to be registered as a VAT tax group and treated as a single taxable person — approval is the FTA’s, and it can add or remove members — which changes the filing position and how flows between them are treated, so it is worth testing before each entity applies alone. Separately, a non-resident making taxable supplies in the UAE, where no other person is liable to account for the VAT, must register regardless of threshold. Both calls get a position memo.' },
  ];

  // Answer-first capsules for the money pages — the direct 2–3 sentence answer a
  // searcher wants, shown under the hero AND injected into the prerendered
  // crawlable body. Facts mirror the QC'd page content (thresholds, deadlines).
  // Keep in sync with prerender.py's mirror.
  const ANSWER_FIRST = {
    'tool-vat': {
      h: 'How do you calculate 5% VAT in the UAE?',
      text:
      'Add 5% to a net amount: VAT = net × 5 ÷ 100. Take the VAT out of a gross amount: VAT = gross × 5 ÷ 105, which is gross ÷ 21 — because Article 34(1) of the VAT Decree-Law defines the value of a supply as the consideration less the tax. Round to the nearest fils, half up: the Executive Regulation permits it and the FTA’s guide states the tie-break. Advertised prices include VAT (Article 38). This calculator does both, shows the formula, and cites each rule.',
    },
    'tool-gratuity': {
      h: 'How is end-of-service gratuity calculated in the UAE?',
      text:
      'Under Article 51 of Federal Decree-Law No. 33 of 2021, a full-time foreign worker who completes one year of continuous service is entitled to 21 days of basic wage for each of the first five years and 30 days of basic wage for each year after that, pro-rata for part years, capped at two years’ wage and paid within 14 days of the end of service. The Decree-Law does not reduce the figure when the employee resigns, and it does not state how a day’s wage is derived from a monthly wage — this calculator applies the ÷30 convention and says so.',
    },
    'service-vat': {
      h: 'VAT registration and return filing in the UAE — the short answer',
      text:
      'UAE VAT is a 5% tax on most goods and services. Registration with the Federal Tax Authority is mandatory once taxable supplies and imports exceed AED 375,000 over the previous 12 months — or are expected to within the next 30 days — and voluntary above AED 187,500. Registered businesses file VAT returns on EmaraTax, quarterly for most, with the return and payment due within 28 days of the period end.',
    },
    'service-corporate-tax': {
      h: 'UAE Corporate Tax registration and filing — the short answer',
      text:
      'UAE Corporate Tax is charged at 9% on annual taxable income above AED 375,000 — the first AED 375,000 is taxed at 0%. Every taxable person must register with the Federal Tax Authority, then file a return and pay any tax due within 9 months of financial year-end. Qualifying Free Zone Persons can keep a 0% rate on qualifying income, and Small Business Relief may apply where revenue is AED 3 million or less in this and every earlier tax period, for tax periods ending on or before 31 December 2029 (extended by Ministerial Decision 131 of 2026).',
    },
    'e-invoicing': {
      h: 'UAE e-invoicing deadlines and readiness — the short answer',
      text:
      'UAE e-invoicing replaces PDF and paper invoices for in-scope B2B and B2G transactions with structured e-invoices exchanged through Accredited Service Providers and reported to the FTA in near-real time. Go-live is phased: 1 January 2027 for businesses with revenue of AED 50 million or more, 1 July 2027 for other businesses, and 1 October 2027 for government entities. Phase 1 businesses had to appoint an Accredited Service Provider by 30 October 2026; other businesses and government entities appoint by 31 March 2027.',
    },
    'service-ct-filing': {
      h: 'When is corporate tax return filing due in the UAE?',
      text:
      'Your Corporate Tax return must be filed — and any tax paid — within nine months of your financial year-end, on EmaraTax. For a 31 December 2026 year-end that means 30 September 2027. The rate is 9% on taxable income above AED 375,000 and 0% below — and a nil return is still a return: every registered business files.',
    },
    'service-vat-filing': {
      h: 'VAT return filing in the UAE — the short answer',
      text:
      'UAE VAT returns (VAT201) are filed on EmaraTax — quarterly for most businesses, monthly where the FTA assigns it — with payment due within 28 days of the period end. Late filing costs AED 1,000 the first time and AED 2,000 if repeated within 24 months, and records must be kept for five years (15 for real estate). We run the whole cycle as a partner-reviewed quarterly engagement.',
    },
    'service-vat-refund': {
      h: 'How to claim a VAT refund in the UAE',
      text:
      'Excess recoverable input VAT can be carried forward against future returns or reclaimed through the VAT311 form on EmaraTax, within five years of the end of the tax period it arose in. The law gives the FTA 20 business days to decide a refund claim, though it can take longer if it tells you, and it will ask for supporting evidence such as your top-value tax invoices. Strong claims are decided by the evidence pack — quantified, reconciled to your VAT201s, and ready before you file.',
    },
    'service-tax-advisory': {
      h: 'What does tax advisory cover in the UAE?',
      text:
      'UAE tax advisory is standing counsel across Corporate Tax (9% above AED 375,000 of taxable income, 0% below), VAT at 5%, transfer pricing and e-invoicing — phased go-lives from 1 January 2027, with the next ASP appointments due by 31 March 2027. A good advisor turns each judgement call — QFZP status, CT–VAT interplay, related-party pricing — into a documented position your Board and the FTA can review.',
    },
    'location-abu-dhabi': {
      h: 'Can a Dubai accounting firm handle VAT and Corporate Tax in Abu Dhabi?',
      text:
      'Yes — because UAE tax is federal, VAT (5%, VAT201 due within 28 days of period end) and Corporate Tax (9% above AED 375,000, filed on EmaraTax within nine months of year-end) work identically in every emirate. Authentic Accounting has served Abu Dhabi businesses from its Dubai office since 2017 — remote-first, with on-site visits for stocktakes, fixed-asset tagging and audit-support fieldwork, and designated-zone VAT for KIZAD, Khalifa Port and the airport free zone.',
    },
    'location-sharjah': {
      h: 'Does a Sharjah business need a Sharjah-based accountant?',
      text:
      'No — UAE tax is federal. VAT at 5%, Corporate Tax at 9% above AED 375,000 and every EmaraTax filing work identically across all seven emirates, so a Sharjah manufacturer files the same returns to the same FTA on the same deadlines as a Dubai one. We serve Sharjah businesses from our Dubai office — remote-first for the monthly cycle, on site at your facility for stocktakes, fixed-asset tagging and audit support.',
    },
    'location-ajman': {
      h: 'Accounting and VAT consultancy for Ajman businesses — how does it work?',
      text:
      'Authentic Accounting serves Ajman businesses from its Dubai office — no Ajman branch, because UAE tax is federal: 5% VAT above the AED 375,000 registration threshold, 9% Corporate Tax above AED 375,000 of taxable income, all filed on EmaraTax. Bookkeeping, VAT201s, CT returns and IFRS financial statements run remotely on a monthly cadence, with on-site visits for stocktakes, fixed-asset tagging and audit support.',
    },
    'location-ras-al-khaimah': {
      h: 'Asset tagging services in Ras Al Khaimah — the short answer',
      text:
      'Fixed asset tagging in Ras Al Khaimah is on-site work: we travel from our Dubai office to your plant or warehouse, verify and tag every asset, and deliver a register reconciled to the ledger. The rest of compliance — VAT201s within 28 days of period end, Corporate Tax filed within nine months of year-end — runs remotely, because UAE tax is federal and identical in every emirate. One office in Dubai, serving all seven emirates since 2017.',
    },
    'location-fujairah': {
      h: 'Who provides accounting, VAT and audit support for Fujairah businesses?',
      text:
      'Authentic Accounting serves Fujairah from its Dubai office — there is no local branch — pairing remote bookkeeping, VAT and Corporate Tax compliance with on-site visits for stocktakes, fixed-asset verification and audit-support fieldwork. UAE tax is federal: 5% VAT, the AED 375,000 registration threshold, 9% Corporate Tax and the EmaraTax deadlines apply identically on the east coast, including inside Fujairah Free Zone and FOIZ.',
    },
    'location-umm-al-quwain': {
      h: 'Who provides asset tagging and accounting services in Umm Al Quwain?',
      text:
      'Authentic Accounting provides on-site fixed asset tagging, bookkeeping, VAT and Corporate Tax filing for Umm Al Quwain businesses from its Dubai (Al Nahda 1) office — serving all seven emirates since 2017, with no UAQ branch needed. UAE tax is federal: VAT at 5% and Corporate Tax at 9% above AED 375,000 taxable income are filed on EmaraTax identically in every emirate. Asset verification and tagging are done at your facility — we travel to the site.',
    },
    'einv-deadline': {
      h: 'What 30 October 2026 meant — and what to do if you missed it',
      text:
      'By 30 October 2026, UAE businesses with annual revenue of AED 50 million or more had to appoint an Accredited Service Provider (ASP) for e-invoicing — the first binding deadline of the mandate, under Ministerial Decision 244 of 2025 as amended by MD 66 of 2026. A business that has not appointed one is exposed under Cabinet Decision 173 of 2026: AED 5,000, then AED 5,000 for each further month or part of a month, up to AED 50,000 in 12 months — and go-live is still 1 January 2027.',
    },
    'service-transfer-pricing': {
      h: 'UAE transfer pricing documentation — the short answer',
      text:
      'UAE transfer pricing applies the arm’s-length principle and the OECD Guidelines to related-party and connected-person transactions. A disclosure form is filed with the Corporate Tax return where thresholds are exceeded, and a Master File and Local File must be maintained where the business is part of a multinational group with consolidated group revenue of AED 3.15 billion or more, or its own revenue is AED 200 million or more. The FTA can require the documentation within 30 days of a request.',
    },
    'service-vat-registration': {
      h: 'How to register for VAT in the UAE and get a TRN — the short answer',
      text:
      'VAT registration is mandatory once taxable supplies and imports exceeded AED 375,000 in the previous 12 months, or are expected to within the next 30 days; voluntary registration opens above AED 187,500 of taxable supplies or taxable expenses. You apply on EmaraTax and the FTA issues a Tax Registration Number (TRN). Registering late carries an AED 10,000 penalty on top of back-dated output VAT, and non-residents making taxable supplies here can be required to register with no threshold at all.',
    },
  };

  // Contextual related guides & tools per page (service/industry pages → insight
  // articles + lead tools). Each entry: [kind, target, label] where kind 'insight'
  // links to /insights/<target> and kind 'page' links to pathForPage(target).
  // Keep in sync with prerender.py's mirror.
  const RELATED_READING = {
    'tool-vat': [
      ['page', 'service-vat-filing', 'VAT return filing'],
      ['page', 'service-vat', 'VAT registration checker'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
      ['insight', 'uae-vat-5-percent-primer', 'The 5% VAT primer'],
    ],
    'tool-gratuity': [
      ['page', 'service-bookkeeping', 'Bookkeeping & payroll'],
      ['page', 'service-corporate-tax', 'Corporate Tax estimator'],
      ['page', 'service-vat', 'VAT registration checker'],
      ['insight', 'outsourced-bookkeeping-dubai', 'Outsourced bookkeeping in Dubai'],
    ],
    'service-vat': [
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['insight', 'uae-vat-5-percent-primer', 'The 5% VAT primer'],
      ['page', 'tool-vat', 'UAE VAT calculator'],
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['insight', 'fta-decision-17-employee-benefits-input-vat', 'Input VAT on staff benefits'],
    ],
    'service-corporate-tax': [
      ['insight', 'small-business-relief-evidence-test', 'Proving Small Business Relief'],
      ['insight', 'uae-corporate-tax-guide-sme', 'Corporate Tax guide for SMEs'],
      ['insight', 'free-zone-qualifying-income', 'Free-zone qualifying income'],
      ['insight', 'transfer-pricing-thresholds-board', 'Transfer pricing for the Board'],
      ['insight', 'fta-decision-15-corporate-tax-exemption', 'Corporate Tax exemption applications'],
      ['insight', 'taxp010-free-zone-designated-zone', 'Free zone vs designated zone (TAXP010)'],
    ],
    'service-bookkeeping': [
      ['insight', 'small-business-relief-evidence-test', 'Proving Small Business Relief'],
      ['insight', 'bookkeeping-foundation', 'Bookkeeping as the foundation'],
      ['insight', 'outsourced-bookkeeping-dubai', 'Outsourced bookkeeping in Dubai'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
      ['page', 'service-vat', 'VAT registration checker'],
    ],
    'service-audit-support': [
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['insight', 'reconciliation-resolve-to-zero', 'Reconciliation: resolve to zero'],
      ['insight', 'control-framework-erp-migrations', 'Controls through ERP migrations'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
    'service-valuations': [
      ['insight', 'cost-of-equity-gcc-buildup', 'Cost of equity in the GCC'],
      ['insight', 'working-capital-pegs-uae-deals', 'Working-capital pegs in UAE deals'],
    ],
    'service-transaction-advisory': [
      ['insight', 'dcf-terminal-values-family-office', 'DCF terminal values'],
      ['insight', 'cost-of-equity-gcc-buildup', 'Cost of equity in the GCC'],
    ],
    'service-cfo': [
      ['insight', 'management-accounts-that-drive-decisions', 'Management accounts that drive decisions'],
      ['insight', 'protecting-cash-flow-downturn', 'Protecting cash flow in a downturn'],
      ['page', 'service-corporate-tax', 'Corporate Tax estimator'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
    'service-financial-statements': [
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['insight', 'bookkeeping-foundation', 'Bookkeeping as the foundation'],
      ['insight', 'management-accounts-that-drive-decisions', 'Management accounts that drive decisions'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
    'service-tax-planning': [
      ['insight', 'economic-substance-regulations-uae', 'ESR cancelled: what replaced it'],
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['page', 'service-corporate-tax', 'Corporate Tax estimator'],
    ],
    'service-fixed-asset-tagging': [
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['insight', 'reconciliation-resolve-to-zero', 'Reconciliation: resolve to zero'],
      ['page', 'location-ras-al-khaimah', 'Asset tagging in Ras Al Khaimah'],
      ['page', 'location-umm-al-quwain', 'Asset tagging in Umm Al Quwain'],
    ],
    'service-forensic-accounting': [
      ['insight', 'reconciliation-resolve-to-zero', 'Reconciliation: resolve to zero'],
      ['insight', 'control-framework-erp-migrations', 'Controls through ERP migrations'],
    ],
    'service-internal-controls': [
      ['insight', 'control-framework-erp-migrations', 'Controls through ERP migrations'],
      ['insight', 'reconciliation-resolve-to-zero', 'Reconciliation: resolve to zero'],
    ],
    'service-financial-modelling': [
      ['insight', 'dcf-terminal-values-family-office', 'DCF terminal values'],
      ['insight', 'cost-of-equity-gcc-buildup', 'Cost of equity in the GCC'],
      ['insight', 'working-capital-pegs-uae-deals', 'Working-capital pegs in UAE deals'],
    ],
    'service-feasibility-studies': [
      ['insight', 'dcf-terminal-values-family-office', 'DCF terminal values'],
      ['insight', 'cost-of-equity-gcc-buildup', 'Cost of equity in the GCC'],
    ],
    'service-strategic-advisory': [
      ['insight', 'transfer-pricing-thresholds-board', 'Transfer pricing for the Board'],
      ['insight', 'economic-substance-regulations-uae', 'ESR cancelled: what replaced it'],
      ['insight', 'uae-corporate-tax-guide-sme', 'Corporate Tax guide for SMEs'],
    ],
    'service-ct-filing': [
      ['insight', 'small-business-relief-evidence-test', 'Proving Small Business Relief'],
      ['insight', 'uae-corporate-tax-guide-sme', 'Corporate Tax guide for SMEs'],
      ['insight', 'transfer-pricing-thresholds-board', 'Transfer pricing for the Board'],
      ['page', 'service-corporate-tax', 'Corporate Tax estimator'],
      ['insight', 'fta-decision-15-corporate-tax-exemption', 'Corporate Tax exemption applications'],
    ],
    'service-vat-filing': [
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['insight', 'reconciliation-resolve-to-zero', 'Reconciliation: resolve to zero'],
      ['page', 'service-vat', 'VAT registration checker'],
      ['page', 'tool-vat', 'UAE VAT calculator'],
      ['insight', 'fta-decision-17-employee-benefits-input-vat', 'Input VAT on staff benefits'],
    ],
    'service-vat-refund': [
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['page', 'service-vat', 'VAT compliance service'],
      ['page', 'tool-vat', 'UAE VAT calculator'],
    ],
    'service-tax-advisory': [
      ['insight', 'free-zone-qualifying-income', 'Free-zone qualifying income'],
      ['insight', 'transfer-pricing-thresholds-board', 'Transfer pricing for the Board'],
      ['insight', 'economic-substance-regulations-uae', 'ESR cancelled: what replaced it'],
    ],
    'location-abu-dhabi': [
      ['insight', 'free-zone-qualifying-income', 'Free-zone qualifying income'],
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['page', 'e-invoicing', 'E-invoicing readiness check'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
    'location-sharjah': [
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['page', 'service-vat', 'VAT registration checker'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
      ['page', 'tool-vat', 'UAE VAT calculator'],
    ],
    'location-ajman': [
      ['insight', 'bookkeeping-foundation', 'Bookkeeping as the foundation'],
      ['insight', 'uae-vat-5-percent-primer', 'The 5% VAT primer'],
      ['page', 'service-corporate-tax', 'Corporate Tax estimator'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
    'location-ras-al-khaimah': [
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['page', 'service-fixed-asset-tagging', 'Fixed asset tagging service'],
    ],
    'location-fujairah': [
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['page', 'service-audit-support', 'Audit support service'],
    ],
    'location-umm-al-quwain': [
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['insight', 'bookkeeping-foundation', 'Bookkeeping as the foundation'],
      ['page', 'service-fixed-asset-tagging', 'Fixed asset tagging service'],
    ],
    'einv-deadline': [
      ['insight', 'choosing-accredited-service-provider-asp', 'Choosing an ASP'],
      ['insight', 'prepare-erp-for-uae-e-invoicing', 'Getting your ERP e-invoicing ready'],
      ['page', 'e-invoicing', 'E-invoicing readiness check'],
    ],
    'service-transfer-pricing': [
      ['insight', 'transfer-pricing-thresholds-board', 'Transfer pricing for the Board'],
      ['insight', 'free-zone-qualifying-income', 'Free-zone qualifying income'],
      ['page', 'service-corporate-tax', 'Corporate Tax estimator'],
    ],
    'service-vat-registration': [
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['insight', 'uae-vat-5-percent-primer', 'The 5% VAT primer'],
      ['page', 'service-vat', 'VAT registration checker'],
      ['page', 'tool-vat', 'UAE VAT calculator'],
    ],
    'industry-real-estate': [
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['page', 'e-invoicing', 'E-invoicing readiness check'],
    ],
    'industry-construction': [
      ['insight', 'protecting-cash-flow-downturn', 'Protecting cash flow in a downturn'],
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
    'industry-trading': [
      ['insight', 'designated-zone-reclassification', 'Designated zones & VAT'],
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['insight', 'reconciliation-resolve-to-zero', 'Reconciliation: resolve to zero'],
      ['page', 'tool-vat', 'UAE VAT calculator'],
    ],
    'industry-hospitality': [
      ['insight', 'management-accounts-that-drive-decisions', 'Management accounts that drive decisions'],
      ['insight', 'uae-vat-5-percent-primer', 'The 5% VAT primer'],
      ['insight', 'protecting-cash-flow-downturn', 'Protecting cash flow in a downturn'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
    'industry-ecommerce': [
      ['insight', 'uae-vat-guide-dubai', 'UAE VAT guide'],
      ['insight', 'prepare-erp-for-uae-e-invoicing', 'Getting your ERP e-invoicing ready'],
      ['insight', 'reconciliation-resolve-to-zero', 'Reconciliation: resolve to zero'],
      ['page', 'tool-vat', 'UAE VAT calculator'],
    ],
    'industry-manufacturing': [
      ['insight', 'control-framework-erp-migrations', 'Controls through ERP migrations'],
      ['insight', 'ifrs-financial-statements-uae', 'IFRS financial statements in the UAE'],
      ['insight', 'prepare-erp-for-uae-e-invoicing', 'Getting your ERP e-invoicing ready'],
      ['page', 'tool-gratuity', 'UAE gratuity calculator'],
    ],
  };

  // Single source for FAQPage JSON-LD + visible page Q&A (templates read it via
  // window.AARoutes.FAQ_BY_PAGE). Keep in sync with prerender.py's mirror.
  const FAQ_BY_PAGE = { 'e-invoicing': EINVOICE_FAQ, 'service-corporate-tax': CORPTAX_FAQ, 'service-bookkeeping': BOOKKEEPING_FAQ, 'service-audit-support': AUDIT_FAQ, 'service-valuations': VALUATIONS_FAQ, 'service-transaction-advisory': TRANSACTION_FAQ, 'service-cfo': CFO_FAQ, 'service-financial-statements': FS_FAQ, 'service-tax-planning': TAXPLAN_FAQ, 'service-vat': VAT_FAQ, 'service-fixed-asset-tagging': FIXED_ASSET_FAQ, 'service-forensic-accounting': FORENSIC_FAQ, 'service-internal-controls': CONTROLS_FAQ, 'service-financial-modelling': MODELLING_FAQ, 'service-feasibility-studies': FEASIBILITY_FAQ, 'service-strategic-advisory': STRATEGIC_FAQ, 'service-ct-filing': CT_FILING_FAQ, 'service-vat-filing': VAT_FILING_FAQ, 'service-vat-refund': VAT_REFUND_FAQ, 'service-tax-advisory': TAX_ADVISORY_FAQ, 'location-abu-dhabi': LOC_ABUDHABI_FAQ, 'location-sharjah': LOC_SHARJAH_FAQ, 'location-ajman': LOC_AJMAN_FAQ, 'location-ras-al-khaimah': LOC_RAK_FAQ, 'location-fujairah': LOC_FUJAIRAH_FAQ, 'location-umm-al-quwain': LOC_UAQ_FAQ, 'einv-deadline': EINV_DEADLINE_FAQ, 'service-transfer-pricing': TRANSFER_PRICING_FAQ, 'service-vat-registration': VAT_REGISTRATION_FAQ, 'services': SERVICES_HUB_FAQ, 'industries': INDUSTRIES_HUB_FAQ, 'industry-real-estate': IND_REALESTATE_FAQ, 'industry-construction': IND_CONSTRUCTION_FAQ, 'industry-trading': IND_TRADING_FAQ, 'industry-hospitality': IND_HOSPITALITY_FAQ, 'industry-ecommerce': IND_ECOMMERCE_FAQ, 'industry-manufacturing': IND_MANUFACTURING_FAQ, 'tool-gratuity': GRATUITY_FAQ, 'tool-vat': VAT_CALC_FAQ };

  function buildJsonLd(page, slug) {
    const blocks = [];
    const chain = breadcrumbChain(page, slug);
    if (chain.length > 1) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: chain.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
      });
    }
    if (page === 'insight') {
      const a = insightBySlug(slug) || DEFAULT_INSIGHT;
      const block = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.title.replace(/\.\s*$/, ''),
        description: a.excerpt,
        author: { '@type': 'Person', name: a.author },
        publisher: ORG,
        mainEntityOfPage: SITE_ORIGIN + pathForInsight(a.slug),
      };
      const iso = isoDate(a.date);
      // Honest freshness: revised articles carry their real revision date.
      if (iso) { block.datePublished = iso; block.dateModified = isoDate(a.updated) || isoDate(a.added) || iso; }
      // Mirror prerender.py: the note's own share card when it has one. The prerendered
      // og:image names it; SPA navigation does not update that tag, so the slug check
      // makes a later navigation fall back to the site card rather than borrow another note's.
      const ogEl = typeof document !== 'undefined' ? document.querySelector('meta[property="og:image"]') : null;
      const ogUrl = (ogEl && ogEl.getAttribute('content')) || '';
      block.image = ogUrl.indexOf('/assets/og/article-' + a.slug + '.jpg') !== -1
        ? { '@type': 'ImageObject', url: ogUrl, width: 1200, height: 630 }
        : SITE_CARD;
      blocks.push(block);
    }
    if (page === 'services' || page === 'e-invoicing' || page.indexOf('service-') === 0 || page.indexOf('industry-') === 0 || page.indexOf('location-') === 0) {
      const meta = PAGE_SEO[page] || {};
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: (meta.title || '').split('|')[0].split('—')[0].trim(),
        description: meta.description,
        serviceType: page.indexOf('location-') === 0 ? 'Accounting services' : (BREADCRUMB_LABELS[page] || 'Accounting services'),
        // Location pages narrow areaServed to their emirate; the provider stays
        // the Dubai firm — service coverage, never a local-presence claim.
        areaServed: page.indexOf('location-') === 0
          ? { '@type': 'AdministrativeArea', name: BREADCRUMB_LABELS[page] }
          : { '@type': 'Country', name: 'United Arab Emirates' },
        provider: ORG,
      });
    }
    if (page.indexOf('tool-') === 0) {
      const meta = PAGE_SEO[page] || {};
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: BREADCRUMB_LABELS[page],
        description: meta.description,
        url: fullUrlForPage(page),
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Web browser',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'AED' },
        provider: ORG,
      });
    }
    if (FAQ_BY_PAGE[page]) {
      blocks.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_BY_PAGE[page].map((f) => ({
          '@type': 'Question', name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      });
    }
    return blocks;
  }

  function applyStructuredData(page, slug) {
    document.querySelectorAll('script[data-aa-jsonld]').forEach((el) => el.remove());
    buildJsonLd(page, slug).forEach((obj) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-aa-jsonld', '');
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
    });
  }

  function applyPageMeta(page, slug) {
    const id = VALID_PAGES.has(page) ? page : 'home';
    let meta, canonical;

    if (id === 'insight') {
      const a = insightBySlug(slug) || DEFAULT_INSIGHT;
      meta = {
        // seoTitle/seoDesc are search-tuned (<=60 / <=158 chars, no brand suffix —
        // Google shows the site name separately); the on-page headline stays a.title.
        title: a.seoTitle || a.title.replace(/\.\s*$/, '') + ' | Authentic Accounting Insights',
        description: a.seoDesc || a.excerpt,
      };
      canonical = SITE_ORIGIN + pathForInsight(a.slug);
    } else {
      meta = PAGE_SEO[id] || PAGE_SEO.home;
      canonical = fullUrlForPage(id);
    }

    document.title = meta.title;

    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonical);

    setMetaContent('meta[property="og:url"]', canonical);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    applyStructuredData(id, slug);
  }

  function redirectLegacyHash() {
    const raw = decodeURIComponent(window.location.hash.slice(1)).trim().toLowerCase();
    if (!raw) return false;
    const page = raw === 'home' ? 'home' : (VALID_PAGES.has(raw) ? raw : 'home');
    history.replaceState(null, '', pathForPage(page) + window.location.search);
    return true;
  }

  // VAT return/payment deadlines — the 28th of the month after each tax period,
  // shifted to the next working day when it falls on the UAE weekend (Sat/Sun).
  // Owner-verified 12-month table (Jul 2026 → Jul 2027); weekend shifts applied,
  // no known public-holiday collisions (Eid dates estimated — reconfirm nearer
  // the time). Regenerate/re-verify annually (see the June reminder). `due` drives
  // the live countdown; `dueLabel`/`period` are the verified display strings.
  const VAT_DEADLINES = [
    { due: '2026-07-28', dueLabel: 'Tuesday, 28 July 2026',      period: 'Quarter ended 30 Jun 2026 (Apr–Jun)' },
    { due: '2026-08-28', dueLabel: 'Friday, 28 August 2026',     period: 'Quarter ended 31 Jul 2026 (May–Jul)' },
    { due: '2026-09-28', dueLabel: 'Monday, 28 September 2026',   period: 'Quarter ended 31 Aug 2026 (Jun–Aug)' },
    { due: '2026-10-28', dueLabel: 'Wednesday, 28 October 2026', period: 'Quarter ended 30 Sep 2026 (Jul–Sep)' },
    { due: '2026-11-30', dueLabel: 'Monday, 30 November 2026',   period: 'Quarter ended 31 Oct 2026 (Aug–Oct)', shifted: true },
    { due: '2026-12-28', dueLabel: 'Monday, 28 December 2026',   period: 'Quarter ended 30 Nov 2026 (Sep–Nov)' },
    { due: '2027-01-28', dueLabel: 'Thursday, 28 January 2027',  period: 'Quarter ended 31 Dec 2026 (Oct–Dec)' },
    { due: '2027-03-01', dueLabel: 'Monday, 1 March 2027',       period: 'Quarter ended 31 Jan 2027 (Nov–Jan)', shifted: true },
    { due: '2027-03-29', dueLabel: 'Monday, 29 March 2027',      period: 'Quarter ended 28 Feb 2027 (Dec–Feb)', shifted: true },
    { due: '2027-04-28', dueLabel: 'Wednesday, 28 April 2027',   period: 'Quarter ended 31 Mar 2027 (Jan–Mar)' },
    { due: '2027-05-28', dueLabel: 'Friday, 28 May 2027',        period: 'Quarter ended 30 Apr 2027 (Feb–Apr)' },
    { due: '2027-06-28', dueLabel: 'Monday, 28 June 2027',       period: 'Quarter ended 31 May 2027 (Mar–May)' },
    { due: '2027-07-28', dueLabel: 'Wednesday, 28 July 2027',    period: 'Quarter ended 30 Jun 2027 (Apr–Jun)' },
  ];

  // ---- Related reading -------------------------------------------------
  //
  // Picks each article's "related" list from what the article already
  // declares — tag, title, excerpt, the law it cites. Nothing to author per
  // article, so this holds at 24 articles and at 240.
  //
  // Replaces a `.slice(0, 3)` that handed every article the same three newest
  // pieces: the newest two collected 67 inbound links each while the page
  // earning 58% of our search clicks had one.
  //
  // Two properties matter and both are enforced below:
  //   RELEVANCE — same tag scores highest; a neighbouring topic is the
  //     fallback, so a one-article tag still lands somewhere sensible instead
  //     of on whatever shares a stray word.
  //   SPREAD    — each pick is penalised by how many links the candidate has
  //     already received in this pass, so link equity distributes instead of
  //     pooling on the newest. Measured on the current 24: every article ends
  //     with 2-5 inbound links, none with zero, and no cross-topic picks.
  //
  // Deterministic: same inputs give the same output, so builds do not churn.
  // TOPIC neighbourhoods, not article ones — this table does not grow as the
  // archive does.
  const RELATED_NEIGHBOURS = {
    'Corporate Tax': ['VAT', 'Compliance', 'E-Invoicing'],
    'VAT': ['Corporate Tax', 'E-Invoicing', 'Compliance'],
    'E-Invoicing': ['VAT', 'Corporate Tax', 'Controls'],
    'Compliance': ['Corporate Tax', 'VAT', 'Controls'],
    'Bookkeeping': ['Financial Reporting', 'Controls', 'VAT'],
    'Financial Reporting': ['Bookkeeping', 'Controls', 'Valuations'],
    'Controls': ['Bookkeeping', 'Financial Reporting', 'Compliance'],
    'Valuations': ['M&A', 'Advisory', 'Financial Reporting'],
    'M&A': ['Valuations', 'Advisory', 'Financial Reporting'],
    'Advisory': ['Valuations', 'M&A', 'Bookkeeping'],
  };

  const RELATED_STOP = new Set(('the a an and or of for to in on at is are was were be been with from by as it its that ' +
    'this what how who whom which when where why not no you your our we us they their than then so if but into out up ' +
    'down over under more most less least new now still just only also can could should would must may might do does ' +
    'did has have had one two three uae dubai abu dhabi emirates business businesses company companies').split(' '));

  const relatedTerms = (s) => {
    const out = new Set();
    String(s || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
      .forEach((w) => { if (w.length > 3 && !RELATED_STOP.has(w)) out.add(w); });
    return out;
  };

  // Citing the same instrument is a precise signal in tax writing.
  const relatedInstruments = (a) => new Set(
    (String(a.reference || '').match(/(Ministerial Decision(?: No\.)? \d+|Cabinet Decision(?: No\.)? \d+|Federal Decree-Law(?: No\.)? \d+|CTGSBR1|CTP003)/g) || [])
      .map((x) => x.replace(/No\. /, ''))
  );

  let relatedCache = null;
  function buildRelatedGraph(count) {
    const live = INSIGHTS.filter((a) => a.published);
    const bags = {};
    live.forEach((a) => {
      const m = {};
      const add = (s, w) => relatedTerms(s).forEach((t) => { m[t] = (m[t] || 0) + w; });
      add(a.title, 3); add(a.seoTitle, 2); add(a.excerpt, 1);
      bags[a.slug] = m;
    });
    const instr = {};
    live.forEach((a) => { instr[a.slug] = relatedInstruments(a); });

    const affinity = (a, b) => {
      let s = 0;
      if (a.tag && a.tag === b.tag) s += 100;
      else {
        const n = RELATED_NEIGHBOURS[a.tag] || [];
        const at = n.indexOf(b.tag);
        if (at !== -1) s += 45 - 8 * at;
      }
      instr[a.slug].forEach((x) => { if (instr[b.slug].has(x)) s += 40; });
      const ma = bags[a.slug], mb = bags[b.slug];
      Object.keys(ma).forEach((t) => { if (mb[t]) s += Math.min(ma[t], mb[t]) * 6; });
      return s;
    };

    const inbound = {}; live.forEach((a) => { inbound[a.slug] = 0; });
    const graph = {};
    // Fixed slug order keeps the result stable across builds.
    live.slice().sort((x, y) => x.slug.localeCompare(y.slug)).forEach((a) => {
      const picks = live.filter((b) => b.slug !== a.slug)
        .map((b) => ({ b, adj: affinity(a, b) - 18 * inbound[b.slug] }))
        .sort((p, q) => q.adj - p.adj || p.b.slug.localeCompare(q.b.slug))
        .slice(0, count)
        .map((o) => o.b);
      graph[a.slug] = picks;
      picks.forEach((b) => { inbound[b.slug]++; });
    });
    return graph;
  }

  // n is fixed at 3 by every caller; the cache assumes that.
  function relatedInsights(slug, n) {
    if (!relatedCache) relatedCache = buildRelatedGraph(n || 3);
    return relatedCache[slug] || INSIGHTS.filter((a) => a.published && a.slug !== slug).slice(0, n || 3);
  }

  window.AARoutes = {
    relatedInsights,
    SITE_ORIGIN,
    // Bumped 3 Aug 2026: the core figures (CT/VAT thresholds, deadlines,
    // penalties, e-invoicing phases) were re-verified by the intent-page and
    // capsule fact-check panels against current law on this date.
    // Derived from the rules register (the oldest verified check), not typed.
    TAX_RULES_ASOF: (window.AARules && window.AARules.asOf()) || '',
    VAT_DEADLINES,
    PAGE_TO_PATH,
    VALID_PAGES,
    PAGE_SEO,
    INSIGHTS,
    DEFAULT_INSIGHT,
    EINVOICE_FAQ,
    CORPTAX_FAQ,
    BOOKKEEPING_FAQ,
    AUDIT_FAQ,
    VALUATIONS_FAQ,
    TRANSACTION_FAQ,
    CFO_FAQ,
    FS_FAQ,
    TAXPLAN_FAQ,
    VAT_FAQ,
    FIXED_ASSET_FAQ,
    FORENSIC_FAQ,
    CONTROLS_FAQ,
    MODELLING_FAQ,
    FEASIBILITY_FAQ,
    STRATEGIC_FAQ,
    TRANSFER_PRICING_FAQ,
    VAT_REGISTRATION_FAQ,
    CT_FILING_FAQ,
    VAT_FILING_FAQ,
    VAT_REFUND_FAQ,
    TAX_ADVISORY_FAQ,
    FAQ_BY_PAGE,
    GRATUITY_FAQ,
    VAT_CALC_FAQ,
    TOOL_SLUGS,
    TOOL_HOSTS,
    ANSWER_FIRST,
    RELATED_READING,
    insightBySlug,
    insightSlugFromPath,
    pageFromPath,
    pathForPage,
    pathForInsight,
    fullUrlForPage,
    applyPageMeta,
    redirectLegacyHash,
  };
})();
