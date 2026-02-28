export const governmentPrograms = [
  {
    id: 'snap',
    name: 'Supplemental Nutrition Assistance Program (SNAP)',
    category: 'food',
    description:
      'SNAP provides monthly benefits to low-income individuals and families to purchase food. Benefits are loaded onto an Electronic Benefits Transfer (EBT) card that works like a debit card at authorized retailers. The program serves over 40 million Americans and is the largest federal nutrition assistance program.',
    eligibility:
      'Must meet income and resource limits; most able-bodied adults without dependents must meet work requirements.',
    incomeLimit: '130% FPL',
    website: 'https://www.fns.usda.gov/snap/supplemental-nutrition-assistance-program',
    phone: '1-800-221-5689',
  },
  {
    id: 'wic',
    name: 'Special Supplemental Nutrition Program for Women, Infants, and Children (WIC)',
    category: 'food',
    description:
      'WIC provides nutritious foods, nutrition education, breastfeeding support, and referrals to health and social services. The program serves pregnant, postpartum, and breastfeeding women, as well as infants and children up to age 5. WIC has been shown to improve birth outcomes and childhood nutrition.',
    eligibility:
      'Pregnant, postpartum, or breastfeeding women; infants and children under 5 who are at nutritional risk.',
    incomeLimit: '185% FPL',
    website: 'https://www.fns.usda.gov/wic',
    phone: '1-800-311-2229',
  },
  {
    id: 'eitc',
    name: 'Earned Income Tax Credit (EITC)',
    category: 'tax-credits',
    description:
      'The EITC is a refundable tax credit for low- to moderate-income working individuals and families. The credit amount depends on income, filing status, and number of qualifying children. Workers without children may also qualify for a smaller credit.',
    eligibility:
      'Must have earned income and meet adjusted gross income (AGI) thresholds based on filing status and number of children.',
    incomeLimit: null,
    website: 'https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit-eitc',
    phone: '1-800-829-1040',
  },
  {
    id: 'child-tax-credit',
    name: 'Child Tax Credit (CTC)',
    category: 'tax-credits',
    description:
      'The Child Tax Credit provides a tax credit for each qualifying child under age 17. A portion of the credit is refundable, meaning families can receive a refund even if they owe no federal income tax. The credit phases out at higher income levels.',
    eligibility:
      'Must have a qualifying child under age 17 with a valid Social Security number; income phase-out applies.',
    incomeLimit: null,
    website: 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit',
    phone: '1-800-829-1040',
  },
  {
    id: 'liheap',
    name: 'Low Income Home Energy Assistance Program (LIHEAP)',
    category: 'utilities',
    description:
      'LIHEAP helps low-income households with their home energy bills, energy crises, weatherization, and minor energy-related home repairs. The program provides both heating and cooling assistance depending on the season. Funding is distributed through state and tribal programs.',
    eligibility:
      'Low-income households, with priority given to elderly, disabled, and families with young children.',
    incomeLimit: '150% FPL',
    website: 'https://www.acf.hhs.gov/ocs/low-income-home-energy-assistance-program-liheap',
    phone: '1-866-674-6327',
  },
  {
    id: 'medicaid',
    name: 'Medicaid',
    category: 'healthcare',
    description:
      'Medicaid provides free or low-cost health coverage to millions of Americans, including eligible low-income adults, children, pregnant women, elderly adults, and people with disabilities. States administer the program within broad federal guidelines, so coverage and eligibility vary by state.',
    eligibility:
      'Low-income individuals and families; eligibility varies by state and may include expanded coverage under the ACA.',
    incomeLimit: '138% FPL',
    website: 'https://www.medicaid.gov/',
    phone: '1-877-267-2323',
  },
  {
    id: 'chip',
    name: "Children's Health Insurance Program (CHIP)",
    category: 'healthcare',
    description:
      'CHIP provides low-cost health coverage to children in families that earn too much to qualify for Medicaid but cannot afford private insurance. Coverage includes routine check-ups, immunizations, doctor visits, prescriptions, dental and vision care, and hospital care. Some states also cover pregnant women.',
    eligibility:
      'Uninsured children up to age 19 in families with incomes above Medicaid thresholds but below state-set CHIP limits.',
    incomeLimit: '200% FPL',
    website: 'https://www.medicaid.gov/chip/index.html',
    phone: '1-877-543-7669',
  },
  {
    id: 'section-8',
    name: 'Section 8 / Housing Choice Voucher Program',
    category: 'housing',
    description:
      'The Housing Choice Voucher Program assists very low-income families, the elderly, and the disabled in affording decent, safe housing in the private market. Participants choose their own housing, including single-family homes, townhouses, and apartments. The voucher covers the gap between 30% of household income and the actual rent.',
    eligibility:
      'Very low-income families (below 50% of area median income); 75% of vouchers must go to extremely low-income applicants.',
    incomeLimit: '50% AMI',
    website: 'https://www.hud.gov/topics/housing_choice_voucher_program_section_8',
    phone: '1-800-955-2232',
  },
  {
    id: 'fha-loans',
    name: 'FHA Loans',
    category: 'housing',
    description:
      'FHA loans are mortgages insured by the Federal Housing Administration, designed to help first-time homebuyers and those with lower credit scores achieve homeownership. They require lower down payments (as low as 3.5%) and more flexible qualification criteria than conventional loans. Borrowers must pay mortgage insurance premiums.',
    eligibility:
      'Must meet minimum credit score requirements, demonstrate steady employment, and use the home as a primary residence.',
    incomeLimit: null,
    website: 'https://www.hud.gov/buying/loans',
    phone: '1-800-225-5342',
  },
  {
    id: 'usda-rural-housing',
    name: 'USDA Rural Housing Loans',
    category: 'housing',
    description:
      'USDA Rural Development offers zero-down-payment mortgages to eligible rural and suburban homebuyers. The Single Family Housing Guaranteed Loan Program helps lenders provide loans to moderate-income borrowers. The Direct Loan Program assists low- and very-low-income applicants directly.',
    eligibility:
      'Must purchase a home in an eligible rural area; income must not exceed 115% of the area median income for guaranteed loans.',
    incomeLimit: '115% AMI',
    website: 'https://www.rd.usda.gov/programs-services/single-family-housing-programs',
    phone: null,
  },
  {
    id: 'va-home-loans',
    name: 'VA Home Loans',
    category: 'housing',
    description:
      'VA Home Loans help veterans, active-duty service members, and eligible surviving spouses become homeowners. The program offers competitive interest rates, no down payment requirement, and no private mortgage insurance. VA loans are provided by private lenders and guaranteed by the Department of Veterans Affairs.',
    eligibility:
      'Veterans, active-duty service members, National Guard/Reserve members, and certain surviving spouses with a Certificate of Eligibility.',
    incomeLimit: null,
    website: 'https://www.va.gov/housing-assistance/home-loans/',
    phone: '1-877-827-3702',
  },
  {
    id: 'pell-grants',
    name: 'Federal Pell Grants',
    category: 'education',
    description:
      'Pell Grants provide need-based financial aid to low-income undergraduate students to help pay for college. Unlike loans, Pell Grants do not have to be repaid. The maximum award amount is adjusted annually and depends on financial need, cost of attendance, and enrollment status.',
    eligibility:
      'Undergraduate students who demonstrate exceptional financial need and have not earned a bachelor\'s degree; must complete the FAFSA.',
    incomeLimit: null,
    website: 'https://studentaid.gov/understand-aid/types/grants/pell',
    phone: '1-800-433-3243',
  },
  {
    id: 'federal-work-study',
    name: 'Federal Work-Study Program',
    category: 'education',
    description:
      'Federal Work-Study provides part-time employment to undergraduate and graduate students with financial need, helping them earn money to pay for education expenses. Jobs are often related to the student\'s course of study and may be on-campus or with approved off-campus employers. The program encourages community service and civic engagement.',
    eligibility:
      'Students enrolled at participating schools who demonstrate financial need through the FAFSA.',
    incomeLimit: null,
    website: 'https://studentaid.gov/understand-aid/types/work-study',
    phone: '1-800-433-3243',
  },
  {
    id: 'fafsa',
    name: 'Free Application for Federal Student Aid (FAFSA)',
    category: 'education',
    description:
      'The FAFSA is the gateway to all federal student aid, including grants, work-study, and loans. Completing the FAFSA also qualifies students for most state and institutional financial aid. It determines your Expected Family Contribution and financial need for college funding.',
    eligibility:
      'U.S. citizens, permanent residents, or eligible non-citizens enrolled or accepted in an eligible degree or certificate program.',
    incomeLimit: null,
    website: 'https://studentaid.gov/h/apply-for-aid/fafsa',
    phone: '1-800-433-3243',
  },
  {
    id: 'head-start',
    name: 'Head Start / Early Head Start',
    category: 'childcare',
    description:
      'Head Start promotes school readiness for children ages 3 to 5 from low-income families through education, health, social, and other services. Early Head Start serves infants, toddlers, and pregnant women. Programs provide comprehensive child development services including early learning, health screenings, and family support.',
    eligibility:
      'Families with income below the federal poverty level; children in foster care, homeless families, and families receiving public assistance are automatically eligible.',
    incomeLimit: '100% FPL',
    website: 'https://www.acf.hhs.gov/ohs',
    phone: '1-866-763-6481',
  },
  {
    id: 'tanf',
    name: 'Temporary Assistance for Needy Families (TANF)',
    category: 'housing',
    description:
      'TANF provides temporary financial assistance and supportive services to low-income families with children. Benefits may include cash assistance, job preparation, work assistance, and childcare. The program has time limits and work requirements designed to encourage self-sufficiency.',
    eligibility:
      'Families with dependent children and very low income; must comply with work requirements and time limits that vary by state.',
    incomeLimit: null,
    website: 'https://www.acf.hhs.gov/ofa/programs/tanf',
    phone: null,
  },
  {
    id: 'lifeline',
    name: 'Lifeline Program (Phone/Internet)',
    category: 'utilities',
    description:
      'Lifeline provides a monthly discount on phone or internet service for qualifying low-income households. The program helps ensure that all Americans have access to affordable communications services. Eligible subscribers can receive up to $9.25 per month toward their phone or internet bill, with enhanced support on Tribal lands.',
    eligibility:
      'Household income at or below 135% FPL, or participation in certain federal assistance programs such as Medicaid, SNAP, or SSI.',
    incomeLimit: '135% FPL',
    website: 'https://www.lifelinesupport.org/',
    phone: '1-800-234-9473',
  },
  {
    id: 'weatherization',
    name: 'Weatherization Assistance Program (WAP)',
    category: 'utilities',
    description:
      'The Weatherization Assistance Program helps low-income families reduce their energy bills by making their homes more energy efficient. Services include insulation, air sealing, furnace repair or replacement, and other energy-saving improvements. The program reduces energy costs by an average of $283 per year per household.',
    eligibility:
      'Low-income households, with priority for elderly, disabled, and families with children; may qualify automatically if receiving TANF or SSI.',
    incomeLimit: '200% FPL',
    website: 'https://www.energy.gov/scep/wap/weatherization-assistance-program',
    phone: null,
  },
];

export const communityResources = [
  {
    id: 'national-urban-league',
    name: 'National Urban League',
    targetCommunity: 'african-american',
    category: 'financial-education',
    description:
      'The National Urban League is a historic civil rights organization dedicated to economic empowerment, education, and social justice for African Americans and other underserved communities. Their financial empowerment centers provide free one-on-one financial counseling, coaching, and workshops. They help with budgeting, credit building, debt reduction, and homeownership preparation.',
    website: 'https://nul.org/',
  },
  {
    id: 'operation-hope',
    name: 'Operation HOPE',
    targetCommunity: 'african-american',
    category: 'financial-education',
    description:
      'Operation HOPE is the largest nonprofit financial literacy organization in the United States, with a focus on serving underserved communities. They provide financial coaching, small business development, and homeownership readiness programs. Their HOPE Inside model embeds financial coaches in bank branches, community centers, and workplaces.',
    website: 'https://operationhope.org/',
  },
  {
    id: 'hbcu-alumni-networks',
    name: 'HBCU Alumni Financial Networks / Thurgood Marshall College Fund',
    targetCommunity: 'african-american',
    category: 'education',
    description:
      'The Thurgood Marshall College Fund supports students attending Historically Black Colleges and Universities with scholarships, career development, and financial education programs. HBCU alumni networks across the country provide mentorship, professional connections, and financial guidance to current students and recent graduates. These networks play a critical role in building generational wealth within the African American community.',
    website: 'https://www.tmcf.org/',
  },
  {
    id: 'naacp-economic',
    name: 'NAACP Economic Department',
    targetCommunity: 'african-american',
    category: 'employment',
    description:
      'The NAACP Economic Department works to eliminate racial disparities in economic opportunity and wealth building. They advocate for fair lending practices, equitable employment, and financial inclusion for African Americans. Their local branches offer economic empowerment workshops and connect community members with financial resources.',
    website: 'https://naacp.org/know-issues/economic-opportunity',
  },
  {
    id: 'ushcc',
    name: 'United States Hispanic Chamber of Commerce (USHCC)',
    targetCommunity: 'hispanic-latino',
    category: 'business',
    description:
      'The USHCC advocates for and supports Hispanic-owned businesses across the United States, representing over 5 million Hispanic businesses. They provide access to capital, business education, corporate partnerships, and networking opportunities. Their programs include the USHCC Foundation which offers scholarships and entrepreneurship training.',
    website: 'https://www.ushcc.com/',
  },
  {
    id: 'nclr-unidosus',
    name: 'UnidosUS (formerly NCLR)',
    targetCommunity: 'hispanic-latino',
    category: 'financial-education',
    description:
      'UnidosUS is the largest national Hispanic civil rights and advocacy organization in the United States. Their economic empowerment programs include financial coaching, homeownership counseling, and small business development for Latino families. They operate a network of community-based affiliates providing direct services across the country.',
    website: 'https://www.unidosus.org/',
  },
  {
    id: 'hacu',
    name: 'Hispanic Association of Colleges and Universities (HACU)',
    targetCommunity: 'hispanic-latino',
    category: 'education',
    description:
      'HACU represents more than 500 colleges and universities in the United States, Latin America, Spain, and Portugal, championing Hispanic success in higher education. They provide scholarships, internships, and professional development opportunities for Hispanic students. Their programs help reduce financial barriers to education for Latino communities.',
    website: 'https://www.hacu.net/',
  },
  {
    id: 'national-capacd',
    name: 'National Coalition for Asian Pacific American Community Development (National CAPACD)',
    targetCommunity: 'asian-american',
    category: 'housing',
    description:
      'National CAPACD is a coalition of community-based organizations focused on the housing, economic development, and community needs of Asian Americans and Pacific Islanders. They provide culturally and linguistically appropriate financial services including homebuyer education, small business support, and anti-poverty programs. Their network spans organizations serving diverse AAPI communities nationwide.',
    website: 'https://www.nationalcapacd.org/',
  },
  {
    id: 'aapidata',
    name: 'AAPI Data / Asian Americans Advancing Justice',
    targetCommunity: 'asian-american',
    category: 'financial-education',
    description:
      'Asian Americans Advancing Justice provides direct legal services, community education, and policy advocacy for Asian American, Native Hawaiian, and Pacific Islander communities. Their programs include multilingual financial literacy education, workforce development, and benefits access assistance. They help community members navigate financial systems that may be unfamiliar due to language or cultural barriers.',
    website: 'https://www.advancingjustice-aajc.org/',
  },
  {
    id: 'ncai',
    name: 'National Congress of American Indians (NCAI)',
    targetCommunity: 'native-american',
    category: 'financial-education',
    description:
      'NCAI is the oldest and largest national organization representing American Indian and Alaska Native tribal governments. They advocate for policies that support economic development, financial empowerment, and sovereignty for Native communities. Their initiatives address unique financial challenges facing tribal nations, including access to banking, credit, and capital.',
    website: 'https://www.ncai.org/',
  },
  {
    id: 'tribal-economic-dev',
    name: 'Office of Indian Economic Development (OIED)',
    targetCommunity: 'native-american',
    category: 'business',
    description:
      'The Office of Indian Economic Development within the Bureau of Indian Affairs supports economic growth in tribal communities through business development, loan programs, and technical assistance. Their Indian Loan Guarantee Program helps Native American individuals and tribes obtain financing for business development. They also manage the Native American Business Development Institute grants program.',
    website: 'https://www.bia.gov/service/economic-development',
  },
  {
    id: 'native-cdfi',
    name: 'Native CDFIs / First Nations Oweesta Corporation',
    targetCommunity: 'native-american',
    category: 'financial-education',
    description:
      'The First Nations Oweesta Corporation provides training, technical assistance, and investments to Native Community Development Financial Institutions (CDFIs). Native CDFIs offer culturally appropriate financial services including loans, financial education, and asset-building programs in Native communities. They serve as a critical bridge for tribal members who may lack access to mainstream financial institutions.',
    website: 'https://www.oweesta.org/',
  },
  {
    id: 'veterans-financial-coalition',
    name: 'Veterans Financial Coalition',
    targetCommunity: 'veterans',
    category: 'financial-education',
    description:
      'The Veterans Financial Coalition is a group of nonprofits and financial institutions dedicated to improving financial readiness and literacy for service members and veterans. They provide free financial counseling, debt management, and transition planning for military families. Their resources address unique financial challenges of military life including deployment, relocation, and civilian transition.',
    website: 'https://www.saveandinvest.org/military',
  },
  {
    id: 'sba-vboc',
    name: 'SBA Veterans Business Outreach Centers (VBOC)',
    targetCommunity: 'veterans',
    category: 'business',
    description:
      'SBA Veterans Business Outreach Centers provide entrepreneurial training, counseling, and resource referrals to transitioning service members, veterans, and military spouses interested in starting or growing a business. The program offers concept assessments, business plan preparation, mentorship, and access to SBA lending programs. There are over 20 VBOC locations across the country.',
    website: 'https://www.sba.gov/local-assistance/resource-partners/veterans-business-outreach-center-vboc-program',
  },
  {
    id: 'able-accounts',
    name: 'ABLE National Resource Center',
    targetCommunity: 'disabilities',
    category: 'financial-education',
    description:
      'ABLE (Achieving a Better Life Experience) accounts allow individuals with disabilities to save and invest money without losing eligibility for public benefits like SSI and Medicaid. Account holders can save up to $100,000 without affecting SSI benefits, and funds can be used for disability-related expenses including education, housing, transportation, and healthcare. The ABLE National Resource Center helps individuals find and enroll in their state\'s ABLE program.',
    website: 'https://www.ablenrc.org/',
  },
  {
    id: 'ndrn',
    name: 'National Disability Rights Network (NDRN)',
    targetCommunity: 'disabilities',
    category: 'legal',
    description:
      'NDRN is the largest provider of legally based advocacy services to people with disabilities in the United States. Their network of Protection and Advocacy agencies and Client Assistance Programs provides legal representation, advocacy, and referral services in every state. They address financial exploitation, benefits access, employment discrimination, and housing rights for people with disabilities.',
    website: 'https://www.ndrn.org/',
  },
  {
    id: 'immigration-legal-aid',
    name: 'National Immigration Law Center (NILC)',
    targetCommunity: 'immigrants',
    category: 'legal',
    description:
      'The National Immigration Law Center is a leading organization defending and advancing the rights of low-income immigrants in the United States. They provide guidance on immigrant eligibility for public benefits, tax credits, and financial assistance programs. Their resources help immigrants understand their financial rights and access programs they qualify for regardless of immigration status.',
    website: 'https://www.nilc.org/',
  },
  {
    id: 'immigration-financial-access',
    name: 'Mission Asset Fund (MAF)',
    targetCommunity: 'immigrants',
    category: 'financial-education',
    description:
      'The Mission Asset Fund is a nonprofit that creates fair financial products and services for hard-working families, with a focus on immigrant and low-income communities. Their Lending Circles program helps participants build credit through zero-interest social loans. They also provide assistance with DACA fees, citizenship application costs, and other financial barriers immigrants face.',
    website: 'https://www.missionassetfund.org/',
  },
  {
    id: 'lgbtq-financial',
    name: 'National LGBT Chamber of Commerce (NGLCC)',
    targetCommunity: 'lgbtq',
    category: 'business',
    description:
      'The NGLCC is the business voice of the LGBTQ+ community, certifying LGBT-owned businesses and connecting them with corporate partners, government procurement opportunities, and resources. They provide entrepreneurship training, supplier diversity programs, and business development support. Their certification program opens doors to billions of dollars in corporate and government contracts.',
    website: 'https://www.nglcc.org/',
  },
  {
    id: 'sage-lgbtq-elder',
    name: 'SAGE (Services and Advocacy for LGBTQ+ Elders)',
    targetCommunity: 'lgbtq',
    category: 'financial-education',
    description:
      'SAGE is the country\'s largest and oldest organization dedicated to improving the lives of LGBTQ+ older adults. They provide financial planning resources, benefits counseling, and housing assistance tailored to the unique needs of LGBTQ+ seniors. Their programs address the disproportionate rates of poverty and isolation experienced by LGBTQ+ elders.',
    website: 'https://www.sageusa.org/',
  },
  {
    id: 'score',
    name: 'SCORE (Service Corps of Retired Executives)',
    targetCommunity: 'all',
    category: 'business',
    description:
      'SCORE is a nonprofit network of over 10,000 volunteer business mentors who provide free mentoring, workshops, and educational resources to aspiring and existing small business owners. Their mentors have real-world experience in a wide range of industries and business functions. SCORE has helped more than 11 million entrepreneurs start or grow their businesses since 1964.',
    website: 'https://www.score.org/',
  },
  {
    id: 'junior-achievement',
    name: 'Junior Achievement USA',
    targetCommunity: 'all',
    category: 'financial-education',
    description:
      'Junior Achievement is the nation\'s largest organization dedicated to giving young people hands-on experiences in financial literacy, work readiness, and entrepreneurship. Their programs reach millions of students annually through volunteer-delivered K-12 curriculum in schools and after-school programs. JA programs prepare young people to manage their money, plan for their economic future, and make smart financial and career decisions.',
    website: 'https://jausa.ja.org/',
  },
  {
    id: 'mymoney-gov',
    name: 'MyMoney.gov',
    targetCommunity: 'all',
    category: 'financial-education',
    description:
      'MyMoney.gov is the U.S. government\'s dedicated website for financial literacy education, managed by the Federal Financial Literacy and Education Commission. It provides free tools, resources, and information organized around five key principles: earn, save and invest, protect, spend, and borrow. The site consolidates financial education resources from over 20 federal agencies.',
    website: 'https://www.mymoney.gov/',
  },
  {
    id: 'nefe',
    name: 'National Endowment for Financial Education (NEFE)',
    targetCommunity: 'all',
    category: 'financial-education',
    description:
      'NEFE is an independent nonprofit foundation dedicated to inspiring empowered financial decision-making through research, innovation, and education. They fund research and provide free, unbiased financial education resources to individuals and organizations. Their programs include the High School Financial Planning Program used in schools nationwide and personal finance resources for all life stages.',
    website: 'https://www.nefe.org/',
  },
  {
    id: 'fpa-pro-bono',
    name: 'Financial Planning Association (FPA) Pro Bono Program',
    targetCommunity: 'all',
    category: 'financial-education',
    description:
      'The FPA Pro Bono Program connects individuals who need financial guidance but cannot afford a financial planner with CFP professionals who volunteer their time. Volunteers help with budgeting, debt management, retirement planning, and other financial topics at no cost. The program serves military families, disaster survivors, domestic violence victims, and other underserved populations.',
    website: 'https://www.financialplanningassociation.org/advocacy/pro-bono',
  },
  {
    id: 'consumer-financial-protection',
    name: 'Consumer Financial Protection Bureau (CFPB)',
    targetCommunity: 'all',
    category: 'financial-education',
    description:
      'The CFPB is a federal agency that provides free financial education tools, resources, and complaint resolution services for consumers. Their resources include guides on mortgages, student loans, credit cards, and debt collection, with many materials available in multiple languages. They also enforce consumer financial protection laws and accept complaints against financial companies.',
    website: 'https://www.consumerfinance.gov/',
  },
  {
    id: 'aarp-financial',
    name: 'AARP Money Resources',
    targetCommunity: 'all',
    category: 'financial-education',
    description:
      'AARP provides extensive financial education resources focused on adults over 50, including retirement planning, Social Security optimization, and fraud prevention. Their Money Map tool offers free one-on-one sessions with financial counselors to create personalized action plans. AARP also advocates for policies that protect consumers and expand access to retirement savings.',
    website: 'https://www.aarp.org/money/',
  },
  {
    id: 'goodwill-financial',
    name: 'Goodwill Financial Opportunity Centers',
    targetCommunity: 'all',
    category: 'employment',
    description:
      'Goodwill\'s Financial Opportunity Centers integrate employment, financial education, and income support services into a single location. They provide one-on-one financial coaching, job training, and benefits screening to help individuals build financial stability. The centers serve anyone in need of employment and financial assistance, regardless of background.',
    website: 'https://www.goodwill.org/',
  },
];

export const statePrograms = [
  {
    id: 'ca-calhfa',
    name: 'CalHFA First-Time Homebuyer Programs',
    states: ['CA'],
    category: 'homebuyer',
    description:
      'The California Housing Finance Agency offers several first-time homebuyer programs including down payment assistance, below-market interest rates, and forgivable second loans. Programs like MyHome Assistance provide deferred-payment junior loans up to 3.5% of the purchase price. CalHFA serves low-to-moderate income buyers purchasing a primary residence in California.',
  },
  {
    id: 'ny-sonyma',
    name: 'SONYMA (State of New York Mortgage Agency) Programs',
    states: ['NY'],
    category: 'homebuyer',
    description:
      'SONYMA provides low-interest mortgages and down payment assistance to first-time homebuyers in New York State. Their Achieving the Dream program offers rates below conventional market levels with down payments as low as 3%. The Down Payment Assistance Loan provides up to $15,000 as a forgivable loan for eligible buyers.',
  },
  {
    id: 'tx-tdhca',
    name: 'Texas Department of Housing and Community Affairs Homebuyer Programs',
    states: ['TX'],
    category: 'homebuyer',
    description:
      'The TDHCA offers the My First Texas Home program with competitive interest rates and down payment and closing cost assistance up to 5% of the loan amount. The My Choice Texas Home program extends similar benefits to repeat buyers. Both programs are available through participating lenders statewide.',
  },
  {
    id: 'fl-ship',
    name: 'Florida State Housing Initiatives Partnership (SHIP)',
    states: ['FL'],
    category: 'homebuyer',
    description:
      'Florida\'s SHIP program provides funds to local governments to create affordable housing partnerships. Benefits include down payment and closing cost assistance, home rehabilitation, and emergency repairs. Each county administers its own program with locally determined income limits and assistance amounts.',
  },
  {
    id: 'il-ihda',
    name: 'Illinois Housing Development Authority (IHDA) Programs',
    states: ['IL'],
    category: 'homebuyer',
    description:
      'IHDA offers multiple homebuyer assistance programs including IHDAccess Forgivable for up to $6,000 in forgivable down payment assistance and IHDAccess Deferred for up to 5% deferred assistance. The Opening Doors program provides up to $6,000 for down payment and closing costs. Programs serve first-time and repeat buyers with income limits based on area median income.',
  },
  {
    id: '529-state-deductions',
    name: 'State 529 College Savings Plan Tax Deductions',
    states: ['ALL'],
    category: 'education',
    description:
      'Over 30 states offer tax deductions or credits for contributions to their state 529 college savings plans. Benefit amounts vary significantly by state, from unlimited deductions in states like Pennsylvania to capped amounts in others. Some states offer deductions for contributions to any state\'s 529 plan, while others restrict the benefit to their own plan.',
  },
  {
    id: 'state-eitc',
    name: 'State Earned Income Tax Credit (State EITC)',
    states: ['CA', 'CO', 'CT', 'DC', 'DE', 'HI', 'IL', 'IN', 'IA', 'KS', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MT', 'NE', 'NJ', 'NM', 'NY', 'OH', 'OK', 'OR', 'RI', 'SC', 'VT', 'VA', 'WA', 'WI'],
    category: 'tax-credit',
    description:
      'Approximately 30 states and the District of Columbia offer their own earned income tax credits that supplement the federal EITC. State credits typically range from 3% to 85% of the federal credit amount. Some state EITCs are refundable, meaning eligible taxpayers receive a payment even if they owe no state income tax.',
  },
  {
    id: 'ida-programs',
    name: 'Individual Development Account (IDA) Programs',
    states: ['ALL'],
    category: 'savings',
    description:
      'Individual Development Accounts are matched savings accounts that help low-income individuals save for specific goals such as homeownership, education, or starting a business. For every dollar saved, participants receive a match of $1 to $8 depending on the program. IDAs are offered through community organizations, often with financial education requirements, and are funded by a combination of federal, state, and private sources.',
  },
  {
    id: 'property-tax-relief',
    name: 'State Property Tax Relief / Circuit Breaker Programs',
    states: ['ALL'],
    category: 'tax-credit',
    description:
      'Most states offer some form of property tax relief for eligible homeowners, including senior citizens, disabled individuals, veterans, and low-income households. Circuit breaker programs limit property taxes to a percentage of household income and provide rebates for amounts exceeding that threshold. Programs vary widely by state and may include exemptions, deferrals, credits, or direct rebates.',
  },
  {
    id: 'ca-caleitc',
    name: 'California Earned Income Tax Credit (CalEITC) and Young Child Tax Credit',
    states: ['CA'],
    category: 'tax-credit',
    description:
      'California offers its own state EITC for workers earning up to $30,000 with credits up to $3,529 for families. The additional Young Child Tax Credit provides up to $1,117 for families with children under age 6. Both credits are available regardless of immigration status if the filer has an Individual Taxpayer Identification Number (ITIN).',
  },
  {
    id: 'ny-star',
    name: 'New York STAR (School Tax Relief) Program',
    states: ['NY'],
    category: 'tax-credit',
    description:
      'New York\'s STAR program provides property tax relief to eligible homeowners through a reduction in school property taxes. Basic STAR is available to homeowners with incomes up to $500,000, while Enhanced STAR provides a larger benefit for seniors aged 65 and older meeting income limits. The program has been transitioning from an exemption to a credit, with new applicants receiving a STAR credit check.',
  },
  {
    id: 'state-energy-assistance',
    name: 'State-Level Energy Assistance Supplements',
    states: ['ALL'],
    category: 'assistance',
    description:
      'Many states supplement the federal LIHEAP program with additional state-funded energy assistance. Programs may include percentage-of-income payment plans, utility rate discounts, arrearage forgiveness, and emergency heating fuel assistance. Some states have established dedicated funds through utility surcharges or settlement agreements to provide year-round energy assistance.',
  },
  {
    id: 'oh-hero',
    name: 'Ohio Housing Finance Agency (OHFA) Homebuyer Programs',
    states: ['OH'],
    category: 'homebuyer',
    description:
      'OHFA offers the Your Choice Down Payment Assistance program providing 2.5% or 5% of the home purchase price as down payment and closing cost assistance. The Ohio Heroes program extends special rates to veterans, active military, teachers, and first responders. OHFA also offers a mortgage tax credit that allows borrowers to claim a federal tax credit of up to 40% of their mortgage interest.',
  },
  {
    id: 'pa-phfa',
    name: 'Pennsylvania Housing Finance Agency (PHFA) Programs',
    states: ['PA'],
    category: 'homebuyer',
    description:
      'PHFA offers the Keystone Home Loan program with competitive rates and the HFA Preferred program with reduced mortgage insurance. Down payment and closing cost assistance is available up to $10,000 for eligible buyers. The Keystone Advantage Assistance Loan provides a second loan for down payment assistance that is repaid over 10 years at 0% interest.',
  },
  {
    id: 'state-child-savings',
    name: 'Children\'s Savings Account (CSA) Programs',
    states: ['CA', 'CT', 'IL', 'IN', 'ME', 'MA', 'MI', 'NV', 'PA', 'RI', 'VT', 'WA'],
    category: 'savings',
    description:
      'Several states and cities have established Children\'s Savings Account programs that automatically open savings or investment accounts for children at birth or school enrollment. Initial seed deposits range from $50 to $1,000, with additional incentive deposits for savings milestones. These programs aim to build college savings and create a savings mindset from an early age.',
  },
  {
    id: 'state-financial-ed-mandate',
    name: 'State Financial Literacy Education Requirements',
    states: ['AL', 'FL', 'GA', 'IA', 'MI', 'MS', 'MO', 'NE', 'NH', 'NC', 'OH', 'RI', 'SC', 'TN', 'UT', 'VA'],
    category: 'education',
    description:
      'A growing number of states now require personal finance or financial literacy education as part of high school graduation requirements. These mandates ensure that students learn budgeting, saving, investing, credit management, and other essential financial skills before adulthood. Studies show that states with financial education requirements have lower default rates and higher credit scores among young adults.',
  },
  {
    id: 'ga-dream',
    name: 'Georgia Dream Homeownership Program',
    states: ['GA'],
    category: 'homebuyer',
    description:
      'The Georgia Dream program offers affordable mortgages with down payment assistance up to $10,000 for eligible first-time homebuyers. Additional assistance of $2,500 is available for active military, educators, healthcare workers, and public safety officers. The program also includes homebuyer education requirements to ensure long-term success.',
  },
];
