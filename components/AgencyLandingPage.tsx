'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import CapabilitiesBento from '@/components/CapabilitiesBento';
import ArchitectureExplorer from '@/components/ArchitectureExplorer';
import RoiCalculator from '@/components/RoiCalculator';
import CaseStudiesSection from '@/components/CaseStudiesSection';
import EngagementProcess from '@/components/EngagementProcess';
import DiscoveryForm from '@/components/DiscoveryForm';
import Footer from '@/components/Footer';
import type { ServiceScopeId } from '@/lib/agency-logic';

export default function AgencyLandingPage() {
  const [activeBlueprint, setActiveBlueprint] = useState<ServiceScopeId>('agents');
  const [selectedScopes, setSelectedScopes] = useState<ServiceScopeId[]>([
    'agents',
    'chatbots',
  ]);
  const [monthlyVolume, setMonthlyVolume] = useState<number>(4000);
  const [minutesPerTask, setMinutesPerTask] = useState<number>(12);
  const [hourlyRateUsd, setHourlyRateUsd] = useState<number>(40);
  const [appliedRoiSavingsUsd, setAppliedRoiSavingsUsd] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleScope = (id: ServiceScopeId) => {
    setSelectedScopes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleInspectBlueprint = (id: ServiceScopeId) => {
    setActiveBlueprint(id);
    scrollToSection('architecture');
  };

  const handleRequestBlueprintQuote = (id: ServiceScopeId) => {
    setSelectedScopes((prev) => (prev.includes(id) ? prev : [...prev, id]));
    scrollToSection('contact');
  };

  const handleApplyRoiToInquiry = (annualSavingsUsd: number) => {
    setAppliedRoiSavingsUsd(annualSavingsUsd);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#0d1117]">
      <Navbar onBookCall={() => scrollToSection('contact')} />
      <main>
        <HeroSection onPrimaryCta={() => scrollToSection('contact')} />
        <CapabilitiesBento
          selectedScopes={selectedScopes}
          onInspectBlueprint={handleInspectBlueprint}
          onToggleScopeForQuote={handleToggleScope}
        />
        <ArchitectureExplorer
          activeBlueprint={activeBlueprint}
          onSelectBlueprint={setActiveBlueprint}
          onRequestBlueprintQuote={handleRequestBlueprintQuote}
        />
        <RoiCalculator
          monthlyVolume={monthlyVolume}
          minutesPerTask={minutesPerTask}
          hourlyRateUsd={hourlyRateUsd}
          selectedScopes={selectedScopes}
          onChangeVolume={setMonthlyVolume}
          onChangeMinutes={setMinutesPerTask}
          onChangeHourlyRate={setHourlyRateUsd}
          onToggleScope={handleToggleScope}
          onApplyToInquiry={handleApplyRoiToInquiry}
        />
        <CaseStudiesSection />
        <EngagementProcess />
        <DiscoveryForm
          selectedServices={selectedScopes}
          onToggleService={handleToggleScope}
          appliedRoiSavingsUsd={appliedRoiSavingsUsd}
        />
      </main>
      <Footer />
    </div>
  );
}
