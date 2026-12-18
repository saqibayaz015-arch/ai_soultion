'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, Layers } from 'lucide-react';
import heroStudioImg from '@/src/assets/images/hero_ai_agency_studio_1797608534279.jpg';
import { AGENCY_PROOF_METRICS } from '@/lib/agency-logic';

interface HeroSectionProps {
  onPrimaryCta: () => void;
}

export default function HeroSection({ onPrimaryCta }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Proposition & Primary Action */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="mb-4 text-sm font-medium text-[#475569]">
              AI Solutions Partner
              <span aria-hidden="true" className="mx-2 text-[#94a3b8]">
                ·
              </span>
              Agents, Chatbots &amp; Business Automation
            </p>

            <h1
              className="font-display max-w-xl font-bold tracking-tight text-[#0d1117] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)', lineHeight: 1.07 }}
            >
              Your customers answered in seconds. Your daily operations on autopilot.
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#334155] sm:text-lg">
              From WhatsApp and website bots that qualify leads and book calls while you sleep, to
              intelligent AI agents that process invoices, update your CRM, and eliminate manual
              busywork—we build custom systems around how your business actually runs.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#1d4ed8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] cursor-pointer"
              >
                Get Your Custom AI Plan
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#architecture"
                className="inline-flex min-h-[46px] items-center rounded-lg border border-[#d6d6cf] bg-white px-5 py-3 text-sm font-medium text-[#0d1117] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#0d1117] hover:bg-[#efefea] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
              >
                See How It Works
              </a>
            </div>
          </motion.div>

          {/* Right Column: Dominant 16:9 Architectural Studio Visual */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#e2e2dc] bg-[#161b22] lg:aspect-auto lg:h-full lg:min-h-[400px]">
              {!imgFailed ? (
                <Image
                  src={heroStudioImg}
                  alt="Kova Systems engineering studio with architectural glass partitions and system architecture displays"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0d1117] via-[#172030] to-[#1e293b] p-8 text-center text-white">
                  <Layers className="mb-3 h-9 w-9 text-[#60a5fa]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold">Kova Systems Studio</p>
                  <p className="mt-1 text-sm text-slate-300">
                    AI Agents · Sales &amp; Support Chatbots · Automated Workflows
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1117]/65 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-slate-200">
                  Built for Your Exact Stack
                  <span aria-hidden="true" className="mx-2 text-slate-400">
                    ·
                  </span>
                  Fixed Milestones
                  <span aria-hidden="true" className="mx-2 text-slate-400">
                    ·
                  </span>
                  100% Client-Owned
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quantified Agency Proof Strip */}
        <div className="mt-12 border-y border-[#e2e2dc] bg-white/70">
          <dl className="grid grid-cols-1 divide-y divide-[#e2e2dc] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {AGENCY_PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="px-5 py-6 sm:px-6">
                <dt className="text-sm font-medium text-[#475569]">{metric.label}</dt>
                <dd className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-[#0d1117] tabular-nums sm:text-3xl">
                  {metric.value}
                </dd>
                <p className="mt-1 text-xs leading-relaxed text-[#64748b]">{metric.detail}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
