'use client';

import { useState, useEffect } from 'react';
import { Play, RotateCcw, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import {
  ARCHITECTURE_BLUEPRINTS,
  CAPABILITIES,
  type ServiceScopeId,
} from '@/lib/agency-logic';

interface ArchitectureExplorerProps {
  activeBlueprint: ServiceScopeId;
  onSelectBlueprint: (id: ServiceScopeId) => void;
  onRequestBlueprintQuote: (id: ServiceScopeId) => void;
}

export default function ArchitectureExplorer({
  activeBlueprint,
  onSelectBlueprint,
  onRequestBlueprintQuote,
}: ArchitectureExplorerProps) {
  const [completedStepCount, setCompletedStepCount] = useState<number>(4);
  const [isStepping, setIsStepping] = useState(false);

  const blueprint = ARCHITECTURE_BLUEPRINTS[activeBlueprint];

  useEffect(() => {
    if (!isStepping) return;

    if (completedStepCount >= blueprint.steps.length) {
      const doneTimer = window.setTimeout(() => setIsStepping(false), 180);
      return () => window.clearTimeout(doneTimer);
    }

    const stepTimer = window.setTimeout(() => {
      setCompletedStepCount((prev) => Math.min(blueprint.steps.length, prev + 1));
    }, 450);

    return () => window.clearTimeout(stepTimer);
  }, [isStepping, completedStepCount, blueprint.steps.length]);

  const handleTabChange = (id: ServiceScopeId) => {
    onSelectBlueprint(id);
    setIsStepping(false);
    setCompletedStepCount(ARCHITECTURE_BLUEPRINTS[id].steps.length);
  };

  const handleRunTrace = () => {
    setCompletedStepCount(1);
    setIsStepping(true);
  };

  const handleResetTrace = () => {
    setIsStepping(false);
    setCompletedStepCount(blueprint.steps.length);
  };

  return (
    <section id="architecture" className="bg-[#0d1117] py-16 text-slate-100 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800 pb-8 lg:flex-row lg:items-end">
          <div className="lg:max-w-lg">
            <p className="text-sm font-medium text-[#60a5fa]">Inside Your Solution</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Watch how a single request resolves itself from start to finish
            </h2>
          </div>

          {/* Interactive Blueprint Tab Selector */}
          <div
            role="tablist"
            aria-label="Select AI system architecture blueprint"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-[#161b22] p-1.5 sm:flex-nowrap lg:shrink-0"
          >
            {CAPABILITIES.map((cap) => {
              const isSelected = activeBlueprint === cap.id;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(cap.id)}
                  className={`min-h-[40px] rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa] cursor-pointer ${
                    isSelected
                      ? 'bg-[#1d4ed8] text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {cap.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Blueprint Detail Split */}
        <div
          role="tabpanel"
          aria-label={blueprint.title}
          className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Side: Narrative, Stack & Guardrails */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.01em] text-slate-400">
              {blueprint.title}
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
              {blueprint.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed tracking-[0.01em] text-slate-300 sm:text-base">
              {blueprint.description}
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-800 pt-6">
              <div>
                <p className="text-xs font-medium text-slate-400">Sample Production Trigger</p>
                <p className="mt-1 text-sm font-medium text-white">{blueprint.triggerLabel}</p>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">Core Engineering Stack</p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-200">
                  {blueprint.stack.join(' · ')}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-slate-800 pt-5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-slate-400">Latency SLA</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-200">
                      {blueprint.slaTarget}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-slate-400">Safety Guardrail</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-200">
                      {blueprint.guardrailNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onRequestBlueprintQuote(activeBlueprint)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#0d1117] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#e2e8f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa] cursor-pointer"
              >
                Scope This Architecture
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Side: Interactive Step-by-Step Execution Trace */}
          <div className="rounded-2xl border border-slate-800 bg-[#161b22] p-5 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <p className="text-sm font-semibold text-white">Execution Flow Trace</p>
                <p className="text-xs text-slate-400">
                  Showing {completedStepCount} of {blueprint.steps.length} verified pipeline stages
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRunTrace}
                  disabled={isStepping}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1d4ed8] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#2563eb] disabled:opacity-60 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {isStepping ? 'Running Trace...' : 'Run Step-by-Step Preview'}
                </button>
                <button
                  type="button"
                  onClick={handleResetTrace}
                  aria-label="Reset blueprint trace preview"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1117] px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Show All
                </button>
              </div>
            </div>

            <ol className="mt-5 divide-y divide-slate-800/80">
              {blueprint.steps.map((step, index) => {
                const isActive = index < completedStepCount;
                return (
                  <li
                    key={step.stepNumber}
                    className={`py-4 transition-opacity duration-200 first:pt-1 last:pb-1 ${
                      isActive ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsStepping(false);
                        setCompletedStepCount(index + 1);
                      }}
                      className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa] cursor-pointer"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs font-semibold text-[#60a5fa] tabular-nums">
                            {step.stepNumber}
                          </span>
                          <span className="text-sm font-semibold text-white">{step.actor}</span>
                        </div>
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {isActive ? `${step.durationLabel} · Completed` : 'Pending'}
                        </span>
                      </div>
                      <p className="mt-1.5 pl-7 text-sm text-slate-300">{step.action}</p>
                      <p className="mt-2 pl-7 font-mono text-xs text-slate-400">
                        {step.payload}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
