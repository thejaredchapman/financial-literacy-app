export const modules = [
  {
    id: 'financial-foundations',
    title: 'Financial Foundations',
    description: 'Master the core concepts of personal finance — from the time value of money to building a healthy money mindset.',
    icon: 'Landmark',
    color: 'blue',
    gradient: 'linear-gradient(135deg, #3b82f6, #6366f1)',
    bgLight: '#eff6ff',
    bgDark: '#1e3a5f',
    lessons: [
      {
        id: 'ff-1',
        title: 'What Is Personal Finance?',
        content: 'Personal finance is the management of your money and financial decisions throughout your life. It covers how you earn, spend, save, invest, and protect your money. Unlike corporate finance, personal finance is about YOU — your goals, your situation, and your future.\n\nThe five pillars of personal finance are:\n\n1. **Income** — Money you earn from work, side hustles, or investments\n2. **Spending** — How you use your money for needs and wants\n3. **Saving** — Setting money aside for short-term goals and emergencies\n4. **Investing** — Growing your money over time through assets\n5. **Protection** — Insurance and estate planning to safeguard your wealth\n\nUnderstanding these pillars gives you the framework to make smart decisions at every stage of life.',
        keyTakeaways: ['Personal finance covers earning, spending, saving, investing, and protecting money', 'Everyone\'s financial journey is unique — there\'s no one-size-fits-all approach', 'Financial literacy is a skill you can learn and improve over time']
      },
      {
        id: 'ff-2',
        title: 'The Time Value of Money',
        content: 'The time value of money (TVM) is one of the most important concepts in finance. Simply put: a dollar today is worth more than a dollar tomorrow. Why? Because money you have now can be invested to earn returns.\n\nImagine you have $1,000 today and invest it at 7% annual return. In 10 years, it becomes roughly $1,967 — nearly double! But $1,000 received 10 years from now is still just $1,000.\n\nThis concept drives virtually every financial decision:\n- **Why saving early matters**: Even small amounts grow dramatically over decades\n- **Why debt is expensive**: You\'re paying for the time value of someone else\'s money\n- **Why inflation erodes purchasing power**: $100 today buys more than $100 in 20 years\n\nThe TVM formula: Future Value = Present Value × (1 + rate)^time',
        keyTakeaways: ['A dollar today is worth more than a dollar in the future', 'Compound growth makes early saving extremely powerful', 'TVM explains why both investing and borrowing have costs']
      },
      {
        id: 'ff-3',
        title: 'Compound Interest: The Eighth Wonder',
        content: 'Albert Einstein reportedly called compound interest "the eighth wonder of the world." Whether or not he said it, the math backs it up.\n\nCompound interest is interest earned on both your original deposit AND on the interest that has already accumulated. It\'s interest on interest, creating exponential growth.\n\n**Simple Interest Example**: $10,000 at 5% = $500/year → $15,000 after 10 years\n**Compound Interest Example**: $10,000 at 5% compounded annually → $16,289 after 10 years\n\nThe difference grows dramatically over time. After 30 years:\n- Simple: $25,000\n- Compound: $43,219\n\nThe three factors that supercharge compounding:\n1. **Rate** — Higher returns compound faster\n2. **Time** — The longer your horizon, the more dramatic the effect\n3. **Contributions** — Adding money regularly amplifies growth\n\nThis is why financial advisors say "the best time to start investing was yesterday."',
        keyTakeaways: ['Compound interest earns returns on your returns', 'Time is the most powerful factor in compounding', 'Starting early — even with small amounts — creates massive long-term results']
      },
      {
        id: 'ff-4',
        title: 'Building a Healthy Money Mindset',
        content: 'Your relationship with money is shaped by your upbringing, culture, and experiences. A healthy money mindset doesn\'t mean being obsessed with wealth — it means feeling empowered to make intentional financial choices.\n\nCommon money mindsets that hold people back:\n- **Scarcity thinking**: "There\'s never enough" — leads to anxiety and hoarding\n- **Avoidance**: "I\'ll deal with it later" — leads to debt spirals and missed opportunities\n- **Status spending**: "I need to look successful" — leads to lifestyle inflation\n\nHealthy money mindset shifts:\n- From "I can\'t afford it" → "How can I afford it?"\n- From "Money is evil" → "Money is a tool"\n- From "I\'m bad with money" → "I\'m learning to manage money"\n\nPractical steps to build a better mindset:\n1. Track your spending without judgment for 30 days\n2. Set one small, achievable financial goal\n3. Celebrate wins — even paying off a small debt matters\n4. Talk about money with trusted people\n5. Read or listen to one financial book or podcast per month',
        keyTakeaways: ['Your money mindset is learned — and can be changed', 'Awareness of spending patterns is the first step', 'Small wins build confidence and momentum']
      }
    ]
  },
  {
    id: 'budgeting',
    title: 'Budgeting Basics',
    description: 'Learn to create and maintain a budget that works for your lifestyle using proven frameworks like the 50/30/20 rule.',
    icon: 'PieChart',
    color: 'emerald',
    gradient: 'linear-gradient(135deg, #10b981, #14b8a6)',
    bgLight: '#ecfdf5',
    bgDark: '#1a3a2a',
    lessons: [
      {
        id: 'bg-1',
        title: 'Why Budgeting Matters',
        content: 'A budget is simply a plan for your money. Without one, it\'s nearly impossible to reach financial goals because you don\'t know where your money is going.\n\nBudgeting is not about restriction — it\'s about intentionality. When you budget, you\'re choosing where your money goes instead of wondering where it went.\n\nBenefits of budgeting:\n- **Clarity**: Know exactly where every dollar goes\n- **Control**: Prevent overspending before it happens\n- **Confidence**: Make purchases without guilt\n- **Progress**: Track movement toward financial goals\n- **Stress reduction**: Remove the anxiety of financial uncertainty\n\nStudies show that people who budget consistently are more likely to have emergency funds, less likely to carry credit card debt, and report higher financial satisfaction — regardless of income level.',
        keyTakeaways: ['A budget is a plan, not a restriction', 'Budgeting works at any income level', 'Consistency matters more than perfection']
      },
      {
        id: 'bg-2',
        title: 'The 50/30/20 Framework',
        content: 'The 50/30/20 rule, popularized by Senator Elizabeth Warren, is one of the simplest and most effective budgeting frameworks.\n\nHere\'s how it works with your after-tax (take-home) income:\n\n**50% — Needs**: Essential expenses you must pay\n- Housing (rent/mortgage)\n- Utilities\n- Groceries\n- Transportation\n- Insurance\n- Minimum debt payments\n\n**30% — Wants**: Things that improve your life but aren\'t essential\n- Dining out\n- Entertainment & subscriptions\n- Shopping\n- Hobbies\n- Travel\n\n**20% — Savings & Debt Payoff**: Building your financial future\n- Emergency fund\n- Retirement contributions\n- Extra debt payments\n- Investment accounts\n- Savings goals\n\nIf your needs exceed 50%, don\'t stress — adjust the ratios to fit your reality. A 60/20/20 or even 70/15/15 split is better than no budget at all. The key is awareness and intentionality.',
        keyTakeaways: ['50% needs, 30% wants, 20% savings is the baseline', 'Adjust ratios to fit your situation — flexibility is key', 'The framework works with after-tax income']
      },
      {
        id: 'bg-3',
        title: 'Tracking Your Spending',
        content: 'You can\'t manage what you don\'t measure. Tracking spending is the foundation of any successful budget.\n\nMethods for tracking:\n\n1. **Pen and Paper**: Write down every purchase. Simple but requires discipline.\n2. **Spreadsheet**: Use Excel or Google Sheets for more detail and calculations.\n3. **Apps**: Mint, YNAB, or your bank\'s built-in tools automate the process.\n4. **Envelope System**: Allocate cash to physical envelopes for each category.\n\nTips for successful tracking:\n- Start by tracking everything for one full month without changing habits\n- Categorize spending into needs, wants, and savings\n- Review weekly — don\'t wait until month-end\n- Look for patterns and surprises\n- Don\'t judge yourself — the goal is awareness\n\nCommon discoveries people make:\n- Subscription services adding up to hundreds per month\n- Small daily purchases (coffee, snacks) totaling more than expected\n- "Needs" that are actually "wants" in disguise',
        keyTakeaways: ['Track for at least one full month before making changes', 'Choose a tracking method that fits your personality', 'Small expenses add up — awareness is eye-opening']
      },
      {
        id: 'bg-4',
        title: 'Budgeting Tools and Automation',
        content: 'The best budget is one you actually follow. Automation removes willpower from the equation.\n\nAutomate your finances in this order:\n\n1. **Direct deposit splitting**: Send savings directly to a separate account on payday\n2. **Automatic bill pay**: Never miss a payment or pay a late fee\n3. **Automatic investments**: Set up recurring transfers to investment accounts\n4. **Automatic debt payments**: Pay more than minimums automatically\n\nPopular budgeting tools:\n- **YNAB (You Need A Budget)**: Zero-based budgeting with great education\n- **Mint**: Free tracking and automatic categorization\n- **Personal Capital**: Best for investment tracking\n- **Simple spreadsheet**: Full control, no fees, complete privacy\n\nThe "pay yourself first" strategy:\nInstead of saving what\'s left after spending, save first and spend what\'s left. When savings are automatic, you naturally adjust spending to fit what remains.',
        keyTakeaways: ['Automate savings and bill payments to remove willpower from the equation', 'Pay yourself first — save before you spend', 'The best tool is the one you\'ll actually use consistently']
      }
    ]
  },
  {
    id: 'banking-credit',
    title: 'Banking & Credit',
    description: 'Understand how banks, credit scores, and credit cards work — and how to use them to your advantage.',
    icon: 'CreditCard',
    color: 'violet',
    gradient: 'linear-gradient(135deg, #8b5cf6, #a855f7)',
    bgLight: '#f5f3ff',
    bgDark: '#2d1f5e',
    lessons: [
      {
        id: 'bc-1',
        title: 'Understanding Bank Accounts',
        content: 'Bank accounts are the foundation of your financial infrastructure. Understanding the different types helps you optimize where your money lives.\n\n**Checking Accounts**: Your daily spending account\n- Easy access via debit card and checks\n- Little to no interest\n- Choose based on: no monthly fees, ATM network, mobile app quality\n\n**Savings Accounts**: Your short-term savings hub\n- Higher interest than checking (especially High-Yield Savings Accounts)\n- HYSAs currently offer 4-5% APY vs. 0.01% at traditional banks\n- Limited transactions per month at some banks\n\n**Money Market Accounts**: Hybrid checking/savings\n- Higher rates than regular savings\n- May include check-writing privileges\n- Often require higher minimum balances\n\n**Certificates of Deposit (CDs)**: Lock money for higher rates\n- Fixed rate for a set term (3 months to 5 years)\n- Early withdrawal penalties apply\n- Good for money you won\'t need for a specific period',
        keyTakeaways: ['High-yield savings accounts offer dramatically better rates than traditional banks', 'Keep daily spending money in checking, short-term savings in HYSA', 'Avoid accounts with monthly fees unless benefits clearly outweigh costs']
      },
      {
        id: 'bc-2',
        title: 'Credit Scores Explained',
        content: 'Your credit score is a three-digit number (300-850) that represents your creditworthiness. It affects interest rates on loans, rental applications, insurance premiums, and even job prospects.\n\n**FICO Score Components**:\n1. **Payment History (35%)**: Do you pay on time? Most important factor.\n2. **Credit Utilization (30%)**: How much of your available credit are you using? Keep below 30%, ideally below 10%.\n3. **Length of Credit History (15%)**: Longer is better. Don\'t close old accounts.\n4. **Credit Mix (10%)**: Having different types of credit (cards, loans) helps.\n5. **New Credit (10%)**: Too many applications in a short period hurts.\n\n**Score Ranges**:\n- 800-850: Exceptional\n- 740-799: Very Good\n- 670-739: Good\n- 580-669: Fair\n- Below 580: Poor\n\n**How to build credit from scratch**: Get a secured credit card, become an authorized user on a family member\'s card, or use a credit-builder loan.',
        keyTakeaways: ['Payment history and credit utilization make up 65% of your score', 'Keep credit card balances below 30% of your limit', 'Building credit takes time — start early and be consistent']
      },
      {
        id: 'bc-3',
        title: 'Credit Cards: Friend or Foe?',
        content: 'Credit cards are powerful financial tools when used responsibly — and dangerous traps when misused.\n\n**Benefits of responsible credit card use**:\n- Build credit history\n- Earn cashback or travel rewards (1-5% back)\n- Purchase protection and fraud liability\n- Extended warranties on purchases\n- Emergency backup funding\n\n**Dangers of credit card misuse**:\n- Average credit card interest rate: ~24% APR\n- Minimum payments keep you in debt for decades\n- $5,000 balance at 24% APR with minimum payments = 30+ years to pay off\n- Late payment fees ($25-$40) and penalty APRs (up to 29.99%)\n\n**Golden Rules**:\n1. Pay your full balance every month — no exceptions\n2. Never charge more than you can pay off this month\n3. Use autopay for at least the minimum payment\n4. Don\'t open cards just for the sign-up bonus\n5. Keep old cards open (even unused) for credit history length',
        keyTakeaways: ['Always pay your full balance each month to avoid interest', 'Credit cards build credit history and offer valuable protections', 'High interest rates make carrying a balance extremely expensive']
      },
      {
        id: 'bc-4',
        title: 'Protecting Your Financial Identity',
        content: 'Identity theft and fraud are growing threats. Protecting your financial information is essential.\n\n**Common threats**:\n- Phishing emails and texts pretending to be your bank\n- Data breaches exposing your information\n- Skimming devices on ATMs and gas pumps\n- Social engineering (someone calling pretending to be from a company)\n\n**Protection strategies**:\n1. **Use strong, unique passwords** for every financial account\n2. **Enable two-factor authentication** everywhere\n3. **Monitor your accounts** weekly for unauthorized transactions\n4. **Check your credit reports** annually at AnnualCreditReport.com (free)\n5. **Freeze your credit** at all three bureaus if you\'re not actively applying for credit\n6. **Never share** PINs, passwords, or Social Security numbers via email or phone\n\n**If you\'re a victim**:\n- Contact your bank immediately\n- File a report at IdentityTheft.gov\n- Place fraud alerts on your credit reports\n- File a police report for documentation',
        keyTakeaways: ['Freeze your credit when not actively applying for new credit', 'Enable two-factor authentication on all financial accounts', 'Check credit reports annually for unauthorized accounts']
      }
    ]
  },
  {
    id: 'debt-management',
    title: 'Debt Management',
    description: 'Learn strategies to tackle debt effectively, from understanding good vs. bad debt to the snowball and avalanche methods.',
    icon: 'TrendingDown',
    color: 'red',
    gradient: 'linear-gradient(135deg, #ef4444, #f97316)',
    bgLight: '#fef2f2',
    bgDark: '#3b1c1c',
    lessons: [
      {
        id: 'dm-1',
        title: 'Good Debt vs. Bad Debt',
        content: 'Not all debt is created equal. Understanding the difference between "good" and "bad" debt helps you make smarter borrowing decisions.\n\n**Good Debt** — Borrowing that builds wealth or increases earning potential:\n- **Mortgage**: Builds equity in an appreciating asset. Rates are typically low.\n- **Student loans**: Invests in higher earning potential (when chosen wisely).\n- **Business loans**: Funds income-generating ventures.\n\n**Bad Debt** — Borrowing for depreciating assets or consumption:\n- **Credit card debt**: High interest (20-30%) on everyday purchases.\n- **Payday loans**: Extremely predatory rates (400%+ APR).\n- **Auto loans on luxury vehicles**: Borrowing for rapidly depreciating assets.\n\n**The Gray Area**:\n- Car loans for reliable transportation to get to work\n- Personal loans used to consolidate high-interest debt\n- Student loans for degrees with low earning potential\n\nKey principle: Good debt has a reasonable interest rate and helps you build wealth or income over time. Bad debt has high interest and doesn\'t increase your net worth.',
        keyTakeaways: ['Good debt builds wealth; bad debt funds consumption', 'Interest rate is a key factor — low-rate debt is less harmful', 'Even "good" debt should be managed carefully']
      },
      {
        id: 'dm-2',
        title: 'The Snowball Method',
        content: 'The debt snowball method, popularized by Dave Ramsey, focuses on paying off your smallest debt first for quick psychological wins.\n\n**How it works**:\n1. List all debts from smallest balance to largest\n2. Make minimum payments on everything\n3. Throw every extra dollar at the smallest debt\n4. When that\'s paid off, roll that payment into the next smallest\n5. Repeat until debt-free\n\n**Example**:\n- Credit Card A: $500 balance (minimum $25)\n- Credit Card B: $2,000 balance (minimum $50)\n- Car Loan: $8,000 balance (minimum $200)\n\nWith $100 extra/month, you\'d pay $125 toward Card A. Once it\'s gone (~4 months), you roll that $125 + $50 = $175 toward Card B. The "snowball" grows with each debt eliminated.\n\n**Pros**: Motivating — quick wins keep you going\n**Cons**: May pay more total interest than the avalanche method\n\nThe snowball method works best for people who need motivation and have debts with similar interest rates.',
        keyTakeaways: ['Pay minimums on all debts, then attack the smallest balance first', 'Quick wins create momentum and motivation', 'The psychological benefit often outweighs the mathematical disadvantage']
      },
      {
        id: 'dm-3',
        title: 'The Avalanche Method',
        content: 'The debt avalanche method is mathematically optimal — you pay off the highest interest rate debt first, saving the most money overall.\n\n**How it works**:\n1. List all debts from highest interest rate to lowest\n2. Make minimum payments on everything\n3. Put every extra dollar toward the highest-rate debt\n4. When that\'s paid off, move to the next highest rate\n5. Repeat until debt-free\n\n**Example**:\n- Credit Card A: $2,000 at 24% APR\n- Credit Card B: $500 at 18% APR\n- Car Loan: $8,000 at 5% APR\n\nYou\'d attack Card A first because 24% is the most expensive debt.\n\n**Pros**: Saves the most money in total interest\n**Cons**: May take longer to see the first debt eliminated\n\n**Snowball vs. Avalanche** — which is better?\nMathematically, avalanche wins. Psychologically, snowball often wins. The best method is the one you\'ll actually stick with. Some people even use a hybrid: start with snowball for motivation, then switch to avalanche once they have momentum.',
        keyTakeaways: ['Avalanche saves the most money by targeting highest interest rates first', 'The best debt payoff method is the one you\'ll stick with', 'Consider a hybrid approach: snowball for motivation, avalanche for efficiency']
      },
      {
        id: 'dm-4',
        title: 'Debt Consolidation and Negotiation',
        content: 'If you\'re juggling multiple debts, consolidation and negotiation can simplify repayment and save money.\n\n**Debt Consolidation Options**:\n- **Balance transfer credit cards**: Move high-interest debt to a 0% APR promotional card (12-21 months). Watch for transfer fees (3-5%).\n- **Personal loans**: Fixed rate, fixed term. Often lower than credit card rates.\n- **Home equity loans/HELOC**: Lowest rates but your home is collateral — risky.\n\n**Negotiation Strategies**:\n- **Call your creditors**: Ask for a lower interest rate. Success rate is surprisingly high.\n- **Hardship programs**: If you\'re struggling, most creditors have programs to temporarily lower payments.\n- **Debt settlement**: Negotiate to pay less than owed. Hurts your credit but may be worth it for large debts.\n\n**Warning signs you need professional help**:\n- Minimum payments exceed 20% of take-home pay\n- Using credit cards for necessities\n- Considering payday loans\n- Debt causing significant stress or relationship problems\n\nNon-profit credit counseling (NFCC.org) offers free or low-cost advice. Avoid for-profit debt settlement companies.',
        keyTakeaways: ['Balance transfer cards can provide 0% APR breathing room', 'Always try negotiating lower rates — it often works', 'Seek non-profit credit counseling if debt feels overwhelming']
      }
    ]
  },
  {
    id: 'saving-emergency-funds',
    title: 'Saving & Emergency Funds',
    description: 'Build your financial safety net with emergency funds and learn saving strategies that actually work.',
    icon: 'Shield',
    color: 'amber',
    gradient: 'linear-gradient(135deg, #f59e0b, #eab308)',
    bgLight: '#fffbeb',
    bgDark: '#3d2e0a',
    lessons: [
      {
        id: 'se-1',
        title: 'Why Emergency Funds Come First',
        content: 'Before investing, before aggressive debt payoff, before anything else — you need an emergency fund. Here\'s why.\n\nLife throws curveballs: job loss, medical bills, car repairs, broken appliances. Without an emergency fund, these surprises become debt — often high-interest credit card debt.\n\n**The Emergency Fund Progression**:\n1. **Starter fund**: $1,000 as fast as possible (1-3 months)\n2. **Basic fund**: 3 months of essential expenses\n3. **Full fund**: 6 months of essential expenses\n4. **Extended fund**: 9-12 months (if self-employed or single income)\n\n**Where to keep it**:\n- High-Yield Savings Account (HYSA) — currently 4-5% APY\n- Separate from your checking account to avoid temptation\n- Easily accessible (not locked in CDs or investments)\n\n**What counts as an emergency**:\n✓ Job loss, medical bills, essential car repairs, emergency home repairs\n✗ Vacations, sales, new phone, planned expenses\n\nThe peace of mind from having an emergency fund is worth more than any investment return.',
        keyTakeaways: ['Start with $1,000, then build to 3-6 months of expenses', 'Keep emergency funds in a high-yield savings account', 'Emergency funds prevent unexpected events from becoming debt']
      },
      {
        id: 'se-2',
        title: 'Saving Strategies That Work',
        content: 'Saving money consistently is a habit, and habits need systems. Here are proven strategies:\n\n**Automate Everything**:\n- Set up automatic transfers on payday\n- "Out of sight, out of mind" — you won\'t miss what you never see\n- Even $25/week = $1,300/year\n\n**The 24-Hour Rule**:\n- For any non-essential purchase over $50, wait 24 hours\n- For purchases over $200, wait a week\n- Most impulse purchases lose their appeal\n\n**Challenge Savings**:\n- **52-Week Challenge**: Save $1 in week 1, $2 in week 2... = $1,378/year\n- **No-Spend Days**: Pick 2-3 days per week with zero discretionary spending\n- **Round-Up Savings**: Round purchases up and save the difference\n\n**Reduce the Big Three**:\n- **Housing**: Keep below 30% of income. Consider roommates, negotiating rent.\n- **Transportation**: Buy used, maintain well. Consider public transit.\n- **Food**: Meal prep, limit dining out to 1-2x/week, use grocery lists.\n\nSmall daily savings of $5-10 can add up to $1,800-$3,600 per year.',
        keyTakeaways: ['Automate savings so it happens without willpower', 'The 24-hour rule prevents most impulse purchases', 'Focus on reducing housing, transportation, and food for biggest impact']
      },
      {
        id: 'se-3',
        title: 'Setting and Reaching Savings Goals',
        content: 'Vague goals produce vague results. Specific savings goals with deadlines and systems get funded.\n\n**SMART Savings Goals**:\n- **Specific**: "Save $5,000 for an emergency fund" not "save more money"\n- **Measurable**: Track progress weekly or monthly\n- **Achievable**: Based on your actual income and expenses\n- **Relevant**: Connected to something you truly value\n- **Time-bound**: "By December 31" not "someday"\n\n**Goal-Setting Framework**:\n1. Define the goal and total amount needed\n2. Set a realistic deadline\n3. Calculate monthly savings needed (amount ÷ months)\n4. Set up automatic transfers for that amount\n5. Track progress visually (charts, trackers)\n\n**Multiple Goals Strategy**:\nIf you have several goals, allocate savings percentages:\n- Emergency fund: 50% of savings (until funded)\n- Retirement: 30% of savings\n- Short-term goals: 20% of savings\n\nAdjust as goals are met. Once your emergency fund is complete, redirect that 50% to other priorities.',
        keyTakeaways: ['Use SMART criteria to define clear, achievable savings goals', 'Calculate exactly how much to save monthly and automate it', 'Prioritize emergency fund, then split between retirement and other goals']
      },
      {
        id: 'se-4',
        title: 'High-Yield Savings and Where to Park Cash',
        content: 'Where you keep your savings matters. The difference between 0.01% and 5% APY on $10,000 is $499 per year — free money you\'re leaving on the table.\n\n**High-Yield Savings Accounts (HYSAs)**:\n- Online banks (Ally, Marcus, Discover) typically offer the best rates\n- FDIC insured up to $250,000 — same protection as traditional banks\n- Currently offering 4-5% APY\n- No minimum balance at many banks\n- Transfer to/from checking in 1-2 business days\n\n**Money Market Accounts**:\n- Similar rates to HYSAs\n- May offer check-writing or debit card access\n- Sometimes require higher minimums\n\n**Treasury Bills (T-Bills)**:\n- Backed by U.S. government — safest investment possible\n- Current yields competitive with HYSAs\n- Purchased through TreasuryDirect.gov\n- State tax-exempt (bonus for high-tax states)\n\n**Where NOT to keep emergency savings**:\n- Regular checking account (earns nothing)\n- Under the mattress (loses to inflation)\n- Invested in stocks (too volatile for emergencies)\n- Locked in CDs (penalties for early withdrawal)',
        keyTakeaways: ['High-yield savings accounts earn 400x+ more than traditional banks', 'Online banks are FDIC insured and perfectly safe', 'Keep emergency funds liquid — avoid CDs and investments']
      }
    ]
  },
  {
    id: 'investing',
    title: 'Investing Fundamentals',
    description: 'Demystify the stock market, learn about different asset classes, and start building wealth through investing.',
    icon: 'TrendingUp',
    color: 'cyan',
    gradient: 'linear-gradient(135deg, #06b6d4, #0ea5e9)',
    bgLight: '#ecfeff',
    bgDark: '#0c3547',
    lessons: [
      {
        id: 'inv-1',
        title: 'Why Invest? The Case for Growing Your Money',
        content: 'Saving alone isn\'t enough. Inflation averages 3% per year, meaning your money loses purchasing power over time. Investing is how you outpace inflation and build real wealth.\n\n**Historical Returns** (average annual):\n- Stock market (S&P 500): ~10% (before inflation)\n- Bonds: ~5%\n- Savings accounts: ~2-4% (currently higher)\n- Inflation: ~3%\n\n**The Power of Market Returns**:\n$500/month invested at 10% average return:\n- After 10 years: ~$102,000\n- After 20 years: ~$382,000\n- After 30 years: ~$1,130,000\n\nThe same $500/month in a savings account at 2% would be worth only $221,000 after 30 years. That\'s a $900,000 difference!\n\n**Common fears addressed**:\n- "The market is risky" — Over any 20-year period in history, the S&P 500 has never lost money\n- "I don\'t know enough" — Index funds let you invest in the entire market\n- "I don\'t have enough to start" — Many brokers have $0 minimums',
        keyTakeaways: ['Investing outpaces inflation; saving alone does not', 'Time in the market beats timing the market', 'You can start investing with very small amounts']
      },
      {
        id: 'inv-2',
        title: 'Asset Classes: Stocks, Bonds, and More',
        content: 'Understanding different asset classes helps you build a diversified portfolio.\n\n**Stocks (Equities)**: Ownership shares in companies\n- Highest long-term returns (~10% annually)\n- Most volatile in the short term\n- Types: Growth stocks, value stocks, dividend stocks\n\n**Bonds (Fixed Income)**: Loans to governments or corporations\n- Lower returns (~4-5% annually)\n- More stable than stocks\n- Types: Government bonds, corporate bonds, municipal bonds\n\n**Real Estate**: Property ownership\n- Potential for income (rent) and appreciation\n- Less liquid than stocks/bonds\n- REITs let you invest without buying property\n\n**Index Funds & ETFs**: Baskets of many stocks/bonds\n- Instant diversification\n- Very low fees (0.03-0.20% annually)\n- The most recommended investment for beginners\n\n**Alternative Investments**: Commodities, crypto, private equity\n- Higher risk, less regulated\n- Should be a small portion of portfolio (if any)\n\nThe general recommendation for beginners: Start with a diversified index fund that tracks the total stock market or S&P 500.',
        keyTakeaways: ['Stocks offer highest returns but most volatility', 'Index funds provide instant diversification at very low cost', 'Beginners should start simple with broad market index funds']
      },
      {
        id: 'inv-3',
        title: 'Retirement Accounts: 401(k), IRA, Roth',
        content: 'Retirement accounts offer massive tax advantages. Using them is one of the smartest financial moves you can make.\n\n**401(k) / 403(b)** (Employer-sponsored):\n- Contribution limit: $23,000/year (2024)\n- Employer match = FREE MONEY (always contribute enough to get full match)\n- Traditional: Tax deduction now, pay taxes in retirement\n- Roth 401(k): Pay taxes now, withdrawals tax-free in retirement\n\n**IRA (Individual Retirement Account)**:\n- Contribution limit: $7,000/year (2024)\n- Traditional IRA: Tax deduction now, taxed on withdrawal\n- Roth IRA: No deduction now, but ALL growth and withdrawals are tax-free\n- Roth IRA: Can withdraw contributions (not earnings) anytime without penalty\n\n**Priority Order for Retirement Saving**:\n1. 401(k) up to employer match (free money)\n2. Max out Roth IRA ($7,000)\n3. Max out remaining 401(k) ($23,000)\n4. Taxable brokerage account\n\n**Roth vs. Traditional**: If you expect to be in a higher tax bracket in retirement, choose Roth. If you\'re in a high bracket now and expect lower in retirement, choose Traditional. When in doubt, Roth is usually better for young people.',
        keyTakeaways: ['Always get your full employer 401(k) match — it\'s free money', 'Roth accounts grow tax-free and are ideal for young investors', 'The priority: employer match → Roth IRA → max 401(k)']
      },
      {
        id: 'inv-4',
        title: 'Building Your First Portfolio',
        content: 'Building a portfolio doesn\'t have to be complicated. Simple is often better.\n\n**The Three-Fund Portfolio** (popular and effective):\n1. U.S. Total Stock Market Index Fund (50-70%)\n2. International Stock Market Index Fund (15-30%)\n3. U.S. Bond Index Fund (10-30%)\n\n**Asset Allocation by Age** (rule of thumb):\n- Stocks percentage = 110 - your age\n- A 25-year-old: 85% stocks, 15% bonds\n- A 45-year-old: 65% stocks, 35% bonds\n\n**Getting Started Steps**:\n1. Open a brokerage account (Fidelity, Schwab, Vanguard)\n2. Choose your asset allocation based on age and risk tolerance\n3. Select low-cost index funds (look for expense ratios under 0.20%)\n4. Set up automatic monthly contributions\n5. Rebalance once per year\n\n**Common Beginner Mistakes**:\n- Trying to pick individual stocks\n- Checking portfolio daily and panic selling\n- Paying high fees (anything over 0.5% is too much)\n- Not diversifying (all eggs in one basket)\n- Waiting for the "right time" to invest\n\nTarget-date funds are another excellent option — they automatically adjust your allocation as you age.',
        keyTakeaways: ['A simple three-fund portfolio is effective for most investors', 'Keep fees low — look for expense ratios under 0.20%', 'Set up automatic contributions and avoid checking daily']
      }
    ]
  },
  {
    id: 'insurance-protection',
    title: 'Insurance & Protection',
    description: 'Understand the types of insurance you need, how to choose coverage, and protect your financial future.',
    icon: 'Umbrella',
    color: 'pink',
    gradient: 'linear-gradient(135deg, #ec4899, #f472b6)',
    bgLight: '#fdf2f8',
    bgDark: '#4a1942',
    lessons: [
      {
        id: 'ip-1',
        title: 'Why Insurance Matters',
        content: 'Insurance is a financial safety net that protects you from catastrophic losses. Without it, a single event can wipe out years of savings.\n\n**The Purpose of Insurance**:\nYou pay a small, predictable amount (premium) to transfer the risk of a large, unpredictable loss to an insurance company.\n\n**Types of Insurance Everyone Needs**:\n1. **Health Insurance**: A single hospital stay can cost $10,000-$100,000+\n2. **Auto Insurance**: Required by law; protects against accidents and liability\n3. **Renter\'s/Homeowner\'s Insurance**: Protects your belongings and provides liability coverage\n\n**Insurance You May Need**:\n- **Life Insurance**: Essential if anyone depends on your income\n- **Disability Insurance**: Protects your income if you can\'t work\n- **Umbrella Insurance**: Extra liability protection beyond other policies\n\n**Insurance You Usually Don\'t Need**:\n- Extended warranties on electronics\n- Credit card payment protection\n- Flight insurance\n- Identity theft insurance (if your bank offers monitoring)\n\nThe goal: Insure against catastrophic losses you can\'t afford, self-insure (save for) small losses you can handle.',
        keyTakeaways: ['Insurance protects against catastrophic financial losses', 'Health, auto, and renter\'s/homeowner\'s insurance are essential', 'Only insure what you can\'t afford to lose']
      },
      {
        id: 'ip-2',
        title: 'Health Insurance Decoded',
        content: 'Health insurance is complex but critical. Understanding key terms helps you choose the right plan.\n\n**Key Terms**:\n- **Premium**: Monthly cost of the plan\n- **Deductible**: Amount you pay before insurance kicks in\n- **Copay**: Fixed amount for a visit ($25 for doctor, $50 for specialist)\n- **Coinsurance**: Your percentage after deductible (e.g., you pay 20%)\n- **Out-of-Pocket Maximum**: Most you\'ll pay in a year — then insurance covers 100%\n\n**Plan Types**:\n- **HMO**: Lower cost, must use network doctors, need referrals\n- **PPO**: More flexibility, can see out-of-network doctors (costs more)\n- **HDHP + HSA**: High deductible but paired with tax-advantaged Health Savings Account\n\n**HSA (Health Savings Account)** — the "triple tax advantage":\n1. Contributions are tax-deductible\n2. Growth is tax-free\n3. Withdrawals for medical expenses are tax-free\n- 2024 limits: $4,150 individual, $8,300 family\n- Unused money rolls over forever and can be invested\n- After age 65, can withdraw for any purpose (taxed like traditional IRA)\n\nHSAs are considered one of the best tax-advantaged accounts available.',
        keyTakeaways: ['Understand premiums, deductibles, copays, and out-of-pocket maximums before choosing', 'HSAs offer triple tax advantages — contribute if you have an HDHP', 'The out-of-pocket maximum caps your annual medical spending']
      },
      {
        id: 'ip-3',
        title: 'Life and Disability Insurance',
        content: 'These insurance types protect your most valuable asset: your ability to earn income.\n\n**Life Insurance** — Do you need it?\n- Yes if: Anyone depends on your income (spouse, children, aging parents)\n- No if: You\'re single with no dependents and no co-signed debts\n\n**Types of Life Insurance**:\n- **Term Life**: Coverage for a set period (10, 20, 30 years). Affordable and straightforward.\n- **Whole Life**: Coverage for life with a cash value component. Much more expensive.\n- **Recommendation**: Term life is almost always the better choice. Buy term and invest the difference.\n\n**How Much Life Insurance?**:\n- Rule of thumb: 10-12x your annual income\n- Factor in: debts, childcare costs, future education costs, lost income years\n\n**Disability Insurance**:\n- 1 in 4 workers will become disabled before retirement\n- Short-term disability: Covers 3-6 months (often through employer)\n- Long-term disability: Covers years to decades\n- Aim for coverage of 60-70% of your income\n- Check if your employer offers group disability — it\'s usually cheaper',
        keyTakeaways: ['Get life insurance if anyone depends on your income', 'Term life insurance is simpler and much cheaper than whole life', 'Disability insurance protects your earning ability — don\'t overlook it']
      }
    ]
  },
  {
    id: 'taxes',
    title: 'Tax Essentials',
    description: 'Navigate the tax system with confidence — understand brackets, deductions, credits, and strategies to keep more of your money.',
    icon: 'Receipt',
    color: 'slate',
    gradient: 'linear-gradient(135deg, #64748b, #475569)',
    bgLight: '#f8fafc',
    bgDark: '#1e293b',
    lessons: [
      {
        id: 'tx-1',
        title: 'How Tax Brackets Actually Work',
        content: 'One of the biggest misconceptions in personal finance: many people think moving into a higher tax bracket means ALL their income is taxed at the higher rate. This is wrong.\n\n**Marginal Tax System** (2024 Single Filer):\n- 10%: $0 - $11,600\n- 12%: $11,601 - $47,150\n- 22%: $47,151 - $100,525\n- 24%: $100,526 - $191,950\n- 32%: $191,951 - $243,725\n- 35%: $243,726 - $609,350\n- 37%: Over $609,350\n\n**Example**: If you earn $60,000:\n- First $11,600 taxed at 10% = $1,160\n- Next $35,550 taxed at 12% = $4,266\n- Remaining $12,850 taxed at 22% = $2,827\n- **Total tax: $8,253 (effective rate: 13.8%)**\n\nYour marginal rate is 22%, but your effective rate is only 13.8%! You never "lose money" by earning more — only the additional dollars are taxed at the higher rate.\n\nThis is why it never makes sense to turn down a raise because of taxes.',
        keyTakeaways: ['Only income in each bracket is taxed at that bracket\'s rate', 'Your effective tax rate is always lower than your marginal rate', 'Earning more always means more take-home pay']
      },
      {
        id: 'tx-2',
        title: 'Deductions and Credits',
        content: 'Deductions and credits both reduce your tax bill, but they work very differently.\n\n**Tax Deductions** reduce your taxable income:\n- $1,000 deduction in the 22% bracket saves you $220\n- Standard Deduction (2024): $14,600 single, $29,200 married filing jointly\n- Itemize only if your deductions exceed the standard deduction\n\n**Common Itemized Deductions**:\n- Mortgage interest\n- State and local taxes (SALT) — capped at $10,000\n- Charitable donations\n- Medical expenses exceeding 7.5% of income\n\n**Tax Credits** directly reduce your tax bill dollar-for-dollar:\n- $1,000 credit saves you exactly $1,000\n- Much more valuable than deductions!\n\n**Important Tax Credits**:\n- **Earned Income Tax Credit (EITC)**: Up to $7,430 for low-to-moderate income\n- **Child Tax Credit**: Up to $2,000 per child\n- **American Opportunity Credit**: Up to $2,500 for college expenses\n- **Saver\'s Credit**: Up to $1,000 for retirement contributions (low income)\n- **Lifetime Learning Credit**: Up to $2,000 for education expenses\n\nAlways look for credits first — they\'re worth more than deductions.',
        keyTakeaways: ['Credits reduce your tax bill dollar-for-dollar; deductions reduce taxable income', 'Most people benefit more from the standard deduction than itemizing', 'The EITC can be worth thousands for qualifying families']
      },
      {
        id: 'tx-3',
        title: 'Tax-Advantaged Accounts and Strategies',
        content: 'Legal tax reduction strategies can save you thousands every year.\n\n**Tax-Advantaged Accounts**:\n- **401(k)/Traditional IRA**: Reduce taxable income now, pay taxes later\n- **Roth IRA/Roth 401(k)**: Pay taxes now, never pay taxes on growth\n- **HSA**: Triple tax benefit (deduction + tax-free growth + tax-free withdrawals)\n- **529 Plan**: Tax-free growth for education expenses\n- **FSA**: Pre-tax money for medical or dependent care expenses\n\n**Tax-Loss Harvesting**:\n- Sell investments at a loss to offset capital gains\n- Can deduct up to $3,000 in losses per year against regular income\n- Replace sold investments with similar (not identical) ones to maintain exposure\n\n**Year-End Tax Planning**:\n1. Max out retirement contributions\n2. Harvest tax losses if applicable\n3. Make charitable donations\n4. Prepay deductible expenses if itemizing\n5. Defer income to next year if possible (freelancers)\n\n**For Self-Employed**:\n- Deduct business expenses (home office, equipment, mileage)\n- SEP IRA allows up to $69,000 in retirement contributions (2024)\n- Pay quarterly estimated taxes to avoid penalties',
        keyTakeaways: ['Maximize tax-advantaged accounts before investing in taxable accounts', 'HSAs are the most tax-efficient account type available', 'Tax-loss harvesting can reduce your tax bill by offsetting gains']
      }
    ]
  },
  {
    id: 'homeownership',
    title: 'Homeownership',
    description: 'Navigate the path to homeownership — from saving for a down payment to understanding mortgages and building equity.',
    icon: 'Home',
    color: 'orange',
    gradient: 'linear-gradient(135deg, #f97316, #fb923c)',
    bgLight: '#fff7ed',
    bgDark: '#431a07',
    lessons: [
      {
        id: 'ho-1',
        title: 'Renting vs. Buying: Making the Right Choice',
        content: 'The decision to rent or buy depends on your personal situation — not just "building equity."\n\n**Advantages of Buying**:\n- Build equity over time\n- Fixed mortgage payments (with fixed-rate loan)\n- Tax deductions (mortgage interest, property taxes)\n- Freedom to customize your space\n- Potential appreciation\n\n**Advantages of Renting**:\n- Flexibility to move\n- No maintenance costs or surprise repairs\n- Lower upfront costs\n- No property tax or HOA fees\n- Investment of savings difference may outperform housing\n\n**The 5-Year Rule**: Generally, don\'t buy unless you plan to stay at least 5 years. Closing costs (2-5% of purchase price) and early mortgage payments (mostly interest) mean you need time to break even.\n\n**The Price-to-Rent Ratio**: Divide home price by annual rent. If the ratio is:\n- Under 15: Buying may be better\n- 15-20: Close — depends on your situation\n- Over 20: Renting is likely more economical\n\n**Buy when**: You have stable income, plan to stay 5+ years, have a down payment, and monthly costs fit your budget.\n**Rent when**: You value flexibility, are in a high-cost market, or aren\'t sure about your 5-year plans.',
        keyTakeaways: ['The 5-year rule: don\'t buy unless you plan to stay at least 5 years', 'Renting can be financially smarter in high-cost markets', 'Consider both financial and lifestyle factors in the decision']
      },
      {
        id: 'ho-2',
        title: 'Preparing to Buy: Down Payments and Pre-Approval',
        content: 'Buying a home requires significant preparation. Here\'s what you need to get ready.\n\n**Down Payment Options**:\n- **Conventional loan**: 5-20% down (avoid PMI at 20%)\n- **FHA loan**: 3.5% down (lower credit score OK)\n- **VA loan**: 0% down (veterans and active military)\n- **USDA loan**: 0% down (rural areas)\n- **First-time homebuyer programs**: Many states offer down payment assistance\n\n**Private Mortgage Insurance (PMI)**:\n- Required if down payment is less than 20%\n- Typically 0.5-1% of loan amount per year\n- Can be removed once you reach 20% equity\n\n**Getting Pre-Approved**:\n1. Check your credit score (aim for 620+ for FHA, 740+ for best rates)\n2. Gather documents: pay stubs, tax returns, bank statements\n3. Apply with 2-3 lenders to compare rates\n4. Pre-approval letter shows sellers you\'re serious\n\n**What Lenders Look At**:\n- Debt-to-income ratio (aim for under 36%)\n- Credit score and history\n- Employment stability (2+ years preferred)\n- Down payment and savings\n- Monthly income vs. proposed housing payment\n\n**The 28/36 Rule**: Housing costs shouldn\'t exceed 28% of gross income, and total debt shouldn\'t exceed 36%.',
        keyTakeaways: ['You don\'t always need 20% down — explore FHA, VA, and state programs', 'Get pre-approved before house shopping to know your budget', 'The 28/36 rule helps determine how much house you can afford']
      },
      {
        id: 'ho-3',
        title: 'Understanding Mortgages',
        content: 'A mortgage is likely the largest loan you\'ll ever take. Understanding the types and terms is critical.\n\n**Mortgage Types**:\n- **Fixed-Rate (30-year)**: Most popular. Predictable payments for the life of the loan.\n- **Fixed-Rate (15-year)**: Higher payments but much less total interest.\n- **Adjustable-Rate (ARM)**: Lower initial rate that adjusts after 5, 7, or 10 years.\n\n**30-Year vs. 15-Year Example** ($300,000 loan at comparable rates):\n- 30-year at 7%: $1,996/month, $418,527 total interest\n- 15-year at 6.5%: $2,613/month, $170,388 total interest\n- Savings with 15-year: $248,139 in interest!\n\n**What Your Payment Includes (PITI)**:\n- **Principal**: Paying down the loan balance\n- **Interest**: Cost of borrowing\n- **Taxes**: Property taxes (escrowed)\n- **Insurance**: Homeowner\'s insurance (escrowed)\n- Plus PMI if applicable\n\n**Mortgage Tips**:\n- Shop at least 3 lenders — rates vary significantly\n- Look at APR, not just the interest rate (APR includes fees)\n- Consider points: Pay upfront to lower your rate (worth it if staying 7+ years)\n- Avoid adjustable rates unless you plan to sell before the adjustment period\n- Extra payments toward principal can save tens of thousands in interest',
        keyTakeaways: ['Fixed-rate mortgages provide predictable payments; 15-year saves massive interest', 'Shop at least 3 lenders to find the best rate', 'Extra principal payments can save tens of thousands over the life of the loan']
      },
      {
        id: 'ho-4',
        title: 'The True Cost of Homeownership',
        content: 'The purchase price is just the beginning. Understanding total costs prevents financial surprises.\n\n**Upfront Costs**:\n- Down payment: 3.5-20% of purchase price\n- Closing costs: 2-5% of purchase price (average $10,000-$15,000)\n- Home inspection: $300-$500\n- Moving expenses: $1,000-$5,000+\n- Immediate repairs/updates: varies\n\n**Ongoing Monthly Costs Beyond Mortgage**:\n- Property taxes: 0.5-2.5% of home value annually\n- Homeowner\'s insurance: $1,000-$3,000+ annually\n- Maintenance: Budget 1-2% of home value annually\n- Utilities: Often higher than renting\n- HOA fees: $200-$500+/month if applicable\n- PMI: 0.5-1% annually if less than 20% down\n\n**The 1% Maintenance Rule**:\nBudget 1% of your home\'s value per year for maintenance. A $300,000 home = $3,000/year ($250/month). Older homes may need 2-3%.\n\n**Hidden Costs People Forget**:\n- Landscaping and yard maintenance\n- Appliance replacement (every 10-15 years)\n- Roof replacement ($5,000-$15,000 every 20-30 years)\n- HVAC replacement ($5,000-$10,000 every 15-20 years)\n- Higher insurance in flood/fire zones',
        keyTakeaways: ['Budget 1-2% of home value annually for maintenance', 'Closing costs add 2-5% on top of the purchase price', 'Total monthly cost includes taxes, insurance, maintenance, and PMI']
      }
    ]
  },
  {
    id: 'wealth-building',
    title: 'Wealth Building',
    description: 'Advanced strategies for long-term wealth creation — from passive income to estate planning and generational wealth.',
    icon: 'Gem',
    color: 'yellow',
    gradient: 'linear-gradient(135deg, #eab308, #a855f7)',
    bgLight: '#fefce8',
    bgDark: '#3d3006',
    lessons: [
      {
        id: 'wb-1',
        title: 'The Wealth-Building Formula',
        content: 'Building wealth isn\'t about getting rich quick. It\'s a systematic process with a simple formula:\n\n**Wealth = (Income - Expenses) × Returns × Time**\n\nEach variable matters:\n1. **Increase Income**: Career growth, skills development, side income\n2. **Decrease Expenses**: Not deprivation, but intentional spending\n3. **Maximize Returns**: Proper investing, tax optimization\n4. **Extend Time**: Start early, be patient, stay consistent\n\n**The Wealth Pyramid**:\n- Level 1: Financial stability (emergency fund, no high-interest debt)\n- Level 2: Financial security (retirement savings, adequate insurance)\n- Level 3: Financial freedom (investments generate enough passive income)\n- Level 4: Financial abundance (giving, legacy, generational wealth)\n\n**Net Worth Milestones**:\n- First $1,000 saved\n- First $10,000 net worth\n- First $100,000 (hardest milestone — then compounding accelerates)\n- First $500,000\n- First $1,000,000\n\nThe first $100,000 is the hardest. After that, compound growth does increasingly heavy lifting.',
        keyTakeaways: ['Wealth building is a formula: (Income - Expenses) × Returns × Time', 'The first $100,000 is the hardest — then compounding accelerates', 'Work on all four variables simultaneously for fastest results']
      },
      {
        id: 'wb-2',
        title: 'Multiple Income Streams',
        content: 'Wealthy people typically have 3-7 income streams. Diversifying income reduces risk and accelerates wealth building.\n\n**Types of Income**:\n1. **Earned Income**: Salary, wages, freelancing (trade time for money)\n2. **Business Income**: Profits from a business you own\n3. **Investment Income**: Dividends, interest, capital gains\n4. **Rental Income**: Real estate properties\n5. **Royalty Income**: Books, courses, patents, creative work\n6. **Side Hustle Income**: Gig work, consulting, selling products\n\n**Building Streams Progressively**:\n- Stage 1: Maximize earned income (career growth, negotiation)\n- Stage 2: Start a side hustle ($500-$2,000/month)\n- Stage 3: Invest consistently (dividend and growth investing)\n- Stage 4: Create or acquire passive income assets\n\n**Realistic Side Income Ideas**:\n- Freelancing your professional skills\n- Teaching/tutoring\n- Content creation\n- E-commerce\n- Real estate investment (REITs for accessibility)\n\n**The Key Shift**: Move from trading time for money to building assets that generate income while you sleep. This doesn\'t happen overnight — it\'s a multi-year journey.',
        keyTakeaways: ['Aim for multiple income streams to reduce risk', 'Start with maximizing your primary income, then add streams', 'The goal is building assets that generate income without your direct time']
      },
      {
        id: 'wb-3',
        title: 'Real Estate as a Wealth Builder',
        content: 'Real estate has created more millionaires than any other asset class. Here\'s how it builds wealth.\n\n**How Real Estate Builds Wealth (4 Ways)**:\n1. **Cash Flow**: Rental income exceeds expenses = monthly profit\n2. **Appreciation**: Properties tend to increase in value over time (3-5%/year historically)\n3. **Loan Paydown**: Tenants essentially pay off your mortgage\n4. **Tax Benefits**: Depreciation, deductions, 1031 exchanges\n\n**Getting Started in Real Estate**:\n- **House Hacking**: Buy a multi-unit property, live in one unit, rent the others. Your tenants cover your mortgage.\n- **REITs**: Real Estate Investment Trusts let you invest in real estate through the stock market with as little as $1.\n- **Rental Properties**: More hands-on but higher potential returns.\n- **Real Estate Crowdfunding**: Platforms like Fundrise offer accessible entry points.\n\n**Key Numbers for Rental Properties**:\n- **1% Rule**: Monthly rent should be at least 1% of purchase price\n- **Cap Rate**: Net operating income ÷ purchase price (aim for 6-10%)\n- **Cash-on-Cash Return**: Annual cash flow ÷ total cash invested\n\n**Risks**: Vacancies, maintenance costs, bad tenants, market downturns, illiquidity. Real estate is not passive — it requires management or paying a property manager.',
        keyTakeaways: ['Real estate builds wealth through cash flow, appreciation, loan paydown, and tax benefits', 'House hacking and REITs are accessible ways to start', 'Real estate requires active management — it\'s not truly passive']
      },
      {
        id: 'wb-4',
        title: 'Generational Wealth and Estate Planning',
        content: 'True wealth building includes planning for the next generation and protecting what you\'ve built.\n\n**Estate Planning Basics** (not just for the wealthy):\n- **Will**: Specifies how assets are distributed. Without one, the state decides.\n- **Trust**: Avoids probate, provides more control over distribution.\n- **Beneficiary Designations**: On retirement accounts, insurance — override your will!\n- **Power of Attorney**: Someone to make financial decisions if you\'re unable.\n- **Healthcare Directive**: Medical wishes if you can\'t communicate.\n\n**Building Generational Wealth**:\n1. **Financial education**: Teach children about money from a young age\n2. **529 Plans**: Fund education tax-free\n3. **Custodial accounts**: Start investing for children early\n4. **Life insurance**: Provides a tax-free inheritance\n5. **Real estate**: Appreciating assets to pass down\n6. **Family financial meetings**: Discuss money openly\n\n**The Wealth Transfer Gap**:\n- 70% of wealthy families lose their wealth by the second generation\n- 90% lose it by the third\n- The key differentiator: financial education, not just financial assets\n\n**Action Steps**:\n1. Create or update your will (online services make this affordable)\n2. Review beneficiary designations annually\n3. Have age-appropriate money conversations with children\n4. Consider a trust if your estate exceeds $1 million',
        keyTakeaways: ['Everyone needs a will — without one, the state decides', 'Financial education is more important than financial inheritance', '70% of wealthy families lose their wealth by the second generation']
      }
    ]
  }
];
