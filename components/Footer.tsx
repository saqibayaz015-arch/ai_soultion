'use client';

export default function Footer() {
  return (
    <footer className="border-t border-[#e2e2dc] bg-[#f7f7f5] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center">
        <div className="shrink-0">
          <a
            href="#"
            className="font-display text-lg font-bold tracking-tight text-[#0d1117] whitespace-nowrap"
          >
            Kova Systems
          </a>
          <p className="mt-1 text-xs text-[#64748b]">
            AI Agents · Chatbots · Workflow Automation · Dubai &amp; London
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#475569] lg:flex-nowrap"
        >
          <a href="#capabilities" className="whitespace-nowrap transition-colors hover:text-[#0d1117]">
            Capabilities
          </a>
          <a href="#architecture" className="whitespace-nowrap transition-colors hover:text-[#0d1117]">
            Architecture
          </a>
          <a href="#roi-estimator" className="whitespace-nowrap transition-colors hover:text-[#0d1117]">
            ROI Estimator
          </a>
          <a href="#case-studies" className="whitespace-nowrap transition-colors hover:text-[#0d1117]">
            Case Studies
          </a>
          <a href="#contact" className="whitespace-nowrap transition-colors hover:text-[#0d1117]">
            Contact
          </a>
        </nav>

        <p className="text-xs text-[#64748b] whitespace-nowrap shrink-0">
          © {new Date().getFullYear()} Kova Systems Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
