'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Check, Cpu, MessageSquare, Workflow, Database } from 'lucide-react';
import bentoAgentsImg from '@/src/assets/images/bento_autonomous_agents_1797608536056.jpg';
import { CAPABILITIES, type ServiceScopeId } from '@/lib/agency-logic';

interface CapabilitiesBentoProps {
  selectedScopes: ServiceScopeId[];
  onInspectBlueprint: (id: ServiceScopeId) => void;
  onToggleScopeForQuote: (id: ServiceScopeId) => void;
}

const CAPABILITY_ICONS: Record<ServiceScopeId, typeof Cpu> = {
  agents: Cpu,
  chatbots: MessageSquare,
  workflows: Workflow,
  rag: Database,
};

export default function CapabilitiesBento({
  selectedScopes,
  onInspectBlueprint,
  onToggleScopeForQuote,
}: CapabilitiesBentoProps) {
  const [agentsImgFailed, setAgentsImgFailed] = useState(false);

  const agentsCap = CAPABILITIES[0];
  const chatbotsCap = CAPABILITIES[1];
  const workflowsCap = CAPABILITIES[2];
  const ragCap = CAPABILITIES[3];

  const renderScopeActionRow = (id: ServiceScopeId) => {
    const isIncluded = selectedScopes.includes(id);
    return (
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e2dc] pt-4">
        <button
          type="button"
          onClick={() => onInspectBlueprint(id)}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] whitespace-nowrap shrink-0 transition-colors hover:text-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer"
        >
          Inspect Blueprint
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onToggleScopeForQuote(id)}
          aria-pressed={isIncluded}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            isIncluded
              ? 'border-[#1d4ed8] bg-[#eff6ff] text-[#1e40af]'
              : 'border-[#d6d6cf] bg-white text-[#334155] hover:border-[#0d1117] hover:text-[#0d1117]'
          }`}
        >
          {isIncluded && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          {isIncluded ? 'Added to Scope' : 'Add to Project Scope'}
        </button>
      </div>
    );
  };

  return (
    <section id="capabilities" className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#e2e2dc] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#1d4ed8]">What We Build for Your Business</p>
            <h2 className="font-display mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[#0d1117] [text-wrap:balance] sm:text-4xl">
              Every repetitive bottleneck in your business, handled automatically
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569]">
            Whether you are losing leads after hours, buried in manual data entry, or overwhelmed
            by support tickets, we build the exact AI system your team needs.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 01. Autonomous AI Agents (Wide Feature Card) */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#e2e2dc] bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#64748b]">
                  {agentsCap.typicalTimeline}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {agentsCap.integrations.slice(0, 3).join(' / ')}
                </span>
                <Cpu className="h-5 w-5 text-[#1d4ed8]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0d1117]">
                {agentsCap.index}. {agentsCap.title}
              </h3>
              <p className="mt-2.5 max-w-[60ch] text-sm leading-relaxed text-[#475569] sm:text-base">
                {agentsCap.summary}
              </p>

              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#e2e2dc] bg-[#efefea]">
                {!agentsImgFailed ? (
                  <Image
                    src={bentoAgentsImg}
                    alt="Isometric modular system diagram representing multi-step autonomous AI agent orchestration"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    referrerPolicy="no-referrer"
                    onError={() => setAgentsImgFailed(true)}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#161b22] text-sm font-medium text-slate-300">
                    Autonomous Agent Orchestration Layer
                  </div>
                )}
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {agentsCap.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#334155]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {renderScopeActionRow(agentsCap.id)}
          </article>

          {/* 02. Omnichannel Chatbots */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#e2e2dc] bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#64748b]">
                  {chatbotsCap.typicalTimeline}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  WhatsApp, Web &amp; Intercom
                </span>
                <MessageSquare className="h-5 w-5 text-[#1d4ed8]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0d1117]">
                {chatbotsCap.index}. {chatbotsCap.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                {chatbotsCap.summary}
              </p>

              {/* Clean typographic channel matrix without nested cards */}
              <div className="mt-6 border-y border-[#e2e2dc] py-4">
                <p className="text-xs font-semibold text-[#0d1117]">
                  Supported Channels &amp; Actions
                </p>
                <div className="mt-3 grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                  <div>
                    <p className="font-medium text-[#0d1117]">WhatsApp Business</p>
                    <p className="text-xs text-[#64748b]">Order lookup &amp; booking</p>
                  </div>
                  <div>
                    <p className="font-medium text-[#0d1117]">Website Concierge</p>
                    <p className="text-xs text-[#64748b]">Lead qualification &amp; routing</p>
                  </div>
                  <div>
                    <p className="font-medium text-[#0d1117]">Intercom &amp; Zendesk</p>
                    <p className="text-xs text-[#64748b]">Tier-1 resolution &amp; handoff</p>
                  </div>
                  <div>
                    <p className="font-medium text-[#0d1117]">Slack Internal Desk</p>
                    <p className="text-xs text-[#64748b]">IT &amp; HR policy answers</p>
                  </div>
                </div>
              </div>

              <p className="mt-5 font-mono text-xs font-medium text-[#0d1117] tabular-nums">
                Benchmark: {chatbotsCap.outcomeMetric}
              </p>

              <ul className="mt-4 space-y-2.5">
                {chatbotsCap.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#334155]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {renderScopeActionRow(chatbotsCap.id)}
          </article>

          {/* 03. End-to-End Workflow Automation */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#e2e2dc] bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#64748b]">
                  {workflowsCap.typicalTimeline}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  n8n, Make &amp; Custom APIs
                </span>
                <Workflow className="h-5 w-5 text-[#1d4ed8]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0d1117]">
                {workflowsCap.index}. {workflowsCap.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569] sm:text-base">
                {workflowsCap.summary}
              </p>

              <div className="mt-6 border-y border-[#e2e2dc] py-4">
                <p className="text-xs font-semibold text-[#0d1117]">Common Automated Pipelines</p>
                <div className="mt-3 space-y-2 text-sm text-[#334155]">
                  <div className="flex items-center justify-between">
                    <span>Signed MSA → Stripe Invoice + Project Setup</span>
                    <span className="font-mono text-xs text-[#64748b] tabular-nums">~90s</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Vendor PDF → ERP Line-Item Entry</span>
                    <span className="font-mono text-xs text-[#64748b] tabular-nums">~12s</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Inbound Lead → Enrich + CRM Score + Slack</span>
                    <span className="font-mono text-xs text-[#64748b] tabular-nums">~4s</span>
                  </div>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {workflowsCap.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-[#334155]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {renderScopeActionRow(workflowsCap.id)}
          </article>

          {/* 04. Private Knowledge & RAG Systems */}
          <article className="flex flex-col justify-between rounded-2xl border border-[#e2e2dc] bg-white p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-[#64748b]">
                  {ragCap.typicalTimeline}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {ragCap.integrations.slice(0, 3).join(' / ')}
                </span>
                <Database className="h-5 w-5 text-[#1d4ed8]" aria-hidden="true" />
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0d1117]">
                {ragCap.index}. {ragCap.title}
              </h3>
              <p className="mt-2.5 max-w-[62ch] text-sm leading-relaxed text-[#475569] sm:text-base">
                {ragCap.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[#e2e2dc] py-5 sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xl font-semibold text-[#0d1117] tabular-nums">
                    100%
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#334155]">
                    Citation-backed responses
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748b]">
                    Every claim links to exact source page
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-[#0d1117] tabular-nums">
                    ACL
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#334155]">
                    Role-level document filtering
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748b]">
                    Mirrors Drive, Notion &amp; SharePoint permissions
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-semibold text-[#0d1117] tabular-nums">
                    4.8x
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#334155]">
                    Faster internal lookup
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748b]">
                    Measured across legal and support teams
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ragCap.deliverables.map((item) => {
                  const Icon = CAPABILITY_ICONS.rag;
                  return (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#334155]">
                      <Icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1d4ed8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {renderScopeActionRow(ragCap.id)}
          </article>
        </div>
      </div>
    </section>
  );
}
