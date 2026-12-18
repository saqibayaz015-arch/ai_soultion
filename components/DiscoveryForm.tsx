'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, CheckCircle2, Send } from 'lucide-react';
import {
  CAPABILITIES,
  formatCurrencyUsd,
  generateInquiryReferenceId,
  validateInquiryForm,
  type InquiryValidationErrors,
  type SavedInquiryRecord,
  type ServiceScopeId,
} from '@/lib/agency-logic';

interface DiscoveryFormProps {
  selectedServices: ServiceScopeId[];
  onToggleService: (id: ServiceScopeId) => void;
  appliedRoiSavingsUsd: number | null;
}

const BUDGET_TIERS = ['$8k – $15k', '$15k – $35k', '$35k – $75k', '$75k+ Enterprise'] as const;
const TIMELINE_OPTIONS = ['Immediate (2–4 Wk)', 'Standard (4–8 Wk)', 'Quarterly Roadmap'] as const;
const STORAGE_KEY = 'kova_last_inquiry_v1';
const STORAGE_EVENT = 'kova_inquiry_updated';

function subscribeInquiryStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getSavedInquiryRaw(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export default function DiscoveryForm({
  selectedServices,
  onToggleService,
  appliedRoiSavingsUsd,
}: DiscoveryFormProps) {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [budgetTier, setBudgetTier] = useState<string>(BUDGET_TIERS[1]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [projectBrief, setProjectBrief] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const savedRaw = useSyncExternalStore(
    subscribeInquiryStorage,
    getSavedInquiryRaw,
    () => null
  );

  let submittedRecord: SavedInquiryRecord | null = null;
  if (savedRaw) {
    try {
      const parsed = JSON.parse(savedRaw) as SavedInquiryRecord;
      if (parsed && parsed.referenceId && parsed.fullName) {
        submittedRecord = parsed;
      }
    } catch {
      submittedRecord = null;
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateInquiryForm({
      fullName,
      workEmail,
      companyName,
      selectedServices,
      budgetTier,
      timeline,
      projectBrief,
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      const record: SavedInquiryRecord = {
        referenceId: generateInquiryReferenceId(),
        submittedAtIso: new Date().toISOString(),
        fullName: fullName.trim(),
        workEmail: workEmail.trim(),
        companyName: companyName.trim(),
        selectedServices: [...selectedServices],
        budgetTier,
        timeline,
        projectBrief: projectBrief.trim(),
        estimatedAnnualSavingsUsd: appliedRoiSavingsUsd ?? undefined,
      };

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
        window.dispatchEvent(new Event(STORAGE_EVENT));
      } catch {
        // Ignore storage write issues
      }

      setIsSubmitting(false);
    }, 250);
  };

  const handleStartNewInquiry = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage removal issues
    }
    setFullName('');
    setWorkEmail('');
    setCompanyName('');
    setProjectBrief('');
    setErrors({});
  };

  return (
    <section id="contact" className="border-t border-[#e2e2dc] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Side: Direct Agency Brief Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#1d4ed8]">Let&apos;s Build Your Solution</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0d1117] [text-wrap:balance] sm:text-4xl">
              Tell us what slows your business down—we&apos;ll map the AI fix
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              Share where your team spends too much manual time or loses customer inquiries. Within
              one business day, a senior solutions architect will reply with a practical automation
              plan tailored to your exact tools and budget.
            </p>

            <dl className="mt-8 space-y-5 border-t border-[#e2e2dc] pt-6 text-sm">
              <div>
                <dt className="font-semibold text-[#0d1117]">What you get on the first call</dt>
                <dd className="mt-1 text-[#475569]">
                  A focused 30-minute breakdown of what can be automated first, expected timeline, and
                  how much monthly cost it saves your business.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#0d1117]">Direct Engineering Desk</dt>
                <dd className="mt-1 font-mono text-xs text-[#334155]">
                  hello@kovasystems.ai · Dubai · London
                </dd>
              </div>
              {appliedRoiSavingsUsd !== null && (
                <div className="rounded-xl border border-[#bfdbfe] bg-[#eff6ff] p-4">
                  <dt className="text-xs font-semibold text-[#1e40af]">
                    ROI Estimate Attached to Brief
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-bold text-[#0d1117] tabular-nums">
                    {formatCurrencyUsd(appliedRoiSavingsUsd)} / year projected savings
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Right Side: Validated Form or Confirmation Card */}
          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div
                data-testid="inquiry-confirmation"
                className="rounded-2xl border border-[#d6d6cf] bg-[#f7f7f5] p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#15803d]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#15803d]">
                      Request Confirmed · {submittedRecord.referenceId}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#0d1117]">
                      Discovery brief received for {submittedRecord.companyName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      Thank you, {submittedRecord.fullName}. We sent a confirmation summary to{' '}
                      <span className="font-medium text-[#0d1117]">
                        {submittedRecord.workEmail}
                      </span>{' '}
                      and our solutions team will follow up within 24 hours.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#e2e2dc] py-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#64748b]">Selected Scope</dt>
                    <dd className="mt-1 font-medium text-[#0d1117]">
                      {submittedRecord.selectedServices
                        .map(
                          (id) =>
                            CAPABILITIES.find((cap) => cap.id === id)?.shortLabel ?? id
                        )
                        .join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748b]">Budget &amp; Timeline</dt>
                    <dd className="mt-1 font-medium text-[#0d1117]">
                      {submittedRecord.budgetTier} · {submittedRecord.timeline}
                    </dd>
                  </div>
                  {submittedRecord.estimatedAnnualSavingsUsd && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#64748b]">Attached ROI Target</dt>
                      <dd className="mt-1 font-mono font-semibold text-[#1d4ed8] tabular-nums">
                        {formatCurrencyUsd(submittedRecord.estimatedAnnualSavingsUsd)} / yr
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#64748b]">Project Brief</dt>
                    <dd className="mt-1 text-[#334155]">{submittedRecord.projectBrief}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleStartNewInquiry}
                  className="mt-6 inline-flex min-h-[42px] items-center rounded-lg border border-[#d6d6cf] bg-white px-4 py-2 text-sm font-medium text-[#0d1117] transition-colors hover:border-[#0d1117] cursor-pointer"
                >
                  Submit Another Project Brief
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#e2e2dc] bg-[#f7f7f5] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#0d1117]"
                    >
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      name="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Zeeshan Raza"
                      aria-invalid={Boolean(errors.fullName)}
                      className="mt-1.5 w-full rounded-lg border border-[#d6d6cf] bg-white px-3.5 py-2.5 text-sm text-[#0d1117] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-xs font-semibold text-[#0d1117]"
                    >
                      Work Email
                    </label>
                    <input
                      id="inquiry-email"
                      name="workEmail"
                      type="email"
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.workEmail)}
                      className="mt-1.5 w-full rounded-lg border border-[#d6d6cf] bg-white px-3.5 py-2.5 text-sm text-[#0d1117] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                    />
                    {errors.workEmail && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                        {errors.workEmail}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inquiry-company"
                      className="block text-xs font-semibold text-[#0d1117]"
                    >
                      Company Name
                    </label>
                    <input
                      id="inquiry-company"
                      name="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Northstar Logistics Ltd"
                      aria-invalid={Boolean(errors.companyName)}
                      className="mt-1.5 w-full rounded-lg border border-[#d6d6cf] bg-white px-3.5 py-2.5 text-sm text-[#0d1117] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                    />
                    {errors.companyName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Services Selection */}
                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#0d1117]">
                    Solutions Needed (Select one or more)
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {CAPABILITIES.map((cap) => {
                      const active = selectedServices.includes(cap.id);
                      return (
                        <button
                          key={cap.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onToggleService(cap.id)}
                          className={`flex min-h-[42px] items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1d4ed8] bg-[#eff6ff] text-[#1e40af]'
                              : 'border-[#d6d6cf] bg-white text-[#334155] hover:border-[#0d1117]'
                          }`}
                        >
                          <span className="truncate">{cap.shortLabel}</span>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {errors.selectedServices && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                      {errors.selectedServices}
                    </p>
                  )}
                </div>

                {/* Budget & Timeline */}
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="block text-xs font-semibold text-[#0d1117]"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="inquiry-budget"
                      value={budgetTier}
                      onChange={(e) => setBudgetTier(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#d6d6cf] bg-white px-3.5 py-2.5 text-sm text-[#0d1117] focus:border-[#1d4ed8] focus:outline-none"
                    >
                      {BUDGET_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-timeline"
                      className="block text-xs font-semibold text-[#0d1117]"
                    >
                      Target Launch Window
                    </label>
                    <select
                      id="inquiry-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#d6d6cf] bg-white px-3.5 py-2.5 text-sm text-[#0d1117] focus:border-[#1d4ed8] focus:outline-none"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Brief */}
                <div className="mt-5">
                  <label
                    htmlFor="inquiry-brief"
                    className="block text-xs font-semibold text-[#0d1117]"
                  >
                    Workflow or Problem Description
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={4}
                    value={projectBrief}
                    onChange={(e) => setProjectBrief(e.target.value)}
                    placeholder="Example: We receive 3,000 WhatsApp and email support requests monthly and need an AI agent integrated with Shopify and Zendesk..."
                    aria-invalid={Boolean(errors.projectBrief)}
                    className="mt-1.5 w-full rounded-lg border border-[#d6d6cf] bg-white px-3.5 py-2.5 text-sm text-[#0d1117] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:outline-none"
                  />
                  {errors.projectBrief && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                      {errors.projectBrief}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#64748b]">
                    Mutual NDA available prior to technical architecture review.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1e40af] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {isSubmitting ? 'Submitting Brief...' : 'Request Architecture Proposal'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
