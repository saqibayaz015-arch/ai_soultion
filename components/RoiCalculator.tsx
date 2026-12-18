'use client';

import { ArrowRight, Check } from 'lucide-react';
import {
  CAPABILITIES,
  calculateAutomationRoi,
  formatCurrencyUsd,
  type ServiceScopeId,
} from '@/lib/agency-logic';

interface RoiCalculatorProps {
  monthlyVolume: number;
  minutesPerTask: number;
  hourlyRateUsd: number;
  selectedScopes: ServiceScopeId[];
  onChangeVolume: (val: number) => void;
  onChangeMinutes: (val: number) => void;
  onChangeHourlyRate: (val: number) => void;
  onToggleScope: (id: ServiceScopeId) => void;
  onApplyToInquiry: (annualSavingsUsd: number) => void;
}

export default function RoiCalculator({
  monthlyVolume,
  minutesPerTask,
  hourlyRateUsd,
  selectedScopes,
  onChangeVolume,
  onChangeMinutes,
  onChangeHourlyRate,
  onToggleScope,
  onApplyToInquiry,
}: RoiCalculatorProps) {
  const result = calculateAutomationRoi({
    monthlyVolume,
    minutesPerTask,
    hourlyRateUsd,
    selectedScopes,
  });

  return (
    <section id="roi-estimator" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1d4ed8]">Calculate Your Business Impact</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0d1117] [text-wrap:balance] sm:text-4xl">
            See how much payroll and time your business reclaims every month
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
            Plug in your current ticket or task volume to preview realistic annual savings and how
            quickly an automated system pays for itself.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Controls Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#e2e2dc] bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-7">
              {/* Volume Slider */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="roi-volume"
                    className="text-sm font-semibold text-[#0d1117]"
                  >
                    Monthly Tickets, Inquiries, or Manual Tasks
                  </label>
                  <span className="font-mono text-base font-semibold text-[#1d4ed8] whitespace-nowrap shrink-0 tabular-nums">
                    {monthlyVolume.toLocaleString('en-US')} / mo
                  </span>
                </div>
                <input
                  id="roi-volume"
                  type="range"
                  min={500}
                  max={25000}
                  step={500}
                  value={monthlyVolume}
                  onChange={(e) => onChangeVolume(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#e2e2dc] accent-[#1d4ed8]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-xs text-[#64748b] tabular-nums">
                  <span>500</span>
                  <span>12,500</span>
                  <span>25,000</span>
                </div>
              </div>

              {/* Minutes Per Task Slider */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="roi-minutes"
                    className="text-sm font-semibold text-[#0d1117]"
                  >
                    Average Handling Time per Task
                  </label>
                  <span className="font-mono text-base font-semibold text-[#1d4ed8] whitespace-nowrap shrink-0 tabular-nums">
                    {minutesPerTask} min
                  </span>
                </div>
                <input
                  id="roi-minutes"
                  type="range"
                  min={3}
                  max={45}
                  step={1}
                  value={minutesPerTask}
                  onChange={(e) => onChangeMinutes(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#e2e2dc] accent-[#1d4ed8]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-xs text-[#64748b] tabular-nums">
                  <span>3 min</span>
                  <span>24 min</span>
                  <span>45 min</span>
                </div>
              </div>

              {/* Hourly Cost Slider */}
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="roi-rate"
                    className="text-sm font-semibold text-[#0d1117]"
                  >
                    Blended Team Hourly Cost (USD)
                  </label>
                  <span className="font-mono text-base font-semibold text-[#1d4ed8] whitespace-nowrap shrink-0 tabular-nums">
                    ${hourlyRateUsd} / hr
                  </span>
                </div>
                <input
                  id="roi-rate"
                  type="range"
                  min={20}
                  max={120}
                  step={5}
                  value={hourlyRateUsd}
                  onChange={(e) => onChangeHourlyRate(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#e2e2dc] accent-[#1d4ed8]"
                />
                <div className="mt-1.5 flex justify-between font-mono text-xs text-[#64748b] tabular-nums">
                  <span>$20/hr</span>
                  <span>$70/hr</span>
                  <span>$120/hr</span>
                </div>
              </div>

              {/* Scope Multi-Select Buttons */}
              <div className="border-t border-[#e2e2dc] pt-6">
                <p className="text-sm font-semibold text-[#0d1117]">
                  Included Solution Modules
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CAPABILITIES.map((cap) => {
                    const active = selectedScopes.includes(cap.id);
                    return (
                      <button
                        key={cap.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onToggleScope(cap.id)}
                        className={`flex min-h-[44px] items-center justify-between gap-2 rounded-lg border px-4 py-2.5 text-left text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1d4ed8] bg-[#eff6ff] text-[#1e40af]'
                            : 'border-[#d6d6cf] bg-white text-[#334155] hover:border-[#0d1117]'
                        }`}
                      >
                        <span className="truncate">{cap.shortLabel}</span>
                        {active && (
                          <Check className="h-4 w-4 shrink-0 text-[#1d4ed8]" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Projection Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#e2e2dc] bg-[#efefea] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#475569]">
                Recommended Engagement
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                {result.recommendedTier}
              </p>

              <p className="mt-4 text-sm font-medium text-[#334155]">
                Projected Annual Cost Savings
              </p>
              <p
                data-testid="roi-annual-savings"
                className="mt-1 font-mono text-4xl font-bold tracking-tight text-[#0d1117] tabular-nums sm:text-5xl"
              >
                {formatCurrencyUsd(result.annualCostSavingsUsd)}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-[#d6d6cf] py-6">
                <div>
                  <dt className="text-xs font-medium text-[#475569]">Hours Reclaimed Monthly</dt>
                  <dd
                    data-testid="roi-hours-saved"
                    className="mt-1 font-mono text-xl font-semibold text-[#0d1117] tabular-nums"
                  >
                    {result.hoursSavedMonthly.toLocaleString('en-US')} hrs
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#475569]">Automation Coverage</dt>
                  <dd className="mt-1 font-mono text-xl font-semibold text-[#0d1117] tabular-nums">
                    {Math.round(result.automationCoverageRate * 100)}%
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#475569]">Estimated Launch</dt>
                  <dd className="mt-1 font-mono text-xl font-semibold text-[#0d1117] tabular-nums">
                    {result.estimatedDeploymentWeeks} Weeks
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#475569]">Estimated Payback</dt>
                  <dd className="mt-1 font-mono text-xl font-semibold text-[#0d1117] tabular-nums">
                    {result.paybackMonths} mo
                  </dd>
                </div>
              </dl>

              <p className="mt-5 text-xs leading-relaxed text-[#475569]">
                Projections use conservative coverage benchmarks ({Math.round(result.automationCoverageRate * 100)}% of selected task volume) with human escalation preserved for edge cases.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onApplyToInquiry(result.annualCostSavingsUsd)}
              className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0d1117] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer"
            >
              Apply Estimate to Project Brief
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
