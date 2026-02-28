import { budgetRules, debtRules, emergencyFundRules, investmentRules, taxRules, healthScoreRules, federalPovertyLevel } from '@/data/plan-rules';
import { governmentPrograms, communityResources } from '@/data/resources';
import { calculateSnowball, calculateAvalanche } from '@/utils/calculations';

export function generatePlan(profile) {
  const monthlyIncome = profile.income / 12;
  const takeHome = profile.takeHomePay || monthlyIncome * 0.75;

  // 1. Financial Health Score
  const healthProfile = {
    savings: profile.savings || 0,
    monthlyExpenses: takeHome * 0.7,
    totalDebtPayments: (profile.debts || []).reduce((s, d) => s + d.minimumPayment, 0),
    income: profile.income,
    monthlySavings: takeHome * 0.1,
    creditScore: profile.creditScore || 0,
    hasInsurance: profile.hasInsurance || false,
    retirementSavings: profile.retirementSavings || 0,
    hasBudget: false,
  };
  const healthScore = healthScoreRules.calculate(healthProfile);
  const healthLabel = healthScoreRules.getLabel(healthScore);

  // 2. Budget breakdown
  let budgetTier;
  if (profile.income <= 30000) budgetTier = budgetRules.lowIncome;
  else if (profile.income <= 60000) budgetTier = budgetRules.moderate;
  else if (profile.income <= 100000) budgetTier = budgetRules.middle;
  else if (profile.income <= 200000) budgetTier = budgetRules.upper;
  else budgetTier = budgetRules.high;

  const budget = {
    needs: Math.round(takeHome * budgetTier.needs),
    wants: Math.round(takeHome * budgetTier.wants),
    savings: Math.round(takeHome * budgetTier.savings),
    ratios: { needs: budgetTier.needs, wants: budgetTier.wants, savings: budgetTier.savings },
    needsDetail: Object.fromEntries(
      Object.entries(budgetRules.needsBreakdown).map(([k, v]) => [k, Math.round(takeHome * budgetTier.needs * v)])
    ),
    wantsDetail: Object.fromEntries(
      Object.entries(budgetRules.wantsBreakdown).map(([k, v]) => [k, Math.round(takeHome * budgetTier.wants * v)])
    ),
    savingsDetail: Object.fromEntries(
      Object.entries(budgetRules.savingsBreakdown).map(([k, v]) => [k, Math.round(takeHome * budgetTier.savings * v)])
    ),
  };

  // 3. Debt analysis
  const debts = profile.debts || [];
  const totalDebt = debts.reduce((s, d) => s + d.balance, 0);
  const totalMinPayments = debts.reduce((s, d) => s + d.minimumPayment, 0);
  const dti = totalMinPayments / monthlyIncome;
  const debtStrategy = debtRules.getStrategy(dti, debts);
  const extraPayment = debts.length > 0 ? Math.max(50, Math.round(budget.savings * 0.3)) : 0;

  let snowballResult = null;
  let avalancheResult = null;
  if (debts.length > 0) {
    snowballResult = calculateSnowball(debts, extraPayment);
    avalancheResult = calculateAvalanche(debts, extraPayment);
  }

  // 4. Emergency fund
  const monthlyExpenses = takeHome * 0.7;
  const efTargetMonths = emergencyFundRules.getTargetMonths({
    dependents: profile.dependents || 0,
    employment: profile.employment || 'full-time',
    age: profile.age,
    singleIncome: profile.maritalStatus === 'single',
  });
  const efTarget = monthlyExpenses * efTargetMonths;
  const efCurrent = profile.savings || 0;
  const efMonthly = emergencyFundRules.getMonthlySavings(efTarget, efCurrent);
  const efProgress = Math.min(100, Math.round((efCurrent / efTarget) * 100));

  // 5. Investment allocation
  const riskTolerance = profile.riskTolerance || 'moderate';
  const allocation = investmentRules.getAllocation(profile.age, riskTolerance);
  const retirementRec = investmentRules.getRetirementContribution(
    profile.age,
    profile.income,
    profile.retirementSavings || 0
  );

  // 6. Tax strategies
  const taxProfile = {
    income: profile.income,
    dependents: profile.dependents || 0,
    hasRetirementAccount: (profile.retirementSavings || 0) > 0,
    employment: profile.employment || 'full-time',
    hasStudentLoans: debts.some(d => d.type === 'student-loan'),
  };
  const taxStrategies = taxRules.getStrategies(taxProfile);

  // 7. Eligible programs
  const householdSize = 1 + (profile.dependents || 0) + (profile.maritalStatus === 'married' ? 1 : 0);
  const fplPercent = federalPovertyLevel.getPercent(profile.income, householdSize);

  const eligiblePrograms = governmentPrograms.filter((prog) => {
    if (!prog.incomeLimit) return false;
    const limitPercent = parseInt(prog.incomeLimit);
    if (isNaN(limitPercent)) return true;
    return fplPercent <= limitPercent;
  });

  // Add universal programs everyone should know about
  const universalPrograms = governmentPrograms.filter(p =>
    ['eitc', 'child-tax-credit', 'fafsa', 'fha-loans'].includes(p.id)
  );
  const allPrograms = [...new Map([...eligiblePrograms, ...universalPrograms].map(p => [p.id, p])).values()];

  // 8. Community resources
  const relevantResources = communityResources.filter((r) => {
    if (r.targetCommunity === 'all') return true;
    if (profile.ethnicity && r.targetCommunity === profile.ethnicity) return true;
    if (profile.veteranStatus && r.targetCommunity === 'veterans') return true;
    return false;
  });

  // 9. Recommended modules
  const recommendedModules = [];
  if (dti > 0.35) recommendedModules.push('debt-management');
  if (efProgress < 50) recommendedModules.push('saving-emergency-funds');
  if (!profile.creditScore || profile.creditScore < 670) recommendedModules.push('banking-credit');
  if ((profile.retirementSavings || 0) === 0) recommendedModules.push('investing');
  if (profile.goals?.includes('buy-home')) recommendedModules.push('homeownership');
  recommendedModules.push('financial-foundations', 'budgeting');

  // 10. Action steps (prioritized)
  const actionSteps = [];

  if (efCurrent < monthlyExpenses) {
    actionSteps.push({
      priority: 1,
      title: 'Start Your Emergency Fund',
      description: `Aim to save $${Math.round(monthlyExpenses)} (1 month of expenses) as quickly as possible. Then build to ${efTargetMonths} months ($${Math.round(efTarget).toLocaleString()}).`,
      category: 'savings',
    });
  }

  if (debts.length > 0 && dti > 0.20) {
    actionSteps.push({
      priority: 2,
      title: `Use the ${debtStrategy === 'avalanche' ? 'Avalanche' : 'Snowball'} Method`,
      description: `Pay an extra $${extraPayment}/month toward your ${debtStrategy === 'avalanche' ? 'highest-rate' : 'smallest'} debt. You could be debt-free in ${(debtStrategy === 'avalanche' ? avalancheResult : snowballResult)?.months || '?'} months.`,
      category: 'debt',
    });
  }

  if (!profile.creditScore || profile.creditScore < 670) {
    actionSteps.push({
      priority: 3,
      title: 'Build Your Credit',
      description: 'Pay all bills on time, keep credit utilization below 30%, and avoid opening unnecessary new accounts.',
      category: 'credit',
    });
  }

  if ((profile.retirementSavings || 0) === 0) {
    actionSteps.push({
      priority: 4,
      title: 'Open a Retirement Account',
      description: `Start with a ${profile.income > 50000 ? 'Traditional or Roth IRA' : 'Roth IRA'} and aim to contribute $${retirementRec.monthly}/month.`,
      category: 'investing',
    });
  } else if (!retirementRec.onTrack) {
    actionSteps.push({
      priority: 4,
      title: 'Increase Retirement Contributions',
      description: `You\'re behind on retirement savings. Try to increase contributions to ${Math.round(retirementRec.percent * 100)}% of income ($${retirementRec.monthly}/month).`,
      category: 'investing',
    });
  }

  actionSteps.push({
    priority: 5,
    title: 'Create a Monthly Budget',
    description: `Based on your income, aim for: $${budget.needs} needs, $${budget.wants} wants, $${budget.savings} savings per month.`,
    category: 'budgeting',
  });

  if (profile.goals?.includes('buy-home') && !debts.some(d => d.type === 'mortgage')) {
    actionSteps.push({
      priority: 6,
      title: 'Start a Home Down Payment Fund',
      description: 'Look into FHA loans (3.5% down) or first-time homebuyer programs in your state.',
      category: 'housing',
    });
  }

  actionSteps.sort((a, b) => a.priority - b.priority);

  return {
    healthScore,
    healthLabel,
    budget,
    debt: {
      totalDebt,
      dti,
      dtiLevel: dti < 0.20 ? 'healthy' : dti < 0.35 ? 'manageable' : dti < 0.43 ? 'stressed' : 'critical',
      strategy: debtStrategy,
      extraPayment,
      snowball: snowballResult,
      avalanche: avalancheResult,
    },
    emergencyFund: {
      target: efTarget,
      current: efCurrent,
      monthlyTarget: efMonthly,
      targetMonths: efTargetMonths,
      progress: efProgress,
    },
    investments: {
      allocation,
      retirement: retirementRec,
      limits: investmentRules.limits2024,
    },
    taxStrategies,
    eligiblePrograms: allPrograms,
    communityResources: relevantResources,
    recommendedModules: [...new Set(recommendedModules)],
    actionSteps,
    profile: {
      age: profile.age,
      income: profile.income,
      state: profile.state,
      householdSize,
      fplPercent,
    },
  };
}
