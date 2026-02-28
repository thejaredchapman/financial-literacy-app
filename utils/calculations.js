// Compound interest calculator
export function calculateCompoundInterest({ principal, monthlyContribution, annualRate, years }) {
  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;
  const dataPoints = [];
  let balance = principal;
  let totalContributions = principal;

  for (let month = 0; month <= months; month++) {
    if (month % 12 === 0) {
      dataPoints.push({
        year: month / 12,
        balance: Math.round(balance),
        contributions: Math.round(totalContributions),
        interest: Math.round(balance - totalContributions),
      });
    }
    if (month < months) {
      balance = balance * (1 + monthlyRate) + monthlyContribution;
      totalContributions += monthlyContribution;
    }
  }

  return {
    finalBalance: Math.round(balance),
    totalContributions: Math.round(totalContributions),
    totalInterest: Math.round(balance - totalContributions),
    dataPoints,
  };
}

// Debt payoff - Snowball method (smallest balance first)
export function calculateSnowball(debts, extraPayment = 0) {
  if (!debts.length) return { months: 0, totalInterest: 0, timeline: [], payoffOrder: [] };

  let remaining = debts.map(d => ({ ...d, balance: d.balance }));
  const timeline = [];
  const payoffOrder = [];
  let month = 0;
  let totalInterest = 0;

  // Sort by balance ascending
  remaining.sort((a, b) => a.balance - b.balance);

  while (remaining.length > 0 && month < 600) {
    month++;
    let extra = extraPayment;
    let monthInterest = 0;

    for (const debt of remaining) {
      const interest = debt.balance * (debt.rate / 100 / 12);
      monthInterest += interest;
      debt.balance += interest;
    }

    totalInterest += monthInterest;

    // Pay minimums first
    for (const debt of remaining) {
      const payment = Math.min(debt.balance, debt.minimumPayment);
      debt.balance -= payment;
    }

    // Apply extra to smallest balance
    for (const debt of remaining) {
      if (debt.balance > 0 && extra > 0) {
        const payment = Math.min(debt.balance, extra);
        debt.balance -= payment;
        extra -= payment;
        break;
      }
    }

    // Check for paid off debts
    const paidOff = remaining.filter(d => d.balance <= 0.01);
    for (const d of paidOff) {
      payoffOrder.push({ name: d.name, month });
      extraPayment += d.minimumPayment;
    }
    remaining = remaining.filter(d => d.balance > 0.01);

    if (month % 1 === 0) {
      timeline.push({
        month,
        totalBalance: Math.round(remaining.reduce((s, d) => s + d.balance, 0)),
        debtsRemaining: remaining.length,
      });
    }
  }

  return { months: month, totalInterest: Math.round(totalInterest), timeline, payoffOrder };
}

// Debt payoff - Avalanche method (highest rate first)
export function calculateAvalanche(debts, extraPayment = 0) {
  if (!debts.length) return { months: 0, totalInterest: 0, timeline: [], payoffOrder: [] };

  let remaining = debts.map(d => ({ ...d, balance: d.balance }));
  const timeline = [];
  const payoffOrder = [];
  let month = 0;
  let totalInterest = 0;

  // Sort by rate descending
  remaining.sort((a, b) => b.rate - a.rate);

  while (remaining.length > 0 && month < 600) {
    month++;
    let extra = extraPayment;
    let monthInterest = 0;

    for (const debt of remaining) {
      const interest = debt.balance * (debt.rate / 100 / 12);
      monthInterest += interest;
      debt.balance += interest;
    }

    totalInterest += monthInterest;

    for (const debt of remaining) {
      const payment = Math.min(debt.balance, debt.minimumPayment);
      debt.balance -= payment;
    }

    // Apply extra to highest rate
    for (const debt of remaining) {
      if (debt.balance > 0 && extra > 0) {
        const payment = Math.min(debt.balance, extra);
        debt.balance -= payment;
        extra -= payment;
        break;
      }
    }

    const paidOff = remaining.filter(d => d.balance <= 0.01);
    for (const d of paidOff) {
      payoffOrder.push({ name: d.name, month });
      extraPayment += d.minimumPayment;
    }
    remaining = remaining.filter(d => d.balance > 0.01);

    timeline.push({
      month,
      totalBalance: Math.round(remaining.reduce((s, d) => s + d.balance, 0)),
      debtsRemaining: remaining.length,
    });
  }

  return { months: month, totalInterest: Math.round(totalInterest), timeline, payoffOrder };
}

// Retirement projection
export function calculateRetirement({
  currentAge,
  retirementAge,
  currentSavings,
  monthlyContribution,
  annualReturn = 7,
  annualWithdrawalRate = 4,
}) {
  const years = retirementAge - currentAge;
  const growth = calculateCompoundInterest({
    principal: currentSavings,
    monthlyContribution,
    annualRate: annualReturn,
    years,
  });

  const annualIncome = growth.finalBalance * (annualWithdrawalRate / 100);
  const monthlyIncome = Math.round(annualIncome / 12);

  // How long will it last (assuming 3% inflation, 5% return in retirement)
  let retirementBalance = growth.finalBalance;
  let retirementYears = 0;
  const annualWithdrawal = annualIncome;

  while (retirementBalance > 0 && retirementYears < 50) {
    retirementBalance = retirementBalance * 1.05 - annualWithdrawal * (1 + 0.03 * retirementYears / 30);
    retirementYears++;
  }

  return {
    projectedBalance: growth.finalBalance,
    monthlyIncome,
    annualIncome: Math.round(annualIncome),
    retirementYears,
    dataPoints: growth.dataPoints,
    totalContributions: growth.totalContributions,
    totalGrowth: growth.totalInterest,
  };
}

// Net worth calculation
export function calculateNetWorth(assets, liabilities) {
  const totalAssets = Object.values(assets).reduce((s, v) => s + (Number(v) || 0), 0);
  const totalLiabilities = Object.values(liabilities).reduce((s, v) => s + (Number(v) || 0), 0);
  return {
    totalAssets,
    totalLiabilities,
    netWorth: totalAssets - totalLiabilities,
  };
}

// Savings goal calculation
export function calculateSavingsGoal({ targetAmount, currentAmount, monthlyContribution, annualReturn = 2 }) {
  if (monthlyContribution <= 0) return { months: Infinity, projectedDate: null };

  const monthlyRate = annualReturn / 100 / 12;
  let balance = currentAmount;
  let months = 0;

  while (balance < targetAmount && months < 600) {
    balance = balance * (1 + monthlyRate) + monthlyContribution;
    months++;
  }

  const projectedDate = new Date();
  projectedDate.setMonth(projectedDate.getMonth() + months);

  return {
    months,
    projectedDate,
    totalContributed: Math.round(currentAmount + monthlyContribution * months),
    interestEarned: Math.round(balance - currentAmount - monthlyContribution * months),
  };
}

// Budget calculation (50/30/20)
export function calculateBudget(monthlyIncome, customRatios = null) {
  const ratios = customRatios || { needs: 0.50, wants: 0.30, savings: 0.20 };
  return {
    needs: Math.round(monthlyIncome * ratios.needs),
    wants: Math.round(monthlyIncome * ratios.wants),
    savings: Math.round(monthlyIncome * ratios.savings),
    total: monthlyIncome,
  };
}
