export function validateStep(step, data) {
  const errors = {};

  switch (step) {
    case 0: // Demographics
      if (!data.age || data.age < 16 || data.age > 100) errors.age = 'Enter a valid age (16-100)';
      if (!data.state) errors.state = 'Select your state';
      break;

    case 1: // Financial
      if (!data.income || data.income < 0) errors.income = 'Enter your annual income';
      if (data.creditScore && (data.creditScore < 300 || data.creditScore > 850))
        errors.creditScore = 'Credit score must be 300-850';
      break;

    case 2: // Debt
      if (data.debts) {
        data.debts.forEach((debt, i) => {
          if (debt.balance < 0) errors[`debt-${i}-balance`] = 'Balance must be positive';
          if (debt.rate < 0 || debt.rate > 100) errors[`debt-${i}-rate`] = 'Rate must be 0-100%';
        });
      }
      break;

    case 3: // Career
      // All optional
      break;

    case 4: // Goals
      if (!data.goals || data.goals.length === 0) errors.goals = 'Select at least one goal';
      break;

    case 5: // Review
      break;
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

export const US_STATES = [
  { value: 'AL', label: 'Alabama' }, { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' }, { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' }, { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' }, { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' }, { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' }, { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' }, { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' }, { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' }, { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' }, { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' }, { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' }, { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' }, { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' }, { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' }, { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' }, { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' }, { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' }, { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' }, { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' }, { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' }, { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' }, { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' }, { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' }, { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' }, { value: 'WY', label: 'Wyoming' },
  { value: 'DC', label: 'Washington D.C.' },
];

export const GOAL_OPTIONS = [
  { id: 'emergency-fund', label: 'Build emergency fund', category: 'short' },
  { id: 'pay-off-debt', label: 'Pay off debt', category: 'short' },
  { id: 'improve-credit', label: 'Improve credit score', category: 'short' },
  { id: 'create-budget', label: 'Create and stick to a budget', category: 'short' },
  { id: 'save-vacation', label: 'Save for a vacation', category: 'short' },
  { id: 'buy-car', label: 'Buy a car', category: 'medium' },
  { id: 'save-down-payment', label: 'Save for a down payment', category: 'medium' },
  { id: 'start-investing', label: 'Start investing', category: 'medium' },
  { id: 'career-change', label: 'Fund a career change', category: 'medium' },
  { id: 'start-business', label: 'Start a business', category: 'medium' },
  { id: 'buy-home', label: 'Buy a home', category: 'long' },
  { id: 'retire-comfortably', label: 'Retire comfortably', category: 'long' },
  { id: 'kids-college', label: 'Save for children\'s education', category: 'long' },
  { id: 'financial-independence', label: 'Achieve financial independence', category: 'long' },
  { id: 'build-wealth', label: 'Build generational wealth', category: 'long' },
];
