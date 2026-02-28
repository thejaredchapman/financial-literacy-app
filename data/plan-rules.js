// Financial plan generation rules engine

export const budgetRules = {
  // Base allocations by income level (annual)
  lowIncome: { threshold: 30000, needs: 0.60, wants: 0.20, savings: 0.20 },
  moderate: { threshold: 60000, needs: 0.50, wants: 0.30, savings: 0.20 },
  middle: { threshold: 100000, needs: 0.50, wants: 0.25, savings: 0.25 },
  upper: { threshold: 200000, needs: 0.45, wants: 0.25, savings: 0.30 },
  high: { threshold: Infinity, needs: 0.40, wants: 0.25, savings: 0.35 },

  // Category breakdowns within "needs"
  needsBreakdown: {
    housing: 0.35,
    transportation: 0.15,
    groceries: 0.15,
    utilities: 0.10,
    insurance: 0.15,
    minimumDebt: 0.10,
  },

  // Category breakdowns within "wants"
  wantsBreakdown: {
    dining: 0.25,
    entertainment: 0.20,
    shopping: 0.20,
    subscriptions: 0.15,
    hobbies: 0.10,
    personalCare: 0.10,
  },

  // Category breakdowns within "savings"
  savingsBreakdown: {
    emergencyFund: 0.30,
    retirement: 0.40,
    debtPayoff: 0.20,
    goals: 0.10,
  },
};

export const debtRules = {
  // Debt-to-income ratio thresholds
  dtiLevels: {
    healthy: 0.20,
    manageable: 0.35,
    stressed: 0.43,
    critical: 0.50,
  },

  // Strategy recommendations by DTI
  getStrategy(dti, debts) {
    if (debts.length === 0) return null;

    const hasHighInterest = debts.some(d => d.rate > 15);
    const smallestBalance = Math.min(...debts.map(d => d.balance));

    // Avalanche is mathematically optimal, but snowball provides quick wins
    if (hasHighInterest && smallestBalance > 5000) {
      return 'avalanche';
    }
    if (smallestBalance < 2000) {
      return 'snowball';
    }
    return dti > 0.35 ? 'avalanche' : 'snowball';
  },

  // Minimum extra payment recommendation
  getExtraPayment(monthlyIncome, dti) {
    const available = monthlyIncome * Math.max(0, 0.20 - (dti - 0.35));
    return Math.max(50, Math.round(available / 10) * 10);
  },
};

export const emergencyFundRules = {
  // Months of expenses to save
  getTargetMonths(profile) {
    let months = 3;
    if (profile.dependents > 0) months += 1;
    if (profile.employment === 'self-employed' || profile.employment === '1099') months += 2;
    if (profile.employment === 'contract') months += 1;
    if (profile.age > 55) months += 1;
    if (profile.singleIncome) months += 1;
    return Math.min(months, 12);
  },

  // Monthly savings target to reach goal
  getMonthlySavings(target, current, urgency = 'moderate') {
    const gap = target - current;
    if (gap <= 0) return 0;
    const months = urgency === 'aggressive' ? 6 : urgency === 'moderate' ? 12 : 18;
    return Math.ceil(gap / months);
  },
};

export const investmentRules = {
  // Asset allocation by age (rule of thumb: bonds = age, stocks = 100 - age)
  getAllocation(age, riskTolerance) {
    let stockPercent = 100 - age;

    // Adjust for risk tolerance
    if (riskTolerance === 'conservative') stockPercent -= 15;
    if (riskTolerance === 'aggressive') stockPercent += 10;

    stockPercent = Math.max(20, Math.min(90, stockPercent));
    const bondPercent = 100 - stockPercent;

    return {
      stocks: {
        total: stockPercent,
        domestic: Math.round(stockPercent * 0.60),
        international: Math.round(stockPercent * 0.30),
        emerging: Math.round(stockPercent * 0.10),
      },
      bonds: {
        total: bondPercent,
        government: Math.round(bondPercent * 0.50),
        corporate: Math.round(bondPercent * 0.30),
        tips: Math.round(bondPercent * 0.20),
      },
    };
  },

  // Recommended retirement contribution
  getRetirementContribution(age, income, currentSavings) {
    // Minimum recommended: 15% of gross income (including employer match)
    let percent = 0.15;

    // Behind on savings? Increase
    const targetByAge = {
      25: income * 0.5,
      30: income * 1,
      35: income * 2,
      40: income * 3,
      45: income * 4,
      50: income * 6,
      55: income * 7,
      60: income * 8,
      65: income * 10,
    };

    const nearestAge = Object.keys(targetByAge)
      .map(Number)
      .reduce((prev, curr) => Math.abs(curr - age) < Math.abs(prev - age) ? curr : prev);

    const target = targetByAge[nearestAge] || income * 10;
    const ratio = currentSavings / target;

    if (ratio < 0.5) percent = 0.20;
    else if (ratio < 0.75) percent = 0.18;
    else if (ratio > 1.5) percent = 0.12;

    return {
      percent,
      monthly: Math.round((income * percent) / 12),
      annualTarget: Math.round(income * percent),
      targetByRetirement: target,
      onTrack: ratio >= 0.75,
    };
  },

  // 401k contribution limits
  limits2024: {
    '401k': { under50: 23000, over50: 30500 },
    ira: { under50: 7000, over50: 8000 },
    rothIncomeLimit: { single: 161000, married: 240000 },
  },
};

export const taxRules = {
  // 2024 federal tax brackets (single)
  bracketsSingle: [
    { min: 0, max: 11600, rate: 0.10 },
    { min: 11600, max: 47150, rate: 0.12 },
    { min: 47150, max: 100525, rate: 0.22 },
    { min: 100525, max: 191950, rate: 0.24 },
    { min: 191950, max: 243725, rate: 0.32 },
    { min: 243725, max: 609350, rate: 0.35 },
    { min: 609350, max: Infinity, rate: 0.37 },
  ],

  // 2024 federal tax brackets (married filing jointly)
  bracketsMarried: [
    { min: 0, max: 23200, rate: 0.10 },
    { min: 23200, max: 94300, rate: 0.12 },
    { min: 94300, max: 201050, rate: 0.22 },
    { min: 201050, max: 383900, rate: 0.24 },
    { min: 383900, max: 487450, rate: 0.32 },
    { min: 487450, max: 731200, rate: 0.35 },
    { min: 731200, max: Infinity, rate: 0.37 },
  ],

  standardDeduction: {
    single: 14600,
    married: 29200,
    headOfHousehold: 21900,
  },

  // Tax optimization strategies by situation
  getStrategies(profile) {
    const strategies = [];

    if (profile.income < 60000 && profile.dependents > 0) {
      strategies.push({
        title: 'Earned Income Tax Credit (EITC)',
        description: 'Based on your income and family size, you may qualify for the EITC, which can provide a significant tax refund.',
        impact: 'high',
      });
    }

    if (profile.dependents > 0) {
      strategies.push({
        title: 'Child Tax Credit',
        description: `You may be eligible for up to $2,000 per qualifying child under 17.`,
        impact: 'high',
      });
    }

    if (profile.hasRetirementAccount) {
      strategies.push({
        title: 'Maximize Pre-Tax Contributions',
        description: 'Contributing to a traditional 401(k) or IRA reduces your taxable income dollar-for-dollar.',
        impact: 'high',
      });
    }

    if (profile.employment === 'self-employed' || profile.employment === '1099') {
      strategies.push({
        title: 'Self-Employment Deductions',
        description: 'Track business expenses, home office, health insurance premiums, and self-employment tax deduction.',
        impact: 'high',
      });
      strategies.push({
        title: 'Quarterly Estimated Taxes',
        description: 'Make quarterly estimated tax payments to avoid underpayment penalties.',
        impact: 'medium',
      });
    }

    if (profile.income > 50000 && profile.income < 80000) {
      strategies.push({
        title: 'Saver\'s Credit',
        description: 'Contributing to a retirement account may qualify you for an additional tax credit of up to $1,000 ($2,000 if married).',
        impact: 'medium',
      });
    }

    if (profile.hasStudentLoans) {
      strategies.push({
        title: 'Student Loan Interest Deduction',
        description: 'You can deduct up to $2,500 in student loan interest paid, even if you don\'t itemize.',
        impact: 'medium',
      });
    }

    strategies.push({
      title: 'Health Savings Account (HSA)',
      description: 'If you have a high-deductible health plan, an HSA offers triple tax benefits: tax-deductible contributions, tax-free growth, and tax-free withdrawals for medical expenses.',
      impact: profile.income > 50000 ? 'high' : 'medium',
    });

    return strategies;
  },
};

export const healthScoreRules = {
  calculate(profile) {
    let score = 50; // Start at neutral

    // Emergency fund (0-20 points)
    const monthsOfExpenses = profile.savings / (profile.monthlyExpenses || profile.income / 12);
    if (monthsOfExpenses >= 6) score += 20;
    else if (monthsOfExpenses >= 3) score += 15;
    else if (monthsOfExpenses >= 1) score += 8;
    else score -= 5;

    // Debt-to-income ratio (0-20 points)
    const dti = profile.totalDebtPayments / (profile.income / 12);
    if (dti === 0) score += 20;
    else if (dti < 0.20) score += 15;
    else if (dti < 0.35) score += 8;
    else if (dti < 0.43) score += 0;
    else score -= 10;

    // Savings rate (0-15 points)
    const savingsRate = profile.monthlySavings / (profile.income / 12);
    if (savingsRate >= 0.20) score += 15;
    else if (savingsRate >= 0.10) score += 10;
    else if (savingsRate >= 0.05) score += 5;
    else score -= 5;

    // Credit score (0-15 points)
    if (profile.creditScore >= 750) score += 15;
    else if (profile.creditScore >= 700) score += 10;
    else if (profile.creditScore >= 650) score += 5;
    else if (profile.creditScore >= 580) score += 0;
    else if (profile.creditScore > 0) score -= 5;

    // Has insurance (0-5 points)
    if (profile.hasInsurance) score += 5;

    // Has retirement savings (0-10 points)
    if (profile.retirementSavings > 0) {
      if (profile.retirementSavings > profile.income * 2) score += 10;
      else if (profile.retirementSavings > profile.income) score += 7;
      else score += 3;
    }

    // Has budget (0-5 points)
    if (profile.hasBudget) score += 5;

    return Math.max(0, Math.min(100, Math.round(score)));
  },

  getLabel(score) {
    if (score >= 80) return { label: 'Excellent', color: '#10b981' };
    if (score >= 60) return { label: 'Good', color: '#3b82f6' };
    if (score >= 40) return { label: 'Fair', color: '#f59e0b' };
    if (score >= 20) return { label: 'Needs Work', color: '#f97316' };
    return { label: 'Critical', color: '#ef4444' };
  },
};

export const federalPovertyLevel = {
  // 2024 FPL by household size (annual income)
  1: 15060,
  2: 20440,
  3: 25820,
  4: 31200,
  5: 36580,
  6: 41960,
  7: 47340,
  8: 52720,

  getPercent(income, householdSize) {
    const base = this[Math.min(householdSize, 8)] || this[8];
    return Math.round((income / base) * 100);
  },
};
