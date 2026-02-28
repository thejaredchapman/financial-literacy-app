export const quizzes = {
  "financial-foundations": [
    {
      id: "ff-1",
      question: "What does the 'time value of money' concept mean?",
      options: [
        "Money loses value over time due to inflation",
        "A dollar today is worth more than a dollar in the future",
        "Time spent managing money is valuable",
        "Older currency is more valuable than new currency"
      ],
      correctIndex: 1,
      explanation:
        "The time value of money means a dollar today is worth more than a dollar in the future because you can invest it and earn returns. This is the foundation of compound interest and why starting to save early is so powerful. Even small amounts grow significantly when given enough time.",
      difficulty: "easy"
    },
    {
      id: "ff-2",
      question: "What is compound interest?",
      options: [
        "Interest calculated only on the original principal",
        "A fixed interest rate that never changes",
        "Interest earned on both the principal and previously accumulated interest",
        "The combined interest from multiple bank accounts"
      ],
      correctIndex: 2,
      explanation:
        "Compound interest is earned on both your original deposit and on the interest that has already been added to your balance. This creates a snowball effect where your money grows exponentially over time. Albert Einstein reportedly called it the eighth wonder of the world.",
      difficulty: "easy"
    },
    {
      id: "ff-3",
      question: "If you invest $1,000 at 7% annual return, approximately how long will it take to double using the Rule of 72?",
      options: [
        "About 7 years",
        "About 10 years",
        "About 14 years",
        "About 20 years"
      ],
      correctIndex: 1,
      explanation:
        "The Rule of 72 is a quick way to estimate how long it takes for an investment to double: divide 72 by the annual rate of return. At 7%, 72 / 7 = approximately 10.3 years. This rule helps you quickly evaluate the growth potential of different investments without complex calculations.",
      difficulty: "medium"
    },
    {
      id: "ff-4",
      question: "What is the difference between a need and a want in personal finance?",
      options: [
        "Needs are expensive, wants are cheap",
        "Needs are essential for survival and basic functioning; wants are things you desire but can live without",
        "Needs are things you buy monthly; wants are one-time purchases",
        "There is no real difference; it depends on your income level"
      ],
      correctIndex: 1,
      explanation:
        "Needs are essentials required for basic living, such as housing, food, utilities, and healthcare. Wants are items or experiences that improve quality of life but are not necessary for survival. Distinguishing between the two is a foundational budgeting skill that helps you prioritize spending.",
      difficulty: "easy"
    },
    {
      id: "ff-5",
      question: "What does 'net worth' represent?",
      options: [
        "Your total annual income before taxes",
        "The total value of everything you own",
        "The difference between your total assets and total liabilities",
        "Your monthly take-home pay after expenses"
      ],
      correctIndex: 2,
      explanation:
        "Net worth is calculated by subtracting your total liabilities (debts) from your total assets (what you own). It provides a snapshot of your overall financial health at a point in time. Tracking net worth over time is one of the best ways to measure financial progress.",
      difficulty: "easy"
    },
    {
      id: "ff-6",
      question: "What is opportunity cost in financial decision-making?",
      options: [
        "The fees charged by financial advisors",
        "The cost of missed payments on a loan",
        "The value of the next best alternative you give up when making a choice",
        "The hidden costs in a financial product"
      ],
      correctIndex: 2,
      explanation:
        "Opportunity cost is the value of what you forgo when you choose one option over another. For example, if you spend $5,000 on a vacation instead of investing it, the opportunity cost includes the potential investment returns you missed. Understanding opportunity cost helps you make more intentional financial decisions.",
      difficulty: "medium"
    },
    {
      id: "ff-7",
      question: "An investment earns 8% per year. With $10,000 invested, what is the approximate value after 30 years with compound interest?",
      options: [
        "$34,000",
        "$50,000",
        "$75,000",
        "$100,000"
      ],
      correctIndex: 3,
      explanation:
        "Using the compound interest formula, $10,000 at 8% annually for 30 years grows to approximately $100,627. This dramatic growth demonstrates the power of long-term compounding. Starting early, even with modest amounts, can lead to substantial wealth accumulation over decades.",
      difficulty: "hard"
    },
    {
      id: "ff-8",
      question: "What is inflation and how does it affect your money?",
      options: [
        "A government tax on savings accounts",
        "A general increase in prices that reduces the purchasing power of money over time",
        "The rate at which the stock market grows",
        "An increase in wages that makes everyone wealthier"
      ],
      correctIndex: 1,
      explanation:
        "Inflation is the gradual rise in the general price level of goods and services, which erodes the purchasing power of each dollar you hold. At 3% annual inflation, something that costs $100 today would cost about $181 in 20 years. This is why simply holding cash long-term means you are effectively losing money.",
      difficulty: "easy"
    }
  ],

  budgeting: [
    {
      id: "bg-1",
      question: "What does the 50/30/20 budgeting rule recommend?",
      options: [
        "50% savings, 30% needs, 20% wants",
        "50% needs, 30% wants, 20% savings and debt repayment",
        "50% needs, 30% savings, 20% wants",
        "50% wants, 30% needs, 20% savings"
      ],
      correctIndex: 1,
      explanation:
        "The 50/30/20 rule suggests allocating 50% of after-tax income to needs (housing, food, utilities), 30% to wants (entertainment, dining out), and 20% to savings and debt repayment. It is a simple starting framework, though individual circumstances may require adjustments.",
      difficulty: "easy"
    },
    {
      id: "bg-2",
      question: "What is zero-based budgeting?",
      options: [
        "A budget where you spend nothing for one month",
        "A method where every dollar of income is assigned a specific purpose so income minus expenses equals zero",
        "Starting your savings account at zero each month",
        "A budget that only tracks expenses, not income"
      ],
      correctIndex: 1,
      explanation:
        "Zero-based budgeting means you allocate every dollar of your income to a specific category, whether it is spending, saving, or investing, so that your income minus all allocated amounts equals zero. This does not mean you spend everything; it means every dollar has a job. It eliminates the ambiguity of unassigned money.",
      difficulty: "medium"
    },
    {
      id: "bg-3",
      question: "Which of the following is typically the largest expense category for most American households?",
      options: [
        "Food and groceries",
        "Transportation",
        "Housing (rent or mortgage)",
        "Entertainment"
      ],
      correctIndex: 2,
      explanation:
        "Housing is typically the largest expense for American households, averaging about 30-35% of income. Financial advisors generally recommend keeping housing costs below 28-30% of gross income. When housing costs exceed this threshold, it squeezes all other budget categories.",
      difficulty: "easy"
    },
    {
      id: "bg-4",
      question: "What is 'lifestyle creep' or 'lifestyle inflation'?",
      options: [
        "When the cost of living increases due to inflation",
        "When your spending gradually increases as your income rises, preventing you from building wealth",
        "When you adopt a minimalist lifestyle to save money",
        "When unexpected expenses exceed your monthly budget"
      ],
      correctIndex: 1,
      explanation:
        "Lifestyle creep occurs when higher earnings lead to higher spending on non-essentials, so your savings rate stays flat or even declines despite earning more. For example, upgrading your car or apartment every time you get a raise. Combating this requires intentionally directing raises toward savings and investments.",
      difficulty: "medium"
    },
    {
      id: "bg-5",
      question: "What is the 'pay yourself first' strategy?",
      options: [
        "Paying off your debts before anything else each month",
        "Automatically directing a portion of income to savings or investments before paying bills",
        "Rewarding yourself with a purchase after paying all bills",
        "Prioritizing your own business income over employment income"
      ],
      correctIndex: 1,
      explanation:
        "Pay yourself first means automatically transferring money to savings or investment accounts as soon as you receive income, before paying discretionary expenses. This reverses the typical approach of saving whatever is left over, which often results in saving nothing. Automating this process makes it even more effective.",
      difficulty: "easy"
    },
    {
      id: "bg-6",
      question: "A household earns $6,000/month after tax. Using the 50/30/20 rule, what is the maximum they should spend on wants?",
      options: [
        "$1,200",
        "$1,500",
        "$1,800",
        "$3,000"
      ],
      correctIndex: 2,
      explanation:
        "Under the 50/30/20 rule, 30% of after-tax income goes to wants. 30% of $6,000 is $1,800. This category includes dining out, entertainment, subscriptions, hobbies, and other discretionary spending. Tracking these expenses is important because small, frequent purchases can quickly exceed this limit.",
      difficulty: "medium"
    },
    {
      id: "bg-7",
      question: "Which budgeting method involves using physical envelopes or digital equivalents to separate spending money into categories?",
      options: [
        "Zero-based budgeting",
        "The 50/30/20 method",
        "The envelope system",
        "The snowball method"
      ],
      correctIndex: 2,
      explanation:
        "The envelope system involves dividing cash (or using digital equivalents) into envelopes labeled by spending category. When an envelope is empty, you stop spending in that category for the month. This method is particularly effective for people who overspend because it creates a tangible, visual spending limit.",
      difficulty: "easy"
    },
    {
      id: "bg-8",
      question: "What is the most common reason that budgets fail?",
      options: [
        "People do not earn enough money to budget",
        "Budgets are too complicated for most people to understand",
        "People create unrealistic budgets that do not account for actual spending habits or irregular expenses",
        "Budgeting apps are unreliable and lose data"
      ],
      correctIndex: 2,
      explanation:
        "Budgets most commonly fail because people set unrealistic expectations, forget irregular expenses (car repairs, annual subscriptions, gifts), or do not track actual spending to compare against the plan. A successful budget should be based on real spending data and include buffer categories for unexpected costs.",
      difficulty: "medium"
    }
  ],

  "banking-credit": [
    {
      id: "bc-1",
      question: "What is the most important factor in calculating your FICO credit score?",
      options: [
        "Length of credit history (15%)",
        "Payment history (35%)",
        "Credit utilization (30%)",
        "Types of credit used (10%)"
      ],
      correctIndex: 1,
      explanation:
        "Payment history accounts for 35% of your FICO score, making it the single most important factor. Even one missed payment can significantly lower your score and stay on your report for up to 7 years. Setting up autopay for at least the minimum payment is one of the best ways to protect your score.",
      difficulty: "easy"
    },
    {
      id: "bc-2",
      question: "What is a good credit utilization ratio to maintain?",
      options: [
        "Below 80% of your total available credit",
        "Exactly 50% of your total available credit",
        "Below 30% of your total available credit",
        "0% -- never use your credit cards"
      ],
      correctIndex: 2,
      explanation:
        "Experts recommend keeping credit utilization below 30% of your total available credit, and below 10% is even better for optimizing your score. For example, if your total credit limit is $10,000, try to keep your balance below $3,000. Using 0% can sometimes result in a slightly lower score than a small amount of utilization.",
      difficulty: "easy"
    },
    {
      id: "bc-3",
      question: "What is the difference between a checking account and a savings account?",
      options: [
        "Checking accounts earn higher interest than savings accounts",
        "Savings accounts allow unlimited withdrawals; checking accounts do not",
        "Checking accounts are designed for frequent transactions; savings accounts are for accumulating money and typically earn interest",
        "There is no meaningful difference between them"
      ],
      correctIndex: 2,
      explanation:
        "Checking accounts are designed for everyday transactions like paying bills and making purchases, usually with debit card access and check-writing ability. Savings accounts are meant for storing money and typically earn interest, though they may have withdrawal limits. Most people benefit from having both types.",
      difficulty: "easy"
    },
    {
      id: "bc-4",
      question: "What does APR stand for and what does it represent on a credit card?",
      options: [
        "Annual Payment Requirement -- the minimum you must pay each year",
        "Annual Percentage Rate -- the yearly cost of borrowing expressed as a percentage",
        "Automatic Payment Reduction -- a discount for autopay users",
        "Accumulated Points Reward -- the rewards earning rate"
      ],
      correctIndex: 1,
      explanation:
        "APR stands for Annual Percentage Rate and represents the yearly interest cost of carrying a balance on your credit card. A card with 24% APR charges roughly 2% per month on any unpaid balance. This is why paying your full statement balance each month is critical to avoid expensive interest charges.",
      difficulty: "easy"
    },
    {
      id: "bc-5",
      question: "How long does negative information typically remain on your credit report?",
      options: [
        "1-2 years",
        "3-5 years",
        "7-10 years",
        "Permanently"
      ],
      correctIndex: 2,
      explanation:
        "Most negative information, such as late payments, collections, and foreclosures, stays on your credit report for 7 years. Bankruptcies can remain for up to 10 years. However, the impact on your score diminishes over time, especially as you build positive payment history going forward.",
      difficulty: "medium"
    },
    {
      id: "bc-6",
      question: "What is FDIC insurance and what does it protect?",
      options: [
        "Insurance that protects your investments in the stock market from losses",
        "Government insurance that protects bank deposits up to $250,000 per depositor per bank",
        "Insurance required by law for all financial transactions over $1,000",
        "A type of life insurance offered through banks"
      ],
      correctIndex: 1,
      explanation:
        "FDIC (Federal Deposit Insurance Corporation) insurance protects depositors if a bank fails, covering up to $250,000 per depositor, per insured bank, for each account ownership category. This means your checking and savings accounts are safe even if the bank goes out of business. Credit unions have similar protection through the NCUA.",
      difficulty: "medium"
    },
    {
      id: "bc-7",
      question: "You have a credit card with a $5,000 balance at 22% APR, and you only make the minimum payment of $100/month. Approximately how long will it take to pay off and how much total will you pay?",
      options: [
        "About 2 years, paying roughly $6,000 total",
        "About 4 years, paying roughly $7,500 total",
        "About 7 years, paying roughly $9,000 total",
        "About 10 years, paying roughly $12,000 total"
      ],
      correctIndex: 2,
      explanation:
        "At 22% APR with $100 minimum payments on a $5,000 balance, it takes approximately 7 years to pay off, and you would pay roughly $9,000 total, nearly double the original balance. This example illustrates why minimum payments are so costly and why paying more than the minimum saves significant money in interest.",
      difficulty: "hard"
    },
    {
      id: "bg-8",
      question: "Which of the following actions would NOT help improve your credit score?",
      options: [
        "Paying all bills on time every month",
        "Keeping credit card balances well below the credit limit",
        "Closing all your old credit card accounts to simplify your finances",
        "Checking your credit report regularly for errors"
      ],
      correctIndex: 2,
      explanation:
        "Closing old credit accounts can actually hurt your score by reducing your total available credit (which raises your utilization ratio) and shortening your average credit age. It is generally better to keep old accounts open, even if you rarely use them, as long as they have no annual fee.",
      difficulty: "medium"
    }
  ],

  "debt-management": [
    {
      id: "dm-1",
      question: "What is the difference between the debt avalanche and debt snowball methods?",
      options: [
        "Avalanche pays smallest balances first; snowball pays highest interest first",
        "Avalanche pays highest interest rates first; snowball pays smallest balances first",
        "Avalanche is for student loans only; snowball is for credit cards only",
        "There is no difference; they are two names for the same strategy"
      ],
      correctIndex: 1,
      explanation:
        "The debt avalanche method prioritizes paying off debts with the highest interest rate first, saving you the most money over time. The debt snowball method targets the smallest balance first for quick psychological wins. Both work, but avalanche is mathematically optimal while snowball can be more motivating.",
      difficulty: "medium"
    },
    {
      id: "dm-2",
      question: "What is the difference between 'good debt' and 'bad debt'?",
      options: [
        "Good debt has low monthly payments; bad debt has high payments",
        "Good debt finances appreciating assets or increases earning potential; bad debt finances depreciating assets or consumption",
        "Good debt is from banks; bad debt is from credit cards",
        "All debt is bad debt; there is no such thing as good debt"
      ],
      correctIndex: 1,
      explanation:
        "Good debt typically finances assets that appreciate in value or increase your earning capacity, such as a mortgage or student loans for a high-return degree. Bad debt finances consumption or depreciating assets, like credit card debt from lifestyle spending. However, even 'good debt' becomes bad if you take on more than you can manage.",
      difficulty: "medium"
    },
    {
      id: "dm-3",
      question: "What is debt consolidation?",
      options: [
        "Declaring bankruptcy to eliminate all debts",
        "Combining multiple debts into a single loan, ideally with a lower interest rate",
        "Paying extra on all debts simultaneously",
        "Negotiating with creditors to reduce what you owe"
      ],
      correctIndex: 1,
      explanation:
        "Debt consolidation involves combining multiple debts into one new loan, typically at a lower interest rate, to simplify payments and reduce total interest paid. Common methods include personal loans, balance transfer credit cards, and home equity loans. It works best when you also address the spending habits that created the debt.",
      difficulty: "easy"
    },
    {
      id: "dm-4",
      question: "What is a debt-to-income (DTI) ratio, and what is generally considered a healthy level?",
      options: [
        "Total debt divided by total assets; below 50% is healthy",
        "Monthly debt payments divided by gross monthly income; below 36% is generally healthy",
        "Annual interest paid divided by annual income; below 10% is healthy",
        "Total debt divided by annual income; below 100% is healthy"
      ],
      correctIndex: 1,
      explanation:
        "Your debt-to-income ratio is your total monthly debt payments divided by your gross monthly income. Lenders typically prefer a DTI below 36%, with no more than 28% going to housing. A high DTI signals that too much of your income is committed to debt, leaving less room for savings and unexpected expenses.",
      difficulty: "medium"
    },
    {
      id: "dm-5",
      question: "What happens to your credit score when you miss a payment by 30 days or more?",
      options: [
        "Nothing, as long as you pay within 60 days",
        "Your score may drop 50-100+ points and the late payment stays on your report for 7 years",
        "Your score drops by exactly 10 points",
        "Only your credit limit is affected, not your score"
      ],
      correctIndex: 1,
      explanation:
        "A payment that is 30+ days late can cause a significant credit score drop, often 50 to 100+ points depending on your starting score. The late payment is reported to credit bureaus and remains on your report for 7 years, though its impact lessens over time. This is why payment history is the most important factor in your credit score.",
      difficulty: "medium"
    },
    {
      id: "dm-6",
      question: "Which type of debt typically has the highest interest rate?",
      options: [
        "Federal student loans",
        "Home mortgage",
        "Payday loans",
        "Auto loans"
      ],
      correctIndex: 2,
      explanation:
        "Payday loans typically carry the highest interest rates of any common debt type, often with APRs of 300-400% or more when annualized. A typical two-week payday loan charging $15 per $100 borrowed translates to roughly 390% APR. These loans can trap borrowers in cycles of debt and should be avoided.",
      difficulty: "easy"
    },
    {
      id: "dm-7",
      question: "What is the primary risk of using a home equity loan to consolidate credit card debt?",
      options: [
        "Home equity loans always have higher interest rates than credit cards",
        "You are converting unsecured debt to secured debt, putting your home at risk of foreclosure",
        "Home equity loans cannot be used for debt consolidation",
        "The loan must be repaid within one year"
      ],
      correctIndex: 1,
      explanation:
        "When you use a home equity loan to pay off credit cards, you convert unsecured debt (where the worst consequence is credit damage) into secured debt backed by your home. If you cannot make payments, you could face foreclosure. Additionally, if you do not change your spending habits, you may run up new credit card balances on top of the home equity loan.",
      difficulty: "hard"
    },
    {
      id: "dm-8",
      question: "What is the difference between Chapter 7 and Chapter 13 bankruptcy?",
      options: [
        "Chapter 7 is for businesses only; Chapter 13 is for individuals",
        "Chapter 7 liquidates assets to discharge debts; Chapter 13 creates a 3-5 year repayment plan",
        "Chapter 7 is temporary; Chapter 13 is permanent",
        "Chapter 7 only covers medical debt; Chapter 13 covers all debt"
      ],
      correctIndex: 1,
      explanation:
        "Chapter 7 bankruptcy liquidates non-exempt assets to pay creditors and discharges most remaining debts, but stays on your credit report for 10 years. Chapter 13 allows you to keep your assets while following a court-approved repayment plan over 3-5 years, remaining on your report for 7 years. Both should be considered only as a last resort after exploring all other options.",
      difficulty: "hard"
    }
  ],

  "saving-emergency-funds": [
    {
      id: "se-1",
      question: "How much should you have in an emergency fund, according to most financial advisors?",
      options: [
        "One month of expenses",
        "Three to six months of essential living expenses",
        "One full year of income",
        "At least $1,000 regardless of income"
      ],
      correctIndex: 1,
      explanation:
        "Most financial advisors recommend keeping 3-6 months of essential living expenses in an emergency fund. This provides a buffer against job loss, medical emergencies, or major repairs. Those with variable income, single-income households, or less job security should aim for the higher end of this range.",
      difficulty: "easy"
    },
    {
      id: "se-2",
      question: "Where is the best place to keep your emergency fund?",
      options: [
        "In the stock market for maximum growth",
        "In a high-yield savings account or money market account",
        "In a certificate of deposit (CD) with a 5-year term",
        "As cash hidden at home"
      ],
      correctIndex: 1,
      explanation:
        "A high-yield savings account or money market account is ideal for an emergency fund because it is FDIC-insured, earns some interest, and is easily accessible when you need it. Stocks are too volatile, long-term CDs lock up your money with penalties for early withdrawal, and cash at home earns no interest and risks loss or theft.",
      difficulty: "easy"
    },
    {
      id: "se-3",
      question: "What is the difference between a traditional savings account at a big bank and a high-yield savings account?",
      options: [
        "High-yield accounts are riskier because they are not FDIC insured",
        "High-yield accounts typically offer 10-20x higher interest rates, often through online banks with lower overhead",
        "Traditional accounts always offer better customer service and higher returns",
        "There is no meaningful difference between them"
      ],
      correctIndex: 1,
      explanation:
        "High-yield savings accounts, often offered by online banks, typically pay interest rates many times higher than traditional big-bank savings accounts. Both are FDIC insured up to $250,000, so the safety is identical. The difference exists because online banks have lower overhead costs (no branches) and can pass those savings to customers as higher rates.",
      difficulty: "medium"
    },
    {
      id: "se-4",
      question: "What qualifies as a true financial emergency?",
      options: [
        "A great sale on something you have been wanting to buy",
        "An unexpected job loss, medical emergency, or critical car or home repair",
        "A friend's wedding that you were not expecting",
        "A new phone release when your current phone still works"
      ],
      correctIndex: 1,
      explanation:
        "True financial emergencies are unexpected, necessary, and urgent, such as job loss, medical emergencies, or critical repairs that affect safety or your ability to earn income. Planned irregular expenses like holidays and vacations should be budgeted for separately using sinking funds, not drawn from your emergency fund.",
      difficulty: "easy"
    },
    {
      id: "se-5",
      question: "What is a sinking fund, and how does it differ from an emergency fund?",
      options: [
        "A sinking fund is another name for an emergency fund",
        "A sinking fund is money set aside for planned future expenses; an emergency fund is for unexpected events",
        "A sinking fund is a type of investment account",
        "A sinking fund is money that loses value over time"
      ],
      correctIndex: 1,
      explanation:
        "A sinking fund is money saved gradually for a specific planned expense, such as holiday gifts, a vacation, insurance premiums, or a car replacement. Unlike an emergency fund, which covers unexpected events, sinking funds prevent predictable expenses from becoming 'emergencies' that drain your emergency savings.",
      difficulty: "medium"
    },
    {
      id: "se-6",
      question: "If you have $500/month to allocate and currently have $500 in savings with $3,000 in credit card debt at 22% APR, what should you prioritize?",
      options: [
        "Put all $500 toward the credit card until it is paid off",
        "Put all $500 in savings until you have a full 6-month emergency fund",
        "Build a starter emergency fund of $1,000-$2,000 first, then aggressively pay down the high-interest debt",
        "Split evenly between savings and debt repayment indefinitely"
      ],
      correctIndex: 2,
      explanation:
        "The widely recommended approach is to first build a small starter emergency fund ($1,000-$2,000) to avoid going further into debt for minor emergencies, then focus aggressively on paying off high-interest debt. At 22% APR, the debt is growing quickly and likely costing more than any savings account would earn.",
      difficulty: "hard"
    },
    {
      id: "se-7",
      question: "What is the benefit of automating your savings?",
      options: [
        "Automated transfers earn higher interest rates",
        "It removes the temptation to skip saving by making it happen before you can spend the money",
        "Banks require automated deposits to open savings accounts",
        "Automated savings are tax-deductible"
      ],
      correctIndex: 1,
      explanation:
        "Automating savings through direct deposit splits or scheduled transfers removes the need for willpower and decision-making each pay period. Research in behavioral economics shows that people who automate their savings consistently save more than those who rely on manual transfers. It turns saving into a default behavior rather than an active choice.",
      difficulty: "easy"
    }
  ],

  investing: [
    {
      id: "iv-1",
      question: "What is an index fund?",
      options: [
        "A fund managed by a professional stock picker who tries to beat the market",
        "A fund that tracks a specific market index, like the S&P 500, by holding the same stocks in the same proportions",
        "A special savings account with a guaranteed return",
        "A fund that only invests in technology companies"
      ],
      correctIndex: 1,
      explanation:
        "An index fund passively tracks a market index like the S&P 500 by holding the same stocks in roughly the same proportions. Because they require minimal management, index funds have much lower fees than actively managed funds. Research consistently shows that most actively managed funds fail to outperform index funds over the long term.",
      difficulty: "easy"
    },
    {
      id: "iv-2",
      question: "What is diversification and why is it important?",
      options: [
        "Investing all your money in the single best-performing stock",
        "Spreading investments across different asset classes, sectors, and geographies to reduce risk",
        "Changing your investments every month to chase the highest returns",
        "Only investing in assets that are guaranteed not to lose value"
      ],
      correctIndex: 1,
      explanation:
        "Diversification means spreading your investments across different asset classes (stocks, bonds, real estate), sectors, and geographic regions. This reduces risk because when one investment performs poorly, others may perform well, smoothing out your overall returns. It is often called the only 'free lunch' in investing.",
      difficulty: "easy"
    },
    {
      id: "iv-3",
      question: "What is the difference between a Roth IRA and a Traditional IRA?",
      options: [
        "A Roth IRA has no contribution limits; a Traditional IRA does",
        "Roth IRA contributions are made with after-tax dollars and grow tax-free; Traditional IRA contributions may be tax-deductible but withdrawals are taxed",
        "A Traditional IRA is only for self-employed individuals",
        "A Roth IRA can only hold bonds; a Traditional IRA can hold any investment"
      ],
      correctIndex: 1,
      explanation:
        "With a Roth IRA, you contribute money you have already paid taxes on, but all growth and qualified withdrawals in retirement are tax-free. With a Traditional IRA, contributions may be tax-deductible now, but you pay income tax on withdrawals in retirement. A Roth is generally better if you expect to be in a higher tax bracket in the future.",
      difficulty: "medium"
    },
    {
      id: "iv-4",
      question: "What does it mean when an employer offers a '401(k) match'?",
      options: [
        "Your employer requires you to contribute to a 401(k)",
        "Your employer contributes additional money to your 401(k) based on your own contributions, up to a certain percentage",
        "Your employer matches whatever investment choices you make",
        "Your employer guarantees a specific return on your 401(k)"
      ],
      correctIndex: 1,
      explanation:
        "A 401(k) match means your employer contributes additional money to your retirement account proportional to your own contributions, typically up to a certain percentage of your salary. For example, a 100% match up to 6% means if you contribute 6% of your salary, your employer adds another 6%. Not contributing enough to get the full match is leaving free money on the table.",
      difficulty: "easy"
    },
    {
      id: "iv-5",
      question: "What is an expense ratio, and why does it matter?",
      options: [
        "The ratio of your expenses to your income in a budget",
        "The annual fee charged by a fund as a percentage of your investment, which directly reduces your returns",
        "The percentage of a stock's price that goes to the broker",
        "The ratio of risky to safe investments in your portfolio"
      ],
      correctIndex: 1,
      explanation:
        "An expense ratio is the annual fee a fund charges to cover management and operating costs, expressed as a percentage of assets. A fund with a 1% expense ratio versus 0.03% may seem like a small difference, but over 30 years on a $100,000 investment, it could cost you over $100,000 in lost growth. Low-cost index funds typically have expense ratios under 0.10%.",
      difficulty: "medium"
    },
    {
      id: "iv-6",
      question: "What is dollar-cost averaging?",
      options: [
        "Converting foreign currency to dollars before investing",
        "Investing a fixed dollar amount at regular intervals regardless of the current price",
        "Only buying stocks when they are at their lowest price",
        "Splitting your money equally across exactly 10 different stocks"
      ],
      correctIndex: 1,
      explanation:
        "Dollar-cost averaging means investing a consistent amount on a regular schedule, such as $500 every month, regardless of market conditions. When prices are low, your fixed amount buys more shares; when prices are high, it buys fewer. This strategy reduces the risk of investing a large sum at a market peak and removes emotional decision-making.",
      difficulty: "medium"
    },
    {
      id: "iv-7",
      question: "An investor earns an average 10% annual return but pays a 1.5% expense ratio. Over 30 years on a $50,000 investment, approximately how much does the expense ratio cost them in lost growth?",
      options: [
        "About $22,500",
        "About $75,000",
        "About $175,000",
        "About $300,000"
      ],
      correctIndex: 2,
      explanation:
        "$50,000 at 10% for 30 years grows to about $872,000, but at 8.5% (after the 1.5% fee) it grows to about $691,000, a difference of roughly $181,000. That seemingly small percentage fee compounds dramatically over time and consumes a massive portion of your potential returns. This is why low-cost index funds are so frequently recommended.",
      difficulty: "hard"
    },
    {
      id: "iv-8",
      question: "What is asset allocation?",
      options: [
        "The process of selecting individual stocks to buy",
        "How your investments are divided among different asset categories like stocks, bonds, and cash",
        "The total dollar amount you have invested",
        "The process of selling losing investments to buy winning ones"
      ],
      correctIndex: 1,
      explanation:
        "Asset allocation is how you divide your investment portfolio among major categories such as stocks, bonds, real estate, and cash. It is widely considered the most important investment decision you make, as studies show it accounts for the vast majority of portfolio return variation. Your ideal allocation depends on your time horizon, risk tolerance, and financial goals.",
      difficulty: "medium"
    }
  ],

  "insurance-protection": [
    {
      id: "ip-1",
      question: "What is a deductible in an insurance policy?",
      options: [
        "The monthly premium you pay for coverage",
        "The maximum amount the insurance company will pay",
        "The amount you must pay out of pocket before insurance begins to cover costs",
        "A tax deduction you receive for having insurance"
      ],
      correctIndex: 2,
      explanation:
        "A deductible is the amount you pay out of pocket for covered expenses before your insurance starts paying. For example, with a $1,000 deductible on a $5,000 medical bill, you pay the first $1,000 and insurance covers the rest (subject to copays and coinsurance). Higher deductibles typically mean lower monthly premiums, and vice versa.",
      difficulty: "easy"
    },
    {
      id: "ip-2",
      question: "What is the difference between term life insurance and whole life insurance?",
      options: [
        "Term life covers you for a set period at lower cost; whole life covers you permanently and builds cash value at higher cost",
        "Term life is more expensive because it covers more risks",
        "Whole life only covers accidental death; term life covers all causes of death",
        "There is no practical difference; they are just marketed differently"
      ],
      correctIndex: 0,
      explanation:
        "Term life insurance covers you for a specific period (e.g., 20 or 30 years) and is significantly cheaper. Whole life insurance covers you for your entire life and includes a cash value savings component, but premiums are typically 5-15x higher. Most financial advisors recommend term life combined with investing the premium difference for better long-term results.",
      difficulty: "medium"
    },
    {
      id: "ip-3",
      question: "What does liability coverage in auto insurance protect against?",
      options: [
        "Damage to your own vehicle",
        "Theft of your vehicle",
        "Costs you owe to others for injuries or property damage you cause in an accident",
        "The cost of a rental car while yours is being repaired"
      ],
      correctIndex: 2,
      explanation:
        "Liability coverage pays for injuries and property damage you cause to others in an accident. It is legally required in most states and has two components: bodily injury liability and property damage liability. Without adequate liability coverage, you could be personally responsible for potentially hundreds of thousands of dollars in damages.",
      difficulty: "easy"
    },
    {
      id: "ip-4",
      question: "Why is health insurance so important, even for young and healthy people?",
      options: [
        "It is only important for people over 50",
        "A single unexpected medical event can result in tens or hundreds of thousands of dollars in debt",
        "Health insurance guarantees you will never get sick",
        "It is only needed if you have a chronic condition"
      ],
      correctIndex: 1,
      explanation:
        "Even young, healthy people face risks of accidents, unexpected illnesses, or injuries that can generate enormous medical bills. A single ER visit can cost thousands, and a serious accident or illness can cost hundreds of thousands. Health insurance caps your financial exposure and provides access to preventive care that catches problems early.",
      difficulty: "easy"
    },
    {
      id: "ip-5",
      question: "What is an umbrella insurance policy?",
      options: [
        "Insurance that covers water damage to your home",
        "Extra liability coverage that kicks in when your other policies' limits are exceeded",
        "A policy that bundles home and auto insurance together",
        "Insurance specifically for natural disasters"
      ],
      correctIndex: 1,
      explanation:
        "An umbrella policy provides additional liability coverage beyond the limits of your home, auto, or other underlying policies. For example, if you cause a serious car accident with damages exceeding your auto liability limit, your umbrella policy covers the excess. They are relatively inexpensive (often $200-$400/year for $1 million in coverage) and become important as your net worth grows.",
      difficulty: "hard"
    },
    {
      id: "ip-6",
      question: "What does the term 'premium' mean in insurance?",
      options: [
        "The quality level of your coverage",
        "The amount you pay regularly (monthly, quarterly, or annually) to maintain your insurance coverage",
        "The bonus you receive if you never file a claim",
        "The maximum amount insurance will pay for a claim"
      ],
      correctIndex: 1,
      explanation:
        "A premium is the regular payment you make to keep your insurance policy active. It can be paid monthly, quarterly, or annually. Premiums are determined by many factors including your age, health, location, coverage level, and claims history. Generally, higher coverage and lower deductibles result in higher premiums.",
      difficulty: "easy"
    },
    {
      id: "ip-7",
      question: "Why might someone need disability insurance?",
      options: [
        "It is only needed for people in physically dangerous jobs",
        "Your ability to earn income is your greatest financial asset, and disability insurance replaces a portion of income if you cannot work due to illness or injury",
        "It is a legal requirement for all employees",
        "It only covers disabilities that result from workplace accidents"
      ],
      correctIndex: 1,
      explanation:
        "Your earning power is likely your most valuable financial asset. Statistics show that about 1 in 4 workers will experience a disability lasting more than 90 days before retirement. Disability insurance replaces a portion of your income (typically 60-70%) if you become unable to work. Long-term disability coverage is especially important for primary earners.",
      difficulty: "medium"
    }
  ],

  taxes: [
    {
      id: "tx-1",
      question: "What is the difference between a tax deduction and a tax credit?",
      options: [
        "They are the same thing, just different names",
        "A deduction reduces your taxable income; a credit directly reduces the amount of tax you owe",
        "A credit reduces your taxable income; a deduction directly reduces the amount of tax you owe",
        "Deductions are for businesses; credits are for individuals"
      ],
      correctIndex: 1,
      explanation:
        "A tax deduction lowers your taxable income, so its value depends on your tax bracket. A $1,000 deduction in the 22% bracket saves you $220. A tax credit reduces your actual tax bill dollar-for-dollar, so a $1,000 credit saves you $1,000 regardless of bracket. Credits are generally more valuable than deductions of the same amount.",
      difficulty: "medium"
    },
    {
      id: "tx-2",
      question: "How does the U.S. marginal tax bracket system work?",
      options: [
        "If you earn enough to enter a higher bracket, all your income is taxed at that higher rate",
        "Only the income within each bracket is taxed at that bracket's rate, so moving to a higher bracket only affects the additional income",
        "Everyone pays the same flat tax rate regardless of income",
        "Your tax rate is determined solely by your filing status, not your income"
      ],
      correctIndex: 1,
      explanation:
        "The U.S. uses a progressive marginal tax system where different portions of your income are taxed at different rates. If you earn $50,000, you do not pay the 22% rate on all of it; the first portion is taxed at 10%, the next at 12%, and so on. This means earning more money always results in more take-home pay. You never lose money by moving into a higher bracket.",
      difficulty: "medium"
    },
    {
      id: "tx-3",
      question: "What is the standard deduction for a single filer in 2025 (approximately)?",
      options: [
        "About $6,000",
        "About $10,000",
        "About $15,000",
        "About $25,000"
      ],
      correctIndex: 2,
      explanation:
        "The standard deduction for single filers in 2025 is approximately $15,000 (it adjusts annually for inflation). This means the first $15,000 of your income is not subject to federal income tax. You should itemize deductions only if your total itemized deductions exceed the standard deduction amount.",
      difficulty: "medium"
    },
    {
      id: "tx-4",
      question: "What is a W-4 form used for?",
      options: [
        "To file your annual tax return",
        "To report freelance or self-employment income",
        "To tell your employer how much federal income tax to withhold from your paycheck",
        "To claim a tax refund from the IRS"
      ],
      correctIndex: 2,
      explanation:
        "The W-4 form tells your employer how much federal tax to withhold from each paycheck based on your filing status, dependents, and other adjustments. Filling it out accurately helps you avoid owing a large tax bill or receiving a large refund. A large refund means you essentially gave the government an interest-free loan throughout the year.",
      difficulty: "easy"
    },
    {
      id: "tx-5",
      question: "What is the difference between a W-2 employee and a 1099 independent contractor regarding taxes?",
      options: [
        "W-2 employees pay more in total taxes than 1099 contractors",
        "1099 contractors must pay self-employment tax (both employer and employee portions of Social Security and Medicare) and handle their own tax withholding",
        "W-2 employees do not pay any Social Security or Medicare taxes",
        "There is no tax difference between W-2 and 1099 workers"
      ],
      correctIndex: 1,
      explanation:
        "W-2 employees split Social Security and Medicare taxes with their employer (each paying about 7.65%). Independent contractors on 1099 forms must pay both halves (15.3% self-employment tax) plus handle their own tax withholding through quarterly estimated payments. Contractors can deduct business expenses, but the total tax burden is often higher.",
      difficulty: "hard"
    },
    {
      id: "tx-6",
      question: "What is the benefit of contributing to a tax-advantaged retirement account like a 401(k)?",
      options: [
        "Contributions are free from all taxes forever",
        "Traditional 401(k) contributions reduce your current taxable income, and investments grow tax-deferred until withdrawal",
        "401(k) accounts always earn higher returns than regular investment accounts",
        "You can withdraw from a 401(k) at any time without penalties"
      ],
      correctIndex: 1,
      explanation:
        "Traditional 401(k) contributions are made with pre-tax dollars, reducing your taxable income for the year. The investments then grow tax-deferred, meaning you do not pay taxes on gains, dividends, or interest until you withdraw in retirement. This tax deferral allows your investments to compound more quickly because you are reinvesting money that would have otherwise gone to taxes.",
      difficulty: "medium"
    },
    {
      id: "tx-7",
      question: "What is a tax-loss harvesting strategy?",
      options: [
        "Selling investments at a gain to pay less tax overall",
        "Selling investments that have lost value to offset capital gains and reduce your tax bill",
        "Harvesting crops and deducting the cost from your taxes",
        "Investing only in tax-free municipal bonds"
      ],
      correctIndex: 1,
      explanation:
        "Tax-loss harvesting involves selling investments that have declined in value to realize a capital loss, which can offset capital gains and up to $3,000 of ordinary income per year. Any excess losses can be carried forward to future years. It is a legal strategy that can meaningfully reduce your tax bill while allowing you to reinvest in similar (but not identical) investments.",
      difficulty: "hard"
    },
    {
      id: "tx-8",
      question: "If your taxable income is $50,000 and you make a $5,000 Traditional IRA contribution, what is the tax benefit in the 22% bracket?",
      options: [
        "You save $5,000 in taxes",
        "You save $1,100 in taxes",
        "You save $500 in taxes",
        "There is no tax benefit"
      ],
      correctIndex: 1,
      explanation:
        "A $5,000 Traditional IRA deduction reduces your taxable income from $50,000 to $45,000. Since that $5,000 would have been taxed at 22%, you save $5,000 x 0.22 = $1,100 in federal taxes. The money still grows tax-deferred and will be taxed upon withdrawal in retirement, ideally at a lower rate if your income is lower then.",
      difficulty: "hard"
    }
  ],

  homeownership: [
    {
      id: "ho-1",
      question: "What is PMI (Private Mortgage Insurance)?",
      options: [
        "Insurance that protects the homeowner if they lose their job",
        "Insurance required by lenders when the buyer puts down less than 20%, which protects the lender if the borrower defaults",
        "Insurance that covers all home repairs and maintenance",
        "A type of title insurance required for all home purchases"
      ],
      correctIndex: 1,
      explanation:
        "PMI is required when your down payment is less than 20% of the home price. It protects the lender (not you) against losses if you default on the loan. PMI typically costs 0.5-1% of the loan amount annually. You can request to remove it once you reach 20% equity, and it is automatically removed at 22% equity.",
      difficulty: "medium"
    },
    {
      id: "ho-2",
      question: "What is the purpose of a home inspection before buying a property?",
      options: [
        "To determine the market value of the home",
        "To identify structural problems, safety hazards, and needed repairs before you finalize the purchase",
        "To verify the homeowner's identity",
        "To calculate your property tax rate"
      ],
      correctIndex: 1,
      explanation:
        "A home inspection reveals the physical condition of the property, including structural issues, roof condition, plumbing, electrical, and potential safety hazards. The findings give you leverage to negotiate repairs or a lower price, or to walk away from a problematic property. Skipping an inspection to make a competitive offer can lead to expensive surprises after purchase.",
      difficulty: "easy"
    },
    {
      id: "ho-3",
      question: "What does the term 'closing costs' refer to in a home purchase?",
      options: [
        "The cost of physically closing and locking the front door of your new home",
        "Fees and expenses beyond the down payment required to finalize a mortgage, typically 2-5% of the loan amount",
        "The final month's mortgage payment",
        "The fee a real estate agent charges to close a listing"
      ],
      correctIndex: 1,
      explanation:
        "Closing costs include loan origination fees, appraisal fees, title insurance, attorney fees, prepaid taxes and insurance, and other charges. They typically total 2-5% of the loan amount. On a $300,000 loan, that is $6,000-$15,000 in addition to your down payment. Buyers should budget for these costs and can sometimes negotiate for the seller to cover a portion.",
      difficulty: "medium"
    },
    {
      id: "ho-4",
      question: "What is the difference between a fixed-rate mortgage and an adjustable-rate mortgage (ARM)?",
      options: [
        "Fixed-rate mortgages have higher interest rates but never change; ARMs start lower but can increase after an initial period",
        "ARMs always have lower total interest costs than fixed-rate mortgages",
        "Fixed-rate mortgages are only for 30-year terms; ARMs are for 15-year terms",
        "There is no practical difference between the two"
      ],
      correctIndex: 0,
      explanation:
        "A fixed-rate mortgage locks in the same interest rate for the entire loan term, providing payment predictability. An ARM typically offers a lower initial rate for a set period (e.g., 5 or 7 years), then adjusts periodically based on market rates, which could increase significantly. ARMs can be beneficial if you plan to sell or refinance before the adjustment period begins.",
      difficulty: "medium"
    },
    {
      id: "ho-5",
      question: "Beyond the mortgage payment, what additional costs should homeowners budget for?",
      options: [
        "Only property taxes",
        "Property taxes, homeowners insurance, maintenance (1-2% of home value annually), HOA fees, and utilities",
        "Just utilities and internet",
        "No additional costs beyond the mortgage"
      ],
      correctIndex: 1,
      explanation:
        "The true cost of homeownership extends well beyond the mortgage payment. Property taxes, homeowners insurance, maintenance and repairs (budget 1-2% of home value annually), potential HOA fees, higher utilities, and landscaping all add up. Many first-time buyers underestimate these costs, which can add 30-50% on top of the mortgage payment.",
      difficulty: "easy"
    },
    {
      id: "ho-6",
      question: "What is home equity?",
      options: [
        "The total market value of your home",
        "The amount you still owe on your mortgage",
        "The difference between your home's current market value and what you still owe on the mortgage",
        "The down payment you originally made on the home"
      ],
      correctIndex: 2,
      explanation:
        "Home equity is the portion of your home that you truly 'own' - the difference between its current market value and your remaining mortgage balance. If your home is worth $400,000 and you owe $250,000, you have $150,000 in equity. Equity builds as you pay down your mortgage and as your home appreciates in value.",
      difficulty: "easy"
    },
    {
      id: "ho-7",
      question: "What is the general guideline for how much house you can afford?",
      options: [
        "Buy the most expensive home you are approved for to build maximum equity",
        "Your total housing costs should not exceed 28% of your gross monthly income, and total debt payments should not exceed 36%",
        "Spend no more than 50% of your take-home pay on housing",
        "There is no guideline; it depends entirely on the housing market"
      ],
      correctIndex: 1,
      explanation:
        "The 28/36 rule is a widely used guideline: spend no more than 28% of gross monthly income on total housing costs (mortgage, taxes, insurance) and no more than 36% on total debt payments. Just because a lender approves you for a large loan does not mean you should take it. Keeping housing costs conservative leaves room for savings, emergencies, and quality of life.",
      difficulty: "medium"
    },
    {
      id: "ho-8",
      question: "What is a 15-year mortgage's main advantage over a 30-year mortgage?",
      options: [
        "Lower monthly payments",
        "Significantly less total interest paid over the life of the loan and typically a lower interest rate",
        "Easier qualification requirements",
        "No down payment required"
      ],
      correctIndex: 1,
      explanation:
        "A 15-year mortgage typically has a lower interest rate and dramatically reduces the total interest you pay. For example, a $300,000 loan at 6.5% for 30 years costs about $382,000 in interest, while the same loan at 6% for 15 years costs about $156,000 in interest. The trade-off is higher monthly payments, which can reduce financial flexibility.",
      difficulty: "medium"
    }
  ],

  "wealth-building": [
    {
      id: "wb-1",
      question: "What is the most important factor in building long-term wealth?",
      options: [
        "Earning a high salary",
        "Picking the best-performing individual stocks",
        "Consistently saving and investing over a long period of time",
        "Inheriting money from family"
      ],
      correctIndex: 2,
      explanation:
        "While a high income helps, research consistently shows that consistent saving and investing habits over long periods matter most. Many millionaires built their wealth through disciplined, steady contributions to diversified investments over decades, not through high incomes or lottery-like stock picks. Time in the market beats timing the market.",
      difficulty: "easy"
    },
    {
      id: "wb-2",
      question: "What is the FIRE movement?",
      options: [
        "A strategy for investing in fire and emergency services companies",
        "Financial Independence, Retire Early - achieving enough passive income to cover living expenses so work becomes optional",
        "A high-risk, high-reward day trading strategy",
        "A government program for financial assistance during emergencies"
      ],
      correctIndex: 1,
      explanation:
        "FIRE stands for Financial Independence, Retire Early. The goal is to save and invest aggressively (often 50-70% of income) to build a portfolio large enough that investment returns cover all living expenses. The '4% rule' suggests you can safely withdraw 4% of your portfolio annually, so you need roughly 25 times your annual expenses to reach FIRE.",
      difficulty: "medium"
    },
    {
      id: "wb-3",
      question: "What is the 4% rule in retirement planning?",
      options: [
        "You should save 4% of your income for retirement",
        "Your investments should earn at least 4% annually",
        "You can withdraw 4% of your retirement portfolio in the first year and adjust for inflation, with a high probability of not running out of money over 30 years",
        "You should keep 4% of your portfolio in cash"
      ],
      correctIndex: 2,
      explanation:
        "The 4% rule, based on the Trinity Study, suggests that withdrawing 4% of your portfolio in the first year of retirement and adjusting annually for inflation gives you a high probability (historically about 95%) of your money lasting 30 years. This implies you need about 25 times your annual expenses saved to retire. It is a starting guideline, not an absolute rule.",
      difficulty: "hard"
    },
    {
      id: "wb-4",
      question: "What is passive income?",
      options: [
        "Income from a job where you do not work very hard",
        "Money earned from activities that require little or no ongoing effort after the initial setup, such as rental income, dividends, or royalties",
        "Government welfare or disability payments",
        "Income that you do not report on your taxes"
      ],
      correctIndex: 1,
      explanation:
        "Passive income is money earned from sources that do not require active daily involvement, such as rental properties, dividend-paying investments, interest, royalties, or online businesses. Building multiple streams of passive income is a key wealth-building strategy because it diversifies your income sources and can eventually replace active employment income.",
      difficulty: "easy"
    },
    {
      id: "wb-5",
      question: "What is estate planning and why is it important even for young people?",
      options: [
        "It is only relevant for wealthy individuals over 60",
        "Planning how your assets will be managed and distributed if you die or become incapacitated, including wills, beneficiary designations, and powers of attorney",
        "Buying and selling real estate for profit",
        "Planning your estate's landscaping and home improvements"
      ],
      correctIndex: 1,
      explanation:
        "Estate planning ensures your assets are distributed according to your wishes and that someone you trust can make decisions if you are incapacitated. Even young people with modest assets should have at least a will, beneficiary designations on accounts, a healthcare directive, and a power of attorney. Without these, courts decide what happens, which can be costly and contrary to your wishes.",
      difficulty: "medium"
    },
    {
      id: "wb-6",
      question: "How does real estate function as a wealth-building tool?",
      options: [
        "Real estate only benefits the ultra-wealthy",
        "Real estate builds wealth through appreciation, equity building via mortgage payments, tax advantages, and potential rental income",
        "Real estate is guaranteed to increase in value every year",
        "Real estate is only profitable when you flip houses quickly"
      ],
      correctIndex: 1,
      explanation:
        "Real estate builds wealth through four main mechanisms: property appreciation over time, building equity as you pay down the mortgage, tax advantages like mortgage interest deductions and depreciation, and rental income if you become a landlord. Additionally, mortgages provide leverage, meaning you control a large asset with a relatively small down payment.",
      difficulty: "medium"
    },
    {
      id: "wb-7",
      question: "What is the difference between earned income, portfolio income, and passive income from a wealth-building perspective?",
      options: [
        "There is no meaningful difference; all income is the same",
        "Earned income comes from working, portfolio income from investments like capital gains and dividends, and passive income from businesses or real estate you own but do not actively manage. Portfolio and passive income are typically taxed more favorably.",
        "Earned income is taxed the least; passive income is taxed the most",
        "Portfolio income is illegal; only earned and passive income are legitimate"
      ],
      correctIndex: 1,
      explanation:
        "Earned income (wages, salaries) is taxed at the highest rates, including payroll taxes. Portfolio income (capital gains, dividends) is often taxed at lower rates, especially long-term capital gains. Passive income (rental, business) may have tax advantages through deductions and depreciation. Shifting income from earned to portfolio and passive sources is a key strategy for building and preserving wealth.",
      difficulty: "hard"
    },
    {
      id: "wb-8",
      question: "If a 25-year-old invests $500/month at an average 8% annual return until age 65, approximately how much will they have?",
      options: [
        "About $240,000",
        "About $500,000",
        "About $1,000,000",
        "About $1,750,000"
      ],
      correctIndex: 3,
      explanation:
        "Investing $500/month for 40 years at 8% annual return grows to approximately $1,745,000, even though you only contributed $240,000 out of pocket. Over $1.5 million of that total comes from compound growth, not your contributions. This example powerfully illustrates why starting early, even with modest amounts, is the most important factor in building wealth.",
      difficulty: "hard"
    }
  ]
};
