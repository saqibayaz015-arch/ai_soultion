export type ServiceScopeId = 'agents' | 'chatbots' | 'workflows' | 'rag';

export type CaseStudyIndustry = 'All' | 'Logistics' | 'FinTech' | 'E-Commerce' | 'SaaS';

export interface CapabilityItem {
  id: ServiceScopeId;
  index: string;
  title: string;
  shortLabel: string;
  summary: string;
  deliverables: string[];
  outcomeMetric: string;
  typicalTimeline: string;
  integrations: string[];
}

export interface SimulationStep {
  stepNumber: string;
  actor: string;
  action: string;
  payload: string;
  durationLabel: string;
}

export interface ArchitectureBlueprint {
  id: ServiceScopeId;
  title: string;
  headline: string;
  description: string;
  stack: string[];
  slaTarget: string;
  guardrailNote: string;
  triggerLabel: string;
  steps: SimulationStep[];
}

export interface CaseStudy {
  id: string;
  industry: Exclude<CaseStudyIndustry, 'All'>;
  client: string;
  title: string;
  summary: string;
  primaryMetric: string;
  secondaryMetric: string;
  deploymentWindow: string;
  servicesUsed: string[];
  quote: string;
  authorName: string;
  authorRole: string;
  imageKey: 'logistics' | 'fintech' | 'ecommerce' | 'saas';
}

export interface RoiInput {
  monthlyVolume: number;
  minutesPerTask: number;
  hourlyRateUsd: number;
  selectedScopes: ServiceScopeId[];
}

export interface RoiResult {
  automationCoverageRate: number;
  hoursSavedMonthly: number;
  monthlyCostSavingsUsd: number;
  annualCostSavingsUsd: number;
  estimatedDeploymentWeeks: number;
  estimatedProjectFeeUsd: number;
  paybackMonths: number;
  recommendedTier: 'Focused Pilot' | 'Growth Automation' | 'Enterprise Architecture';
}

export interface InquiryFormInput {
  fullName: string;
  workEmail: string;
  companyName: string;
  selectedServices: ServiceScopeId[];
  budgetTier: string;
  timeline: string;
  projectBrief: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  workEmail?: string;
  companyName?: string;
  selectedServices?: string;
  projectBrief?: string;
}

export interface SavedInquiryRecord extends InquiryFormInput {
  referenceId: string;
  submittedAtIso: string;
  estimatedAnnualSavingsUsd?: number;
}

export const AGENCY_PROOF_METRICS = [
  {
    value: '42+',
    label: 'Businesses Automated',
    detail: 'Custom agents, bots, and workflows live daily',
  },
  {
    value: '3.4x',
    label: 'Average Year-One Return',
    detail: 'Measured in saved payroll and recovered leads',
  },
  {
    value: '< 5 Sec',
    label: 'Customer Reply Speed',
    detail: '24/7 instant responses on WhatsApp and Web',
  },
  {
    value: '4–6 Wk',
    label: 'Idea to Live System',
    detail: 'Delivered end-to-end without disrupting your team',
  },
] as const;

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'agents',
    index: '01',
    title: 'AI Agents That Execute Real Work',
    shortLabel: 'AI Agents',
    summary:
      'Digital operators that read incoming requests, check live account or inventory records, update your CRM and billing tools, and hand complex decisions to your team fully prepared.',
    deliverables: [
      'Multi-step task execution with strict business approval rules',
      'Live sync across your CRM, inventory, and billing software',
      'Full audit history with 1-click manager sign-off on exceptions',
    ],
    outcomeMetric: 'Up to 74% reduction in repetitive back-office work',
    typicalTimeline: '5–7 Weeks',
    integrations: ['Salesforce', 'HubSpot', 'NetSuite', 'PostgreSQL', 'Slack'],
  },
  {
    id: 'chatbots',
    index: '02',
    title: '24/7 Sales & Support Chatbots',
    shortLabel: 'Custom Chatbots',
    summary:
      'Turn WhatsApp, Instagram, and website visitors into booked calls and paid orders—answering pricing, stock, and order-status questions accurately in seconds.',
    deliverables: [
      'Instant order tracking, refunds, and calendar booking',
      'Accurate answers grounded strictly in your pricing and policies',
      'Smooth handoff to your human team with full conversation context',
    ],
    outcomeMetric: '-68% customer wait time within the first 30 days',
    typicalTimeline: '3–4 Weeks',
    integrations: ['WhatsApp Business', 'Intercom', 'Shopify', 'Cal.com', 'Zendesk'],
  },
  {
    id: 'workflows',
    index: '03',
    title: 'Hands-Free Business Workflows',
    shortLabel: 'Workflow Automation',
    summary:
      'Eliminate manual copy-pasting between forms, PDFs, invoices, spreadsheets, and accounting tools so deals, client onboarding, and reporting run automatically.',
    deliverables: [
      'Automated invoice, contract, and purchase-order data entry',
      'Instant client onboarding, invoicing, and team notifications',
      'Built-in error recovery and alerts so nothing ever falls through',
    ],
    outcomeMetric: '180+ team hours reclaimed every month per department',
    typicalTimeline: '3–5 Weeks',
    integrations: ['n8n', 'Make', 'Stripe', 'Linear', 'Google Workspace'],
  },
  {
    id: 'rag',
    index: '04',
    title: 'Private Company Knowledge & Search',
    shortLabel: 'Knowledge & RAG',
    summary:
      'Give every employee immediate, verified answers from your company SOPs, contracts, pricing sheets, and technical manuals—without digging through folders or interrupting senior staff.',
    deliverables: [
      'Respects user permissions so sensitive files stay private',
      'Every answer cites the exact source document and page',
      'Syncs automatically with Google Drive, Notion, and SharePoint',
    ],
    outcomeMetric: '4.8x faster policy and client lookup across teams',
    typicalTimeline: '4–6 Weeks',
    integrations: ['Notion', 'Google Drive', 'Confluence', 'PgVector', 'SharePoint'],
  },
];

export const ARCHITECTURE_BLUEPRINTS: Record<ServiceScopeId, ArchitectureBlueprint> = {
  agents: {
    id: 'agents',
    title: '01. Autonomous Operations Agent',
    headline: 'From inbound ticket or email to verified ERP resolution',
    description:
      'Designed for high-volume operations where an agent must inspect live account records, calculate eligibility, draft actions, and ask a human before committing high-risk changes.',
    stack: ['Next.js Control Plane', 'Python Worker Queue', 'Tool Sandbox', 'PostgreSQL Ledger'],
    slaTarget: 'Median resolution under 14 seconds',
    guardrailNote: 'Amounts above $500 automatically pause for 1-click Slack manager approval.',
    triggerLabel: 'Inbound freight claim #FC-8841 arrives via email',
    steps: [
      {
        stepNumber: '01',
        actor: 'Intake Classifier',
        action: 'Extracts shipment ID, damage category, and attached PDF invoice.',
        payload: 'shipmentId: "SHP-9042" · claimUsd: 380.00 · priority: "Standard"',
        durationLabel: '0.8s',
      },
      {
        stepNumber: '02',
        actor: 'ERP Verification Tool',
        action: 'Queries NetSuite delivery proof and carrier insurance policy limits.',
        payload: 'policyMatch: true · coverageCap: 1500.00 · carrier: "DHL Freight"',
        durationLabel: '1.4s',
      },
      {
        stepNumber: '03',
        actor: 'Policy Reasoning Engine',
        action: 'Confirms claim sits below $500 autonomous threshold with complete docs.',
        payload: 'decision: "AUTO_CREDIT" · confidence: "Verified against SOP-4.2"',
        durationLabel: '1.9s',
      },
      {
        stepNumber: '04',
        actor: 'Ledger & Client Dispatch',
        action: 'Issues credit memo in NetSuite and sends localized client confirmation.',
        payload: 'creditMemo: "CM-4410" · status: "Settled & Logged"',
        durationLabel: '1.1s',
      },
    ],
  },
  chatbots: {
    id: 'chatbots',
    title: '02. Omnichannel Sales & Support Chatbot',
    headline: 'Qualify leads, book meetings, and resolve orders on WhatsApp & Web',
    description:
      'A production conversational assistant wired directly to your product catalog, CRM, and calendar—never inventing prices, policies, or delivery dates.',
    stack: ['WhatsApp Cloud API', 'Web Widget SDK', 'CRM Sync', 'Cal.com / Calendly'],
    slaTarget: 'First token under 900 milliseconds',
    guardrailNote: 'Strict schema validation prevents unverified discounts or off-policy promises.',
    triggerLabel: 'Prospect messages on WhatsApp requesting enterprise pricing & demo',
    steps: [
      {
        stepNumber: '01',
        actor: 'Channel Gateway',
        action: 'Receives WhatsApp message and loads CRM contact profile if existing.',
        payload: 'channel: "WhatsApp" · locale: "en-AE" · companySize: "120 seats"',
        durationLabel: '0.3s',
      },
      {
        stepNumber: '02',
        actor: 'Knowledge Grounding',
        action: 'Retrieves enterprise SLA sheet and current onboarding availability.',
        payload: 'source: "Enterprise-Rate-Card-2026.pdf" · citationAttached: true',
        durationLabel: '0.6s',
      },
      {
        stepNumber: '03',
        actor: 'Qualification & Booking',
        action: 'Confirms budget fit and proposes 3 live slots from Account Executive calendar.',
        payload: 'slotsOffered: ["Tue 10:00", "Wed 14:30", "Thu 11:00"] · booked: true',
        durationLabel: '0.9s',
      },
      {
        stepNumber: '04',
        actor: 'HubSpot Sync',
        action: 'Creates deal record with transcript summary and sends calendar invite.',
        payload: 'hubspotDealId: "DL-7782" · owner: "A. Mansoor"',
        durationLabel: '0.5s',
      },
    ],
  },
  workflows: {
    id: 'workflows',
    title: '03. End-to-End Revenue & Finance Workflow',
    headline: 'Connect intake forms, contracts, billing, and Slack without manual copy-paste',
    description:
      'Deterministic workflow pipelines combining structured document parsing with API orchestration so every signed deal provisions cleanly across your stack.',
    stack: ['n8n Enterprise', 'Stripe Webhooks', 'DocuSign API', 'Slack Ops Alerts'],
    slaTarget: 'Zero dropped webhooks with idempotent retries',
    guardrailNote: 'Dead-letter fallback alerts finance ops immediately if any downstream API stalls.',
    triggerLabel: 'Client signs Master Services Agreement in DocuSign',
    steps: [
      {
        stepNumber: '01',
        actor: 'Webhook Listener',
        action: 'Validates cryptographic DocuSign signature and extracts deal terms.',
        payload: 'contractValue: "$48,000" · billingCycle: "Quarterly" · term: "12mo"',
        durationLabel: '0.4s',
      },
      {
        stepNumber: '02',
        actor: 'Document Parser',
        action: 'Extracts tax ID, billing entity, and custom SLA clauses into JSON.',
        payload: 'entity: "Northbridge Logistics Ltd" · vatVerified: true',
        durationLabel: '1.7s',
      },
      {
        stepNumber: '03',
        actor: 'Billing & Workspace Setup',
        action: 'Generates Stripe invoice, creates Linear project board, and provisions portal.',
        payload: 'invoice: "INV-2094" · linearProject: "NBL-Q4"',
        durationLabel: '1.2s',
      },
      {
        stepNumber: '04',
        actor: 'Account Team Brief',
        action: 'Posts structured onboarding summary to #client-launches in Slack.',
        payload: 'notified: ["#client-launches"] · onboardingKickoff: "Scheduled"',
        durationLabel: '0.3s',
      },
    ],
  },
  rag: {
    id: 'rag',
    title: '04. Private Knowledge & Compliance Copilot',
    headline: 'Instant, citation-backed answers across thousands of internal files',
    description:
      'Built for legal, compliance, and technical support teams that need exact answers with clickable page citations—while honoring user-level folder permissions.',
    stack: ['Hybrid Vector Index', 'Permission Filter', 'Citation Verifier', 'Drive / Notion Sync'],
    slaTarget: '100% of claims linked to primary source passages',
    guardrailNote: 'Queries return an explicit "Not found in approved docs" instead of guessing.',
    triggerLabel: 'Support engineer asks about EU data-residency clause for Tier-2 client',
    steps: [
      {
        stepNumber: '01',
        actor: 'ACL Permission Gate',
        action: 'Checks user role and restricts vector index to authorized legal folders.',
        payload: 'role: "SolutionsLead" · allowedScopes: ["DPA-2026", "SOC2-Controls"]',
        durationLabel: '0.2s',
      },
      {
        stepNumber: '02',
        actor: 'Hybrid Retrieval',
        action: 'Runs dense semantic + BM25 exact-term search across 14,200 chunks.',
        payload: 'topMatches: 6 · primaryDoc: "EU-DPA-Annex-B.pdf (p. 11)"',
        durationLabel: '0.7s',
      },
      {
        stepNumber: '03',
        actor: 'Grounded Synthesis',
        action: 'Drafts concise operational answer anchored exclusively to retrieved clauses.',
        payload: 'citations: 3 · unverifiedClaims: 0',
        durationLabel: '1.5s',
      },
      {
        stepNumber: '04',
        actor: 'Verification Output',
        action: 'Displays answer with expandable source excerpts and last-updated timestamp.',
        payload: 'docUpdated: "2026-10-14" · auditTrailId: "QRY-9910"',
        durationLabel: '0.2s',
      },
    ],
  },
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-harborline',
    industry: 'Logistics',
    client: 'Harborline Freight Group',
    title: 'Autonomous claims & shipment exception agent',
    summary:
      'Replaced manual spreadsheet triage across 14 regional hubs with an AI agent connected to NetSuite, carrier tracking APIs, and automated customer notifications.',
    primaryMetric: '-72% Ticket Handling Time',
    secondaryMetric: '$410K Annual Ops Savings',
    deploymentWindow: 'Deployed in 6 Weeks',
    servicesUsed: ['Autonomous AI Agents', 'Workflow Automation'],
    quote:
      'Before Kova Systems, our coordinators spent four hours every morning cross-checking carrier PDFs. Now routine claims settle automatically before 9 AM, and complex cases arrive with every document already verified.',
    authorName: 'Tariq Al-Mansoor',
    authorRole: 'VP of Operations, Harborline Freight Group',
    imageKey: 'logistics',
  },
  {
    id: 'cs-meridian-wealth',
    industry: 'FinTech',
    client: 'Meridian Treasury Partners',
    title: 'Permission-aware compliance & advisory copilot',
    summary:
      'Built an internal RAG knowledge platform indexing 18,000 regulatory filings and onboarding policies with strict role permissions and page-level source citations.',
    primaryMetric: '4.6x Faster Compliance Review',
    secondaryMetric: 'Zero Uncited Outputs in Audit',
    deploymentWindow: 'Deployed in 5 Weeks',
    servicesUsed: ['Private Knowledge & RAG', 'Autonomous AI Agents'],
    quote:
      'Our analysts needed instant answers across changing regional mandates without risking hallucinated advice. Every response cites the exact paragraph in our approved binder.',
    authorName: 'Claire Henderson',
    authorRole: 'Head of Risk & Compliance, Meridian Treasury Partners',
    imageKey: 'fintech',
  },
  {
    id: 'cs-verve-commerce',
    industry: 'E-Commerce',
    client: 'Verve Home & Living',
    title: 'WhatsApp & Web concierge integrated with Shopify',
    summary:
      'Launched a multilingual conversational assistant handling pre-purchase sizing questions, live courier tracking, and instant exchange approvals 24/7.',
    primaryMetric: '+142% Qualified Store Conversions',
    secondaryMetric: '68% Fewer Live Support Escalations',
    deploymentWindow: 'Deployed in 4 Weeks',
    servicesUsed: ['Omnichannel Chatbots', 'Workflow Automation'],
    quote:
      'Shoppers get exact stock dimensions and delivery dates inside WhatsApp in under two seconds, which lifted our assisted checkout rate immediately.',
    authorName: 'Nadia Qureshi',
    authorRole: 'Director of E-Commerce, Verve Home & Living',
    imageKey: 'ecommerce',
  },
  {
    id: 'cs-stackpulse',
    industry: 'SaaS',
    client: 'StackPulse Cloud',
    title: 'Automated enterprise onboarding & billing pipeline',
    summary:
      'Engineered an end-to-end revenue workflow linking HubSpot deal closure, MSA extraction, Stripe invoicing, and automated tenant provisioning.',
    primaryMetric: '99.4% Touchless Provisioning',
    secondaryMetric: '195 Team Hours Saved Monthly',
    deploymentWindow: 'Deployed in 4 Weeks',
    servicesUsed: ['Workflow Automation', 'Omnichannel Chatbots'],
    quote:
      'Deal-to-workspace handoff used to take three business days and two finance reviewers. It now completes in under ninety seconds with full audit logging.',
    authorName: 'Daniel Park',
    authorRole: 'Chief Operating Officer, StackPulse Cloud',
    imageKey: 'saas',
  },
];

const SCOPE_COVERAGE_WEIGHTS: Record<ServiceScopeId, number> = {
  agents: 0.22,
  chatbots: 0.24,
  workflows: 0.2,
  rag: 0.14,
};

const SCOPE_BASE_WEEKS: Record<ServiceScopeId, number> = {
  agents: 3,
  chatbots: 2,
  workflows: 2,
  rag: 2.5,
};

const SCOPE_BASE_FEE: Record<ServiceScopeId, number> = {
  agents: 7500,
  chatbots: 4500,
  workflows: 5000,
  rag: 6000,
};

export function calculateAutomationRoi(input: RoiInput): RoiResult {
  const safeVolume = Math.max(100, Math.min(100000, Math.round(input.monthlyVolume)));
  const safeMinutes = Math.max(1, Math.min(120, input.minutesPerTask));
  const safeHourlyRate = Math.max(10, Math.min(300, input.hourlyRateUsd));

  const scopes: ServiceScopeId[] =
    input.selectedScopes.length > 0 ? Array.from(new Set(input.selectedScopes)) : ['workflows'];

  const rawCoverage = scopes.reduce((sum, id) => sum + SCOPE_COVERAGE_WEIGHTS[id], 0.18);
  const automationCoverageRate = Math.min(0.82, Math.round(rawCoverage * 100) / 100);

  const totalMonthlyHours = (safeVolume * safeMinutes) / 60;
  const hoursSavedMonthly = Math.round(totalMonthlyHours * automationCoverageRate);
  const monthlyCostSavingsUsd = Math.round(hoursSavedMonthly * safeHourlyRate);
  const annualCostSavingsUsd = monthlyCostSavingsUsd * 12;

  const combinedWeeks = scopes.reduce((sum, id) => sum + SCOPE_BASE_WEEKS[id], 1.5);
  const estimatedDeploymentWeeks = Math.max(3, Math.min(12, Math.round(combinedWeeks)));

  const estimatedProjectFeeUsd = scopes.reduce((sum, id) => sum + SCOPE_BASE_FEE[id], 0);
  const paybackMonths =
    monthlyCostSavingsUsd > 0
      ? Math.max(0.5, Math.round((estimatedProjectFeeUsd / monthlyCostSavingsUsd) * 10) / 10)
      : 12;

  let recommendedTier: RoiResult['recommendedTier'] = 'Focused Pilot';
  if (scopes.length >= 3 || estimatedProjectFeeUsd >= 15000) {
    recommendedTier = 'Enterprise Architecture';
  } else if (scopes.length === 2 || safeVolume >= 3500) {
    recommendedTier = 'Growth Automation';
  }

  return {
    automationCoverageRate,
    hoursSavedMonthly,
    monthlyCostSavingsUsd,
    annualCostSavingsUsd,
    estimatedDeploymentWeeks,
    estimatedProjectFeeUsd,
    paybackMonths,
    recommendedTier,
  };
}

export function filterCaseStudies(industry: CaseStudyIndustry): CaseStudy[] {
  if (industry === 'All') {
    return CASE_STUDIES;
  }
  return CASE_STUDIES.filter((study) => study.industry === industry);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiryForm(input: InquiryFormInput): {
  isValid: boolean;
  errors: InquiryValidationErrors;
} {
  const errors: InquiryValidationErrors = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_PATTERN.test(input.workEmail.trim())) {
    errors.workEmail = 'Please enter a valid work email address.';
  }

  if (input.companyName.trim().length < 2) {
    errors.companyName = 'Please enter your company or organization name.';
  }

  if (!input.selectedServices || input.selectedServices.length === 0) {
    errors.selectedServices = 'Select at least one AI solution area.';
  }

  if (input.projectBrief.trim().length < 15) {
    errors.projectBrief =
      'Describe your workflow or goal in at least 15 characters so we can scope accurately.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatCurrencyUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateInquiryReferenceId(date: Date = new Date()): string {
  const year = date.getUTCFullYear().toString().slice(-2);
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const suffix = String(
    (date.getUTCHours() * 3600 + date.getUTCMinutes() * 60 + date.getUTCSeconds()) % 10000
  ).padStart(4, '0');
  return `KOVA-${year}${month}${day}-${suffix}`;
}
