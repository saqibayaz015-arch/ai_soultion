'use client';

const PROCESS_PHASES = [
  {
    phase: '01. Business Discovery & ROI Roadmap',
    duration: 'Week 1',
    summary:
      'We study how your team actually works today, pinpoint where time and leads are slipping through the cracks, and deliver a fixed-price blueprint with clear payback targets.',
    outputs: 'Workflow map · Security & privacy plan · Fixed-scope proposal',
  },
  {
    phase: '02. Custom Build & Real-World Testing',
    duration: 'Weeks 2–4',
    summary:
      'We build your AI agents, chatbots, and workflows connected directly to your software stack and test them against your real historical tickets before anything goes live.',
    outputs: 'Live staging preview · Accuracy verification · Manager approval rules',
  },
  {
    phase: '03. Smooth Launch & Full Ownership',
    duration: 'Weeks 5–6',
    summary:
      'Your system launches with built-in monitoring, staff training, and 100% ownership of the code and workflows—with zero vendor lock-in.',
    outputs: 'Production launch · Team training · Ongoing optimization option',
  },
] as const;

export default function EngagementProcess() {
  return (
    <section className="border-t border-[#e2e2dc] bg-[#f7f7f5] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1d4ed8]">Zero-Disruption Rollout</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0d1117] [text-wrap:balance] sm:text-4xl">
            We handle the heavy lifting from day one to live launch
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[#e2e2dc] border-y border-[#e2e2dc] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {PROCESS_PHASES.map((item) => (
            <div key={item.phase} className="py-7 lg:px-7 lg:first:pl-0 lg:last:pr-0">
              <p className="font-mono text-xs font-semibold text-[#1d4ed8] tabular-nums">
                {item.duration}
              </p>
              <h3 className="font-display mt-2 text-xl font-bold tracking-tight text-[#0d1117]">
                {item.phase}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">{item.summary}</p>
              <p className="mt-4 text-xs font-medium text-[#334155]">{item.outputs}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
