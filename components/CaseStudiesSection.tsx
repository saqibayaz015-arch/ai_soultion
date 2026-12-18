'use client';

import { useState } from 'react';
import Image from 'next/image';
import logisticsImg from '@/src/assets/images/case_study_logistics_1797608536420.jpg';
import fintechImg from '@/src/assets/images/case_study_fintech_1797608533632.jpg';
import {
  filterCaseStudies,
  type CaseStudy,
  type CaseStudyIndustry,
} from '@/lib/agency-logic';

const INDUSTRIES: CaseStudyIndustry[] = [
  'All',
  'Logistics',
  'FinTech',
  'E-Commerce',
  'SaaS',
];

function CaseStudyVisual({ study }: { study: CaseStudy }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (study.imageKey === 'logistics' && !imgFailed) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#e2e2dc] bg-[#161b22]">
        <Image
          src={logisticsImg}
          alt={`${study.client} automated operations center`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="object-cover"
        />
      </div>
    );
  }

  if (study.imageKey === 'fintech' && !imgFailed) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#e2e2dc] bg-[#161b22]">
        <Image
          src={fintechImg}
          alt={`${study.client} executive advisory workspace`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="object-cover"
        />
      </div>
    );
  }

  // Intentional architectural typographic visual panel for E-Commerce & SaaS case studies
  const isEcommerce = study.imageKey === 'ecommerce';
  return (
    <div
      className={`flex aspect-[4/3] w-full flex-col justify-between rounded-xl border p-6 ${
        isEcommerce
          ? 'border-[#e2e2dc] bg-[#161b22] text-white'
          : 'border-[#d6d6cf] bg-[#efefea] text-[#0d1117]'
      }`}
    >
      <div className="flex items-center justify-between text-xs font-medium">
        <span className={isEcommerce ? 'text-slate-300' : 'text-[#475569]'}>
          {study.industry}
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          {study.deploymentWindow}
        </span>
        <span className="font-mono text-xs opacity-80">{study.client}</span>
      </div>

      <div>
        <p className="font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
          {study.primaryMetric}
        </p>
        <p
          className={`mt-2 text-sm font-medium ${
            isEcommerce ? 'text-slate-300' : 'text-[#334155]'
          }`}
        >
          {study.secondaryMetric}
        </p>
      </div>

      <div
        className={`flex items-center justify-between border-t pt-4 text-xs ${
          isEcommerce
            ? 'border-slate-800 text-slate-400'
            : 'border-[#d6d6cf] text-[#475569]'
        }`}
      >
        <span>{study.servicesUsed.join(' + ')}</span>
        <span className="font-mono">Verified Production</span>
      </div>
    </div>
  );
}

export default function CaseStudiesSection() {
  const [selectedIndustry, setSelectedIndustry] = useState<CaseStudyIndustry>('All');
  const visibleStudies = filterCaseStudies(selectedIndustry);

  return (
    <section id="case-studies" className="border-t border-[#e2e2dc] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#e2e2dc] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#1d4ed8]">Real Client Results</p>
            <h2 className="font-display mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[#0d1117] [text-wrap:balance] sm:text-4xl">
              How real businesses cut manual workload and captured more revenue
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter case studies by industry"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#e2e2dc] bg-[#f7f7f5] p-1"
          >
            {INDUSTRIES.map((industry) => {
              const isSelected = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0d1117] text-white'
                      : 'text-[#475569] hover:text-[#0d1117]'
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleStudies.map((study) => (
            <article
              key={study.id}
              data-testid="case-study-card"
              className="flex flex-col justify-between rounded-2xl border border-[#e2e2dc] bg-[#f7f7f5] p-6 sm:p-7"
            >
              <div>
                <CaseStudyVisual study={study} />

                <p className="mt-5 text-xs font-medium text-[#64748b]">
                  {study.industry}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {study.client}
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  {study.deploymentWindow}
                </p>

                <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0d1117] [text-wrap:balance]">
                  {study.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {study.summary}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-[#e2e2dc] py-4">
                  <div>
                    <dt className="text-xs text-[#64748b]">Primary Impact</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-[#0d1117] tabular-nums">
                      {study.primaryMetric}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748b]">Secondary Impact</dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-[#0d1117] tabular-nums">
                      {study.secondaryMetric}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Adjacent Attributable Testimonial */}
              <blockquote className="mt-5">
                <p className="text-sm italic leading-relaxed text-[#334155]">
                  &ldquo;{study.quote}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-medium text-[#0d1117]">
                  {study.authorName}
                  <span aria-hidden="true" className="mx-2 text-[#94a3b8]">
                    ·
                  </span>
                  <span className="font-normal text-[#475569]">{study.authorRole}</span>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
