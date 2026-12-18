import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAutomationRoi,
  filterCaseStudies,
  validateInquiryForm,
  formatCurrencyUsd,
  generateInquiryReferenceId,
} from './agency-logic';

test('calculateAutomationRoi returns realistic savings and clamps bounds', () => {
  const result = calculateAutomationRoi({
    monthlyVolume: 4000,
    minutesPerTask: 12,
    hourlyRateUsd: 40,
    selectedScopes: ['agents', 'chatbots'],
  });

  // 4000 * 12 / 60 = 800 hours; coverage = 0.18 + 0.22 + 0.24 = 0.64 -> 512 hrs
  assert.equal(result.automationCoverageRate, 0.64);
  assert.equal(result.hoursSavedMonthly, 512);
  assert.equal(result.monthlyCostSavingsUsd, 20480);
  assert.equal(result.annualCostSavingsUsd, 245760);
  assert.equal(result.estimatedProjectFeeUsd, 12000);
  assert.equal(result.estimatedDeploymentWeeks, 7);
  assert.equal(result.paybackMonths, 0.6);
  assert.equal(result.recommendedTier, 'Growth Automation');
});

test('calculateAutomationRoi handles empty scopes with fallback and enterprise tier for 3+ scopes', () => {
  const fallback = calculateAutomationRoi({
    monthlyVolume: 1000,
    minutesPerTask: 10,
    hourlyRateUsd: 30,
    selectedScopes: [],
  });
  assert.equal(fallback.recommendedTier, 'Focused Pilot');
  assert.ok(fallback.hoursSavedMonthly > 0);

  const enterprise = calculateAutomationRoi({
    monthlyVolume: 8000,
    minutesPerTask: 15,
    hourlyRateUsd: 50,
    selectedScopes: ['agents', 'chatbots', 'workflows', 'rag'],
  });
  assert.equal(enterprise.recommendedTier, 'Enterprise Architecture');
  assert.equal(enterprise.automationCoverageRate, 0.82);
});

test('filterCaseStudies filters accurately by industry', () => {
  assert.equal(filterCaseStudies('All').length, 4);
  const logistics = filterCaseStudies('Logistics');
  assert.equal(logistics.length, 1);
  assert.equal(logistics[0]?.client, 'Harborline Freight Group');

  const fintech = filterCaseStudies('FinTech');
  assert.equal(fintech.length, 1);
  assert.equal(fintech[0]?.industry, 'FinTech');
});

test('validateInquiryForm rejects invalid inputs and accepts valid briefs', () => {
  const invalid = validateInquiryForm({
    fullName: 'A',
    workEmail: 'not-an-email',
    companyName: '',
    selectedServices: [],
    budgetTier: '$15k – $35k',
    timeline: '4–6 Weeks',
    projectBrief: 'Too short',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.workEmail);
  assert.ok(invalid.errors.companyName);
  assert.ok(invalid.errors.selectedServices);
  assert.ok(invalid.errors.projectBrief);

  const valid = validateInquiryForm({
    fullName: 'Zeeshan Raza',
    workEmail: 'zeeshan@northstar-ops.com',
    companyName: 'Northstar Ops',
    selectedServices: ['agents', 'workflows'],
    budgetTier: '$15k – $35k',
    timeline: '4–6 Weeks',
    projectBrief: 'We want to automate inbound support tickets and sync orders into NetSuite.',
  });

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatCurrencyUsd and generateInquiryReferenceId format deterministically', () => {
  assert.equal(formatCurrencyUsd(245760), '$245,760');
  const ref = generateInquiryReferenceId(new Date('2026-12-18T10:15:30Z'));
  assert.equal(ref, 'KOVA-261218-6930');
});
