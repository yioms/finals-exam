/* Technopreneurship 1 (TECHNO1) | Source folder: TECHNO */
SM.addSubject({
  id: 'tp',
  code: 'TECHNO1',
  title: 'Technopreneurship',
  short: 'Technopreneurship',
  folder: 'TECHNO',
  color: 'amber',
  icon: 'rocket',
  files: {
    f1: { name: 'CHAPTER6.pptx', kind: 'slide', pages: 24 },
    f2: { name: 'CHAPTER7.pptx', kind: 'slide', pages: 23 },
    f3: { name: 'Intellectual_Property_Rights_Lesson (1).pdf', kind: 'page', pages: 34 },
    f4: { name: 'laws in IT Philppines.pdf', kind: 'page', pages: 19 }
  },
  description: 'Technopreneurship 1 (Lecturer: Milardo T. De Guzman): funding and financial strategies, marketing and branding for tech start-ups, intellectual property rights, and legal/ethical issues and Philippine IT laws.'
});

SM.addLesson('tp', {
  id: 'tp1', n: 'Week 5', title: 'Funding and Financial Strategies for Tech Entrepreneurs',
  ref: { f: 'f1', p: '1-24' },
  obj: ['Compare bootstrapping and external investment, including pros and cons.', 'Describe types of crowdfunding and their benefits for startups.', 'Identify alternative funding sources like grants and revenue-based financing.', 'Evaluate the risks and rewards of equity vs. debt financing.'],
  summary: 'Tech entrepreneurs choose between bootstrapping (self-funding: full ownership but slower growth and higher personal risk) and seeking investment (angel investors, venture capitalists, crowdfunding, grants: faster growth but loss of equity and pressure for returns). Angel investors are high-net-worth individuals investing personal funds early; VCs are firms investing larger amounts in later stages and expecting high returns and an exit. Crowdfunding collects small amounts from many people online. Alternative sources include grants, revenue-based financing, corporate partnerships and business loans. Strategic financial planning keeps a startup stable and growing.',
  quick: [
    'Bootstrapping = self-funding using personal savings, early revenue or reinvested profits; founders keep full ownership and control.',
    'Seeking investment = raising capital from angel investors, VCs, crowdfunding or grants; faster growth but giving up equity/decision-making power.',
    'Bootstrapping advantages: full ownership & control, no investor pressure, financial discipline, greater long-term gains.',
    'Bootstrapping challenges: limited growth speed, higher financial risk, difficulties in hiring and expansion.',
    'Investment advantages: faster growth & scaling, access to expertise & networks, less financial risk for founders, competitive advantage.',
    'Investment challenges: loss of equity & control, pressure for high returns, time-consuming fundraising.',
    'Angel investor = high-net-worth individual; invests own money in early-stage (pre-seed/seed) startups; smaller amounts; flexible; mentorship.',
    'Venture capital = firms managing large funds; later stages (Seed, Series A, B, C); larger amounts; expect high returns and an exit (IPO or acquisition) in 5–10 years.',
    'Attracting investors: business plan & pitch deck, product-market fit, scalable business model, networking, due diligence readiness.',
    'Crowdfunding = small amounts from a large number of people via online platforms.',
    'Choose: crowdfunding (validate demand), grants (research-heavy, non-dilutive), revenue-based financing (consistent revenue), corporate partnerships (B2B), business loans (strong financials, no dilution).'
  ],
  misc: [
    'Bootstrapping does NOT mean zero risk — the founders\' personal savings are at risk.',
    'Angel investors use their OWN money; VCs manage a fund.',
    'Reward-based and donation crowdfunding are non-dilutive (no equity given up).',
    'Venture capital usually comes in LATER stages than angel investment.'
  ],
  subs: [
    {
      id: 'tp1-1', title: 'Bootstrapping vs. Seeking Investment', ref: { f: 'f1', p: '2-4' }, pri: ['definition', 'comparison'],
      blocks: [
        { t: 'p', x: 'One of the most important decisions tech entrepreneurs face is whether to bootstrap their startup or seek external investment. Both approaches have their own advantages and risks, and the choice depends on factors such as financial resources, business model, growth potential, and long-term goals.' },
        { t: 'list', title: 'Factors that affect the choice between bootstrapping and seeking investment', items: ['Financial resources', 'Business model', 'Growth potential', 'Long-term goals'] },
        { t: 'def', term: 'Bootstrapping', def: 'Self-funding a startup using personal savings, early revenue, or reinvesting profits instead of relying on outside investors. This method allows founders to retain full ownership and control but may limit how quickly the startup can scale.', simple: 'Growing the business with your own money and earnings.', grp: 'fund' },
        { t: 'def', term: 'Seeking Investment', def: 'Raising capital from angel investors, venture capitalists (VCs), crowdfunding, or grants. While external funding provides the resources needed for rapid growth, it often requires giving up equity and decision-making power.', simple: 'Getting outside money in exchange for part of the company or other terms.', grp: 'fund' }
      ]
    },
    {
      id: 'tp1-2', title: 'Bootstrapping: Advantages and Challenges', ref: { f: 'f1', p: '5-6' }, pri: ['enumeration', 'exam'],
      blocks: [
        { t: 'p', x: 'Bootstrapping is when entrepreneurs build and grow their startup using their own financial resources rather than external funding. This can include personal savings, revenue from early sales, loans from family and friends, or reinvested profits.' },
        { t: 'list', title: 'Sources used in bootstrapping', items: ['Personal savings', 'Revenue from early sales', 'Loans from family and friends', 'Reinvested profits'] },
        { t: 'list', title: 'Advantages of Bootstrapping', items: ['Full Ownership & Control – Founders retain 100% equity, allowing them to make independent business decisions.', 'No Investor Pressure – No pressure to scale prematurely or meet unrealistic growth expectations.', 'Encourages Financial Discipline – Must prioritize profitability and efficiency, reducing unnecessary spending.', 'Greater Long-Term Gains – If the startup succeeds, founders enjoy higher financial rewards without sharing profits with investors.'], keys: ['Full Ownership & Control', 'No Investor Pressure', 'Encourages Financial Discipline', 'Greater Long-Term Gains'] },
        { t: 'list', title: 'Challenges of Bootstrapping', items: ['Limited Growth Speed – Without external funding, scaling may be slower, limiting the ability to compete.', 'Higher Financial Risk – Entrepreneurs risk their personal savings, increasing financial pressure.', 'Difficulties in Hiring and Expansion – Without investor backing, hiring top talent and expanding into new markets can be challenging.'], keys: ['Limited Growth Speed', 'Higher Financial Risk', 'Difficulties in Hiring and Expansion'] }
      ]
    },
    {
      id: 'tp1-3', title: 'Seeking Investment: Advantages and Challenges', ref: { f: 'f1', p: '7-8' }, pri: ['enumeration', 'exam'],
      blocks: [
        { t: 'p', x: 'Seeking investment involves raising external capital from sources such as angel investors, venture capitalists, crowdfunding, or government grants. This approach provides financial resources to accelerate growth and scale operations.' },
        { t: 'list', title: 'Advantages of Seeking Investment', items: ['Faster Growth & Scaling – Startups can expand quickly, develop new products, and enter new markets.', 'Access to Expertise & Networks – Investors often provide mentorship, industry connections, and strategic guidance.', 'Less Financial Risk for Founders – Founders use investor capital instead of risking personal savings.', 'Competitive Advantage – Well-funded startups can outcompete smaller players by hiring top talent, increasing marketing efforts, and improving technology.'], keys: ['Faster Growth & Scaling', 'Access to Expertise & Networks', 'Less Financial Risk for Founders', 'Competitive Advantage'] },
        { t: 'list', title: 'Challenges of Seeking Investment', items: ['Loss of Equity & Control – Founders must give up shares of ownership, reducing their control over decisions.', 'Pressure for High Returns – Investors expect rapid growth and profitability, which can lead to aggressive scaling and strategic compromises.', 'Time-Consuming Fundraising Process – Raising capital can take months, requiring a strong business plan, investor pitches, and due diligence.'], keys: ['Loss of Equity & Control', 'Pressure for High Returns', 'Time-Consuming Fundraising Process'] }
      ]
    },
    {
      id: 'tp1-4', title: 'Key Differences Between Bootstrapping and Seeking Investment', ref: { f: 'f1', p: '9' }, pri: ['comparison', 'exam'],
      blocks: [
        { t: 'table', title: 'Key differences (slide 9)', head: ['Factor', 'Bootstrapping', 'Seeking Investment'], rows: [
          ['Source of Funds', 'Personal savings, revenue, reinvested profits', 'Angel investors, venture capitalists, crowdfunding'],
          ['Ownership & Control', 'Founders retain 100% ownership', 'Founders give up equity and decision-making power'],
          ['Growth Speed', 'Slower, organic growth', 'Rapid scaling and expansion'],
          ['Financial Risk', 'High personal risk', 'Shared risk with investors'],
          ['Investor Expectations', 'No external pressure', 'Pressure to scale quickly and generate high returns'],
          ['Operational Flexibility', 'Freedom to make long-term decisions', 'Investors may influence strategic choices']
        ], compare: true }
      ]
    },
    {
      id: 'tp1-5', title: 'Venture Capital and Angel Investors', ref: { f: 'f1', p: '10-15' }, pri: ['definition', 'comparison', 'exam'],
      blocks: [
        { t: 'p', x: 'For tech startups looking to scale quickly, Venture Capital (VC) and Angel Investors are two of the most common sources of external funding. Both provide capital in exchange for equity or ownership stakes, but they differ in investment size, funding approach, and expectations.' },
        { t: 'def', term: 'Angel Investor', def: 'A high-net-worth individual who provides early-stage funding to startups, usually in exchange for equity or convertible debt. Many are experienced entrepreneurs or business professionals who offer mentorship, industry insights, and strategic advice along with financial support.', simple: 'A wealthy individual who invests their own money early and often mentors the founders.', grp: 'inv' },
        { t: 'list', title: 'Characteristics of Angel Investors', items: ['Invest in early-stage startups (pre-seed or seed round).', 'Use personal funds to invest, not managing a fund like VCs.', 'Typically invest smaller amounts.', 'More flexible and willing to take risks on unproven startups.', 'Often provide mentorship and networking opportunities.'] },
        { t: 'list', title: 'Advantages of Angel Investors', items: ['Easier Access to Funding – Less formal than VC firms.', 'More Flexibility – Lower requirements for financial projections and business models.', 'Valuable Mentorship – Many are former entrepreneurs who provide guidance and expertise.', 'Longer Investment Horizon – Usually patient investors, not expecting immediate high returns.'], keys: ['Easier Access to Funding', 'More Flexibility', 'Valuable Mentorship', 'Longer Investment Horizon'] },
        { t: 'def', term: 'Venture Capital (VC)', def: 'Investment firms that fund high-growth startups in exchange for equity. VCs manage large investment funds and look for startups with strong scalability potential that can deliver high returns.', simple: 'Professional firms that invest big amounts in fast-growing startups for a share of ownership.', aka: ['Venture capitalists', 'VC'], grp: 'inv' },
        { t: 'list', title: 'Characteristics of Venture Capital Firms', items: ['Invest in later-stage startups (Seed, Series A, B, C rounds, etc.).', 'Invest larger amounts.', 'Typically fund high-growth, scalable tech startups.', 'Expect high returns and a clear exit strategy (IPO or acquisition).', 'Often take an active role in decision-making (board seats, strategic input).'] },
        { t: 'list', title: 'Advantages of Venture Capital Funding', items: ['Large Capital Injections – Millions in funding for product development, hiring, and expansion.', 'Strong Industry Connections – Networks of executives, partners, and corporate clients.', 'Faster Scaling – Expand quickly into new markets and gain a competitive edge.', 'Increased Credibility – VC funding boosts reputation, making it easier to attract customers and talent.'], keys: ['Large Capital Injections', 'Strong Industry Connections', 'Faster Scaling', 'Increased Credibility'] },
        { t: 'list', title: 'Challenges of Venture Capital Funding', items: ['Strict Due Diligence – Extensive financial and business analysis before investing.', 'Loss of Control – Startups give up significant equity and allow VCs to influence decisions.', 'Pressure for High Growth & Fast Returns – Can lead to aggressive decision-making.', 'Exit Expectations – VCs want high returns, often pushing startups toward an IPO (Initial Public Offering) or acquisition within 5–10 years.'], keys: ['Strict Due Diligence', 'Loss of Control', 'Pressure for High Growth & Fast Returns', 'Exit Expectations'] },
        { t: 'table', title: 'Angel Investors vs Venture Capital (summary)', head: ['', 'Angel Investors', 'Venture Capital'], rows: [['Who', 'High-net-worth individuals', 'Investment firms'], ['Money used', 'Personal funds', 'Large managed investment funds'], ['Stage', 'Early (pre-seed, seed)', 'Later (Seed, Series A, B, C…)'], ['Amount', 'Smaller', 'Larger'], ['Expectations', 'Patient, longer horizon', 'High returns, clear exit (IPO/acquisition)'], ['Involvement', 'Mentorship and networking', 'Active role: board seats, strategic input']], compare: true },
        { t: 'def', term: 'IPO (Initial Public Offering)', def: 'An exit strategy in which a company offers its shares to the public; VCs often push startups toward an IPO or acquisition within 5–10 years.', simple: 'When a private company starts selling shares on the stock market.', aka: ['Initial Public Offering'] }
      ]
    },
    {
      id: 'tp1-6', title: 'How to Attract Angel Investors and Venture Capitalists', ref: { f: 'f1', p: '16-17' }, pri: ['process', 'enumeration'],
      blocks: [
        { t: 'p', x: 'To secure funding from angel investors or venture capitalists, startups must present a strong business case and a compelling vision.' },
        { t: 'list', title: 'Five steps to attract investors', ord: true, items: ['Build a Strong Business Plan & Pitch Deck', 'Prove Product-Market Fit', 'Develop a Scalable Business Model', 'Network with Investors & Attend Startup Events', 'Be Prepared for Due Diligence'] },
        { t: 'table', title: 'Details of each step', head: ['Step', 'What to do'], rows: [
          ['1. Business Plan & Pitch Deck', 'Explain the problem, solution, market opportunity and revenue model; highlight traction, customer growth and competitive advantage; showcase financial projections (burn rate, profit potential, scalability).'],
          ['2. Product-Market Fit', 'Show real customers, early adopters and demand; provide case studies, testimonials or key performance indicators (KPIs).'],
          ['3. Scalable Business Model', 'Investors prefer startups that can scale rapidly without excessive costs; show how the business can expand into new markets and revenue streams.'],
          ['4. Network & Startup Events', 'Connect through startup incubators, pitch competitions and networking events; use LinkedIn, AngelList and VC firm websites.'],
          ['5. Due Diligence', 'Have financial statements, legal documents and business metrics ready; be transparent about challenges, risks and the competitive landscape.']
        ] },
        { t: 'def', term: 'Product-Market Fit', def: 'Showing that the startup has real customers, early adopters, and demand, supported by case studies, testimonials, or key performance indicators (KPIs).', simple: 'Proof that people actually want and use the product.' },
        { t: 'def', term: 'Due Diligence', def: 'The extensive financial and business analysis investors conduct before investing; startups should have financial statements, legal documents, and business metrics ready.', simple: 'The investor\'s background check on your business.' }
      ]
    },
    {
      id: 'tp1-7', title: 'Crowdfunding and Alternative Funding Sources', ref: { f: 'f1', p: '18-21' }, pri: ['definition', 'enumeration', 'application'],
      blocks: [
        { t: 'p', x: 'Not all tech startups rely on venture capital or angel investors. Many entrepreneurs turn to crowdfunding and alternative funding sources to raise capital while maintaining ownership and creative control. Crowdfunding platforms let startups engage directly with potential customers and supporters, while grants, revenue-based financing, and corporate partnerships provide flexible ways to fuel growth.' },
        { t: 'def', term: 'Crowdfunding', def: 'A method of raising funds by collecting small amounts of money from a large number of people, typically via online platforms. Instead of relying on a few large investors, startups attract individual backers who believe in their vision.', simple: 'Many people each give a little money online.' },
        { t: 'list', title: 'Advantages of Crowdfunding', items: ['Validates Market Demand – If people pay upfront, it proves customer interest before full-scale development.', 'Non-Dilutive Funding – Reward-based and donation crowdfunding do not require giving up equity or control.', 'Builds a Community – Early backers become a loyal customer base and generate buzz.', 'Faster Access to Capital – Unlike VC, which requires months of pitching, crowdfunding can generate funds quickly.'], keys: ['Validates Market Demand', 'Non-Dilutive Funding', 'Builds a Community', 'Faster Access to Capital'] },
        { t: 'def', term: 'Non-Dilutive Funding', def: 'Funding that does not require giving up equity or control, e.g. reward-based and donation crowdfunding, and grants.', simple: 'Money you get without giving away ownership.' },
        { t: 'table', title: 'Which alternative funding source is right for your startup?', head: ['Choose…', 'If…'], rows: [
          ['Crowdfunding', 'You have a strong product concept and want to validate market demand; you are building a consumer-focused product (hardware, apps, gadgets); you want to raise funds without giving up equity (reward-based).'],
          ['Grants', 'You are working on innovative, research-heavy projects; you need non-dilutive funding without investor pressure; your startup operates in health tech, AI, or sustainability.'],
          ['Revenue-Based Financing', 'You have consistent revenue and want to raise funds without selling equity; you are in SaaS, e-commerce, or digital subscriptions.'],
          ['Corporate Partnerships', 'You want funding and strategic mentorship from industry leaders; your startup builds B2B solutions or enterprise software.'],
          ['Business Loans', 'You have strong financials and prefer structured loan repayment; you don\'t want to dilute ownership but need capital for scaling.']
        ], match: true },
        { t: 'src', x: 'The learning objectives mention "types of crowdfunding" and "equity vs. debt financing", but the slides only name reward-based and donation crowdfunding (slide 19) and business loans (slide 21). No further detail on these topics is in the source, so they are not tested beyond what the slides state.' }
      ]
    },
    {
      id: 'tp1-8', title: 'Strategic Financial Planning for Startups', ref: { f: 'f1', p: '22-23' }, pri: ['enumeration', 'understand'],
      blocks: [
        { t: 'list', title: '1. Importance of Financial Planning', items: ['Ensures efficient management of financial resources.', 'Helps sustain business operations.', 'Supports business growth and scalability.', 'Builds financial stability.'] },
        { t: 'list', title: '2. Common Financial Challenges', items: ['Poor financial management.', 'Cash flow problems.', 'Excessive or unsustainable spending.', 'Limited financial resources.'] },
        { t: 'list', title: '3. Benefits of Strategic Financial Planning', items: ['Helps businesses manage financial uncertainties.', 'Attracts potential investors.', 'Prevents financial crises.', 'Improves financial decision-making.'] },
        { t: 'table', title: '4. Effective Allocation of Resources — startups must carefully distribute funds to:', head: ['Area', 'Purpose'], rows: [['Product Development', 'Improving products and services'], ['Marketing', 'Promoting the business and attracting customers'], ['Hiring', 'Recruiting skilled employees'], ['Operations', 'Supporting daily business activities']], match: true },
        { t: 'list', title: '5. Goals of Financial Planning', items: ['Optimize business spending.', 'Maximize returns on investment.', 'Maintain financial stability.', 'Achieve sustainable business growth.'] }
      ]
    }
  ]
});

SM.addLesson('tp', {
  id: 'tp2', n: 'Week 11', title: 'Marketing and Branding for Tech Start-ups',
  ref: { f: 'f2', p: '1-23' },
  obj: ['Explain digital marketing strategies for startups.', 'Describe social media and influencer marketing and their best practices.', 'Explain the role of User-Generated Content (UGC).'],
  summary: 'Digital marketing helps startups reach target customers, build brand awareness, promote products and generate sales without large traditional advertising costs. Key strategies: social media marketing, SEO, content marketing, email marketing, influencer marketing, paid online advertising and referral marketing. Social media marketing uses platforms like Facebook, Instagram, TikTok, YouTube and LinkedIn; influencer marketing partners with people who have an established audience. Best practices: know your audience, choose the right platform, create quality content, post consistently, engage, use hashtags strategically. User-Generated Content (UGC) is content created by customers rather than the business.',
  quick: [
    'Digital marketing goals: brand awareness & credibility; acquire and retain customers; optimize marketing costs; use analytics to improve performance and ROI (Return on Investment).',
    'Seven strategies: Social Media Marketing, SEO, Content Marketing, Email Marketing, Influencer Marketing, Paid Online Advertising, Referral Marketing.',
    'SEO = improves a website\'s visibility in search engine results.',
    'Why digital marketing matters: cost-effective, wider audience reach, customer engagement, measurable results, brand awareness, business growth.',
    'Platforms: Facebook (community, local, promotions), Instagram (visual branding, lifestyle), TikTok (short videos, demos), YouTube (tutorials, reviews), LinkedIn (professional, B2B).',
    'Influencer marketing benefits: builds trust, reaches target audiences, increases brand awareness, encourages purchases, creates promotional content.',
    'Best practices: know your target audience, choose the right platform, create high-quality content, post consistently, engage with your audience, use hashtags strategically.',
    'UGC = content created and shared by customers/users rather than the business (reviews, photos, unboxing videos, testimonials…).',
    'UGC roles: increases brand awareness, cost-effective marketing, encourages engagement, influences purchasing decisions, builds loyalty, provides customer feedback.'
  ],
  misc: [
    'Posting MORE is not better: "Consistency is more important than posting excessively."',
    'Content posted by the business itself is NOT user-generated content.',
    'Reposting customer photos should be done with permission.',
    'Using many unrelated hashtags is discouraged.'
  ],
  subs: [
    {
      id: 'tp2-1', title: 'Digital Marketing Strategies', ref: { f: 'f2', p: '2-7' }, pri: ['enumeration', 'definition', 'exam'],
      blocks: [
        { t: 'p', x: 'Effective digital marketing helps startups reach their target customers, increase brand awareness, promote products and services, and generate sales without spending too much on traditional advertising. Digital marketing allows startups to compete with established businesses by using online platforms to attract and engage potential customers.' },
        { t: 'list', title: 'Goals of digital marketing for startups', ord: true, items: ['Increase brand awareness and establish credibility in the market.', 'Acquire and retain customers through targeted engagement.', 'Optimize marketing costs by focusing on high-impact digital channels.', 'Use analytics and data to improve performance and ROI (Return on Investment).'] },
        { t: 'def', term: 'ROI (Return on Investment)', def: 'The return gained relative to the money spent; startups use analytics and data to improve performance and ROI.', simple: 'How much you earn back compared with what you spent.', aka: ['Return on Investment'] },
        { t: 'list', title: 'Key Digital Marketing Strategies for Startups', ord: true, items: ['Social Media Marketing', 'Search Engine Optimization (SEO)', 'Content Marketing', 'Email Marketing', 'Influencer Marketing', 'Paid Online Advertising', 'Referral Marketing'] },
        { t: 'def', term: 'Social Media Marketing (strategy)', def: 'Promotes products and services through Facebook, Instagram, TikTok, and other social media platforms; helps startups communicate directly with customers. Example: a startup selling homemade pastries uses Facebook and TikTok to showcase products.', simple: 'Selling and talking to customers through social media.', grp: 'strat' },
        { t: 'def', term: 'Search Engine Optimization (SEO)', def: 'Improves a website\'s visibility in search engine results, helping potential customers discover a business when searching online. Example: a computer repair startup optimizes its website so people searching "computer repair services in Quezon City" can find it.', simple: 'Making your website show up higher in Google results.', aka: ['SEO'], grp: 'strat' },
        { t: 'def', term: 'Content Marketing', def: 'Creates valuable content such as videos, blogs, tutorials, and infographics; builds customer trust and encourages engagement. Example: a cybersecurity startup posts educational videos about protecting personal information online.', simple: 'Attract customers by sharing useful content.', grp: 'strat' },
        { t: 'def', term: 'Email Marketing', def: 'Sends promotional offers, updates, and announcements directly to customers; encourages repeat purchases and strengthens customer relationships. Example: an online clothing store emails customers about new arrivals and exclusive discounts.', simple: 'Reaching customers directly in their inbox.', grp: 'strat' },
        { t: 'def', term: 'Influencer Marketing (strategy)', def: 'Collaborates with social media influencers to promote products or services; helps startups reach specific audiences. Example: a skincare startup partners with a local TikTok content creator to review its products.', simple: 'Paying/partnering with popular creators to promote you.', grp: 'strat' },
        { t: 'def', term: 'Paid Online Advertising', def: 'Uses paid advertisements on platforms such as Facebook, Instagram, Google, and YouTube; allows startups to target customers based on interests, demographics, and location. Example: a food delivery startup runs Facebook ads targeting customers within its delivery area.', simple: 'Buying targeted ads online.', grp: 'strat' },
        { t: 'def', term: 'Referral Marketing', def: 'Encourages existing customers to recommend products or services to others, using rewards, discounts, or incentives. Example: a mobile application offers users a ₱50 discount for successfully referring a friend.', simple: 'Rewarding customers who bring in new customers.', grp: 'strat' },
        { t: 'table', title: 'Why Digital Marketing Is Important for Startups', match: true, head: ['Reason', 'Meaning'], rows: [['Cost-Effective', 'Many strategies require smaller budgets than traditional advertising'], ['Wider Audience Reach', 'Promote locally, nationally, or internationally'], ['Customer Engagement', 'Interact directly with customers through online platforms'], ['Measurable Results', 'Monitor website visits, customer engagement, and sales conversions'], ['Brand Awareness', 'Consistent online marketing helps customers recognize and remember a business'], ['Business Growth', 'Increase customer acquisition, sales, and profitability']] }
      ]
    },
    {
      id: 'tp2-2', title: 'Social Media and Influencer Marketing', ref: { f: 'f2', p: '8-11' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Social Media Marketing', def: 'The use of social media platforms such as Facebook, Instagram, TikTok, and YouTube to promote products or services, communicate with customers, and build brand awareness. Businesses create and share content on social media platforms to attract customers and encourage them to purchase.', simple: 'Using social apps to promote and connect.', grp: 'smi' },
        { t: 'table', title: 'Social media examples (slide 8)', head: ['Platform', 'Example'], rows: [['Facebook', 'A small clothing business posts pictures of its latest products and offers discounts.'], ['TikTok', 'A startup selling milk tea creates short, entertaining videos showing how its drinks are prepared.'], ['Instagram', 'A skincare startup uploads product photos, customer reviews, and promotional content.'], ['YouTube', 'A technology startup creates tutorials demonstrating how to use its application.']] },
        { t: 'def', term: 'Influencer Marketing', def: 'A digital marketing strategy in which businesses collaborate with individuals who have an established audience on social media to promote their products or services. Influencers can be content creators, vloggers, celebrities, or individuals who have earned the trust of their followers.', simple: 'Trusted online personalities recommend your product to their followers.', grp: 'smi' },
        { t: 'ex', title: 'How influencer marketing works (slides 9–10)', x: 'A startup partners with an influencer who promotes its products through videos, product reviews, recommendations, or social media posts.\nExample: a startup selling affordable wireless earphones collaborates with a technology content creator on TikTok. The influencer demonstrates sound quality, battery life, product features, and price and affordability. Followers who trust the influencer\'s recommendations may become interested in purchasing.' },
        { t: 'list', title: 'Benefits of Influencer Marketing', items: ['Builds Customer Trust – Customers may trust recommendations from influencers they follow.', 'Reaches Target Audiences – Select influencers whose followers match the target customers.', 'Increases Brand Awareness – Influencers introduce products to new audiences.', 'Encourages Purchases – Product demonstrations and reviews may influence buying decisions.', 'Creates Promotional Content – Influencers produce content that showcases the products.'], keys: ['Builds Customer Trust', 'Reaches Target Audiences', 'Increases Brand Awareness', 'Encourages Purchases', 'Creates Promotional Content'] }
      ]
    },
    {
      id: 'tp2-3', title: 'Best Practices for Social Media Marketing', ref: { f: 'f2', p: '12-18' }, pri: ['process', 'enumeration', 'exam'],
      blocks: [
        { t: 'p', x: 'For startups, social media marketing is one of the most cost-effective ways to reach potential customers and establish an online presence (slide 12 adds LinkedIn to the list of platforms).' },
        { t: 'list', title: 'Best practices', ord: true, items: ['Know Your Target Audience', 'Choose the Right Social Media Platform', 'Create High-Quality and Engaging Content', 'Post Consistently', 'Engage With Your Audience', 'Use Hashtags Strategically'] },
        { t: 'list', title: '1. Know Your Target Audience', items: ['Identify your customers\' age, interests, location, and purchasing behavior.', 'Understand their needs and preferences.', 'Determine which social media platforms they frequently use.'], enumQ: false },
        { t: 'p', x: '2. Choose the Right Social Media Platform — not all platforms are suitable for every business. Startups should select platforms based on their target audience and marketing objectives.' },
        { t: 'table', title: 'Choosing a platform (slide 14)', match: true, head: ['Social Media Platform', 'Best Used For', 'Example'], rows: [['Facebook', 'Community engagement, local businesses, and promotions', 'A milk tea shop promoting discounts'], ['Instagram', 'Product photography, visual branding, and lifestyle marketing', 'An online clothing store'], ['TikTok', 'Short videos, product demonstrations, and creative promotions', 'A startup showcasing new gadgets'], ['YouTube', 'Tutorials, product reviews, and educational videos', 'A software startup demonstrating its application'], ['LinkedIn', 'Professional networking and business-to-business marketing', 'A startup offering IT consulting services']] },
        { t: 'list', title: '3. Create High-Quality and Engaging Content', items: ['Use clear images and videos.', 'Create short and interesting captions.', 'Share educational and entertaining content.', 'Showcase product features and benefits.', 'Encourage customers to interact with posts.'], enumQ: false },
        { t: 'ex', title: 'Content example (slide 15)', x: 'A startup selling homemade cookies creates TikTok videos showing how its cookies are baked. Instead of simply posting product prices, the business shares behind-the-scenes videos to attract potential buyers.' },
        { t: 'list', title: '4. Post Consistently', items: ['Develop a social media content calendar.', 'Establish a realistic posting schedule.', 'Maintain consistent branding and messaging.', 'Monitor the best posting times for your audience.'], enumQ: false },
        { t: 'note', x: '"Consistency is more important than posting excessively." (slide 16)' },
        { t: 'list', title: '5. Engage With Your Audience', items: ['Respond to customer comments and messages.', 'Answer inquiries professionally.', 'Encourage feedback and suggestions.', 'Create interactive posts, polls, and questions.', 'Address customer complaints respectfully.'], enumQ: false },
        { t: 'p', x: 'Social media marketing is not only about posting advertisements. It also involves communicating with customers.' },
        { t: 'list', title: '6. Use Hashtags Strategically', items: ['Use hashtags relevant to your products or services.', 'Include industry-specific hashtags.', 'Avoid using too many unrelated hashtags.', 'Create a unique branded hashtag when appropriate.'], enumQ: false },
        { t: 'p', x: 'Hashtags help categorize content and may improve discoverability on certain social media platforms.' },
        { t: 'src', x: 'Slide 17 ("Engage With Your Audience") has no number; it is the 5th best practice between #4 (slide 16) and #6 (slide 18).' }
      ]
    },
    {
      id: 'tp2-4', title: 'The Role of User-Generated Content (UGC)', ref: { f: 'f2', p: '19-23' }, pri: ['definition', 'enumeration', 'application'],
      blocks: [
        { t: 'def', term: 'User-Generated Content (UGC)', def: 'Any form of content created and shared by customers, users, or consumers rather than directly by a business.', simple: 'Posts, reviews and videos about your product made by customers, not by you.', aka: ['UGC'] },
        { t: 'list', title: 'UGC can include', items: ['Customer reviews and ratings', 'Photos and videos featuring products', 'Social media posts', 'Testimonials', 'Unboxing videos', 'Product recommendations', 'Comments and feedback'] },
        { t: 'ex', title: 'UGC example (slide 20)', x: 'A customer purchases milk tea from a startup business and posts a TikTok video reviewing the drink, tags the milk tea shop and recommends it to friends. This is UGC because the content was created by the customer rather than the business.' },
        { t: 'table', title: 'Roles of UGC in digital marketing (slides 21–23)', match: true, head: ['Role', 'Key point'], rows: [
          ['Increases Brand Awareness (B)', 'Customers can help promote a business without the company creating every advertisement.'],
          ['Provides Cost-Effective Marketing (C)', 'UGC can reduce content creation expenses while providing authentic promotional materials.'],
          ['Encourages Customer Engagement (D)', 'UGC helps transform customers from passive viewers into active participants.'],
          ['Influences Purchasing Decisions (E)', 'Positive and informative UGC can help customers make purchasing decisions.'],
          ['Builds Customer Loyalty (F)', 'Recognizing customer contributions can strengthen customer relationships.'],
          ['Provides Valuable Customer Feedback (G)', 'UGC is not only a marketing tool but also a source of information for business improvement.']
        ] },
        { t: 'table', title: 'UGC examples per role', head: ['Role', 'Example from the slides'], rows: [
          ['Brand awareness', 'A student posts a picture of a new coffee shop on Instagram and tags its location; other students discover the shop.'],
          ['Cost-effective marketing', 'Instead of hiring a photographer, a startup encourages satisfied customers to share pictures; with permission, it reposts them.'],
          ['Customer engagement', 'A clothing startup runs a campaign with the hashtag #MyStartupStyle; customers share photos and tag friends.'],
          ['Purchasing decisions', 'A student watches customer reviews on TikTok and YouTube before buying a budget smartphone.'],
          ['Customer loyalty', 'A startup reposts a customer\'s Instagram story featuring its product and thanks the customer.'],
          ['Customer feedback', 'A food delivery startup notices reviews mentioning delayed deliveries and improves its delivery process.']
        ] },
        { t: 'src', x: 'The UGC roles on slides 21–23 are lettered B through G; no role "A" appears in the file (slide 19 is repeated as slide 20). The reviewer covers only roles B–G.' }
      ]
    }
  ]
});

SM.addLesson('tp', {
  id: 'tp3', n: 'Chapter VIII', title: 'Intellectual Property Rights (Patents, Trademarks, Copyrights)',
  ref: { f: 'f3', p: '1-34' },
  obj: ['Define intellectual property (IP) in a technology business context.', 'Distinguish patents, trademarks, and copyrights.', 'Explain why IP protection matters to technology entrepreneurs.', 'Identify practical ways to respect other people\'s intellectual property.'],
  summary: 'Intellectual property (IP) refers to creations of the mind that may be legally protected to recognize and protect the rights of creators and owners. The three important types: patents (qualifying inventions and technical solutions; 20 years, non-renewable), trademarks (signs that distinguish goods or services / brand identity; 10 years, renewable) and copyrights (original expression such as source code; life + 50 years). In the Philippines, trademarks are registered with IPOPHL through eTMFile using Nice Classification classes (e.g., Class 09 downloadable software, Class 42 SaaS).',
  quick: [
    'IP = creations of the mind that may be legally protected to recognize and protect the rights of creators and owners.',
    'IP helps a tech business: stand out, protect value, build trust.',
    'Patent → qualifying inventions and technical solutions (e.g., novel device/process). 20 years, non-renewable.',
    'Trademark → signs that distinguish goods or services; brand identity (name, logo, app icon). 10 years, renewable.',
    'Copyright → original creative expression (source code, website content, graphics, documentation). Life + 50 years.',
    'A single product may involve more than one type of IP.',
    'Patent = government-granted monopoly: exclusionary control; territorial & time-bound.',
    'PH mark categories: word, figurative, combined, 3D, stamped container. Sound and scent marks are NOT registrable.',
    'Absolute refusal grounds: generic terms, merely descriptive, confusingly similar.',
    '7 steps (IPOPHL eTMFile): select brand → search database → classify goods → eTMFile online → pay fees → examination → maintain 10-yr term.',
    'Nice classes: 09 downloadable software/apps; 42 SaaS & tech services; service classes e.g. 36 FinTech, 41 EdTech.',
    'Key takeaways: Know what you create. Protect what you own. Respect what others create.'
  ],
  misc: [
    'Not every idea or feature automatically qualifies for every type of legal protection.',
    'A trademark protects the brand name/icon — NOT the underlying algorithm or source code.',
    'A patent excludes direct copying of the claimed invention; it does not guarantee commercial adoption or block alternative technical paths.',
    'Registering a brand name alone does not automatically protect the graphic app icon.'
  ],
  subs: [
    {
      id: 'tp3-1', title: 'What Is Intellectual Property?', ref: { f: 'f3', p: '2-3' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'note', x: 'Key idea: "Innovation has value — protect it and respect others\' rights."' },
        { t: 'def', term: 'Intellectual Property (IP)', def: 'Creations of the mind that may be legally protected to recognize and protect the rights of creators and owners.', simple: 'Things you invent or create with your mind (inventions, brands, code, designs) that the law can protect.', aka: ['IP'] },
        { t: 'table', title: 'In technology entrepreneurship, IP can help a business:', match: true, head: ['Benefit', 'Meaning'], rows: [['Stand out', 'Build a recognizable brand and product'], ['Protect value', 'Reduce unauthorized copying or use'], ['Build trust', 'Clarify ownership and licensing']] },
        { t: 'warn', x: 'Remember: not every idea or feature automatically qualifies for every type of legal protection.' }
      ]
    },
    {
      id: 'tp3-2', title: 'Three Important Types of IP', ref: { f: 'f3', p: '4-5, 34' }, pri: ['comparison', 'exam', 'memorize'],
      blocks: [
        { t: 'def', term: 'Patent', def: 'Protects qualifying inventions and technical solutions. Example: a novel device or technical process (e.g., a novel sensor mechanism).', simple: 'Protection for a new invention or technical process.', grp: 'ip' },
        { t: 'def', term: 'Trademark', def: 'Protects signs that distinguish goods or services — brand identity. Example: a software company\'s name or logo; app name, brand name, or logo.', simple: 'Protection for the name/logo customers use to recognize you.', grp: 'ip' },
        { t: 'def', term: 'Copyright', def: 'Protects original expression, including eligible software code and written materials. Example: source code, website content, graphics, interface graphics, documentation.', simple: 'Protection for original creative work like code, text and art.', grp: 'ip' },
        { t: 'table', title: 'Quick Comparison: What Does Each Protect?', match: true, head: ['IP Type', 'Main focus', 'Technology example'], rows: [['Patent', 'A qualifying invention or technical solution', 'A novel sensor mechanism'], ['Trademark', 'Brand identity that distinguishes a business', 'App name, brand name, or logo'], ['Copyright', 'Original creative expression', 'Source code, interface graphics, documentation']] },
        { t: 'note', x: 'The appropriate protection depends on what is being protected and the applicable law. A single product may involve more than one type of IP.' },
        { t: 'table', title: 'IP Taxonomy: Trademark vs. Patent vs. Copyright (term lengths)', head: ['IP Pillar', 'Protected Asset', 'Startup Tech Example', 'Initial Term'], rows: [['Trademark', 'Brand Identity & Goodwill', 'Company name, app icon, logo', '10 Years (Renewable)'], ['Patent', 'Technical Inventions & Processes', 'Hardware cooling, novel mechanisms', '20 Years (Non-Renewable)'], ['Copyright', 'Original Creative Expression', 'Software source code, UI graphics', 'Life + 50 Years']] },
        { t: 'ex', title: 'Mnemonic from Key Takeaways', x: 'Patent = qualifying invention | Trademark = brand identity | Copyright = original expression' }
      ]
    },
    {
      id: 'tp3-3', title: 'Patents: Government-Granted Monopoly', ref: { f: 'f3', p: '6-7, 13-14' }, pri: ['definition', 'enumeration', 'exam'],
      blocks: [
        { t: 'def', term: 'Patent (legal right)', def: 'A legal right granted by government that prevents unauthorized third parties from manufacturing, using, selling, offering for sale, or importing the claimed invention without express permission.', simple: 'The government lets the inventor stop others from making/selling the invention.', noAuto: true },
        { t: 'table', title: 'Defining the Government-Granted Monopoly', head: ['Feature', 'Meaning'], rows: [['Legal Right Granted by Government', 'Prevents unauthorized third parties from manufacturing, using, selling, offering for sale, or importing the claimed invention without express permission.'], ['Exclusionary Control', 'Blocks direct copying and forces competitors to design around technology.'], ['Territorial & Time-Bound', 'Enforceable within granting jurisdiction for standard 20-year term.']], match: true },
        { t: 'list', title: 'Why Patents Matter to Tech Founders', ord: true, items: ['Protect Innovation – Shield core process mechanisms and proprietary devices from cloning.', 'Attract Investors – Validate technical defensibility during Series A diligence rounds.', 'Gain Advantage – Increase barrier to entry against well-funded incumbents.', 'Generate Income – Monetize non-core tech through licensing fees and royalties.', 'Support Growth – Leverage assets for M&A negotiation and joint ventures.'], keys: ['Protect Innovation', 'Attract Investors', 'Gain Advantage', 'Generate Income', 'Support Growth'] },
        { t: 'ex', title: 'Case Study: Invention Protection in Action — EV Battery Thermal Management Startup', x: 'Technical solution: startup engineers develop a dynamic liquid-cooling mechanism that prevents thermal runaway in EV battery packs.\nPatent function: prevents major automaker incumbents from adopting the exact cooling architecture without commercial license fees.\nCritical nuance: a patent excludes direct copying of the specific claimed invention — it does not guarantee commercial adoption or block alternative technical paths.' },
        { t: 'list', title: 'Strategic Action Plan for Startups', ord: true, items: ['Audit Innovations – Distinguish true technical novelties from aesthetic features.', 'Clear Prior Art – Conduct exhaustive global patent database searches early.', 'Select Right Category – Pair Invention Patents, Utility Models & Design rights.'], keys: ['Audit Innovations', 'Clear Prior Art', 'Select Right Category'] },
        { t: 'p', x: 'IPOPHL Online Portal: ipophil.gov.ph (as printed on the slide).' }
      ]
    },
    {
      id: 'tp3-4', title: 'Why Protect IP, Case Study and Good Practices', ref: { f: 'f3', p: '15-18, 25' }, pri: ['enumeration', 'application'],
      blocks: [
        { t: 'table', title: 'Why Should Entrepreneurs Protect IP?', match: true, head: ['Reason', 'Explanation'], rows: [['Protect investment', 'Time, skill, and money go into creating a product.'], ['Differentiate the business', 'A distinct brand helps customers recognize the product.'], ['Support partnerships', 'Clear ownership can help with licensing and collaboration.'], ['Reduce disputes', 'Documentation and permissions help prevent avoidable conflicts.']] },
        { t: 'warn', x: 'If another company copies an app or logo, the owner may lose customers, face confusion in the market, or need to pursue legal remedies.' },
        { t: 'ex', title: 'Case Study: A Student Startup', x: 'A student develops an original mobile application and creates a unique business logo.\n• SOURCE CODE → consider copyright protection for eligible original code.\n• BRAND / LOGO → consider trademark registration for the brand.\n• TECHNICAL INVENTION → consider a patent only if legal requirements are met.' },
        { t: 'list', title: 'Good Practices — Protect Your Work, Respect Others', items: ['Keep records of creation and ownership', 'Check licenses and permissions before using third-party code, images, or fonts', 'Use original work and credit sources where required', 'Seek qualified legal advice for registration or disputes'] },
        { t: 'table', title: 'Knowledge Check (from the lesson)', head: ['Situation', 'Best IP protection'], rows: [['A company wants to protect its app name and logo.', 'Trademark'], ['A developer writes original source code.', 'Copyright'], ['An inventor develops a qualifying new technical device.', 'Patent']] },
        { t: 'list', title: 'Key Takeaways', ord: true, items: ['Know what you create.', 'Protect what you own.', 'Respect what others create.'] },
        { t: 'src', x: 'The PDF repeats several pages (the IP definition, the three types, the comparison, the patent pages, the case studies and the knowledge check appear twice). Each unique page was reviewed once.' }
      ]
    },
    {
      id: 'tp3-5', title: 'Trademarks: Brand Identity Protection', ref: { f: 'f3', p: '26-28' }, pri: ['definition', 'enumeration', 'exam'],
      blocks: [
        { t: 'def', term: 'Distinctive Source Identifier', def: 'A word, name, symbol, or design that uniquely identifies the source of a startup\'s goods or services and distinguishes them from market rivals (the core legal mechanism of a trademark).', simple: 'What a trademark is: a mark that tells customers "this comes from us".' },
        { t: 'table', title: 'Defining Brand Identity Protection', head: ['Feature', 'Meaning'], rows: [['Distinctive Source Identifier', 'A word, name, symbol, or design that uniquely identifies the source of goods or services.'], ['Exclusive Identity Right', 'Prevents unauthorized use of confusingly similar marks by competitors.'], ['Brand Asset Protection Only', 'Protects goodwill and customer recognition — not code or hardware inventions.']], match: true },
        { t: 'list', title: '5 Reasons Startups Must Secure Trademarks', ord: true, items: ['Protect Identity – Shield brand name and logo against unauthorized commercial cloning.', 'Build Trust – Establish verified customer recognition in crowded app ecosystems.', 'Stand Out – Create a distinctive market presence that competitors cannot imitate.', 'Monetize Brand – Unlock royalty streams through trademark licensing and franchise deals.', 'Scale Valuation – Convert customer goodwill into balance sheet intangible asset value.'], keys: ['Protect Identity', 'Build Trust', 'Stand Out', 'Monetize Brand', 'Scale Valuation'] },
        { t: 'ex', title: 'FinTech Case Study: PaySwift Mobile Payment App', x: 'Brand strategy: the startup registers both the word mark "PaySwift" and its distinctive lightning-bolt app icon with IPOPHL.\nMarket risk avoided: prevents rival FinTechs from releasing a confusingly similar app called "PaySwift Pro" to siphon user trust.\nLegal boundary: trademark registration protects the brand name and icon — not the underlying payment engine algorithm or source code.' }
      ]
    },
    {
      id: 'tp3-6', title: 'Trademark Registration in the Philippines (IPOPHL)', ref: { f: 'f3', p: '29-33' }, pri: ['memorize', 'process', 'exam'],
      blocks: [
        { t: 'def', term: 'IPOPHL', def: 'The Intellectual Property Office of the Philippines, where trademarks are registered (online through eTMFile).', simple: 'The Philippine government office for IP registration.', aka: ['Intellectual Property Office of the Philippines'] },
        { t: 'table', title: 'Eligible Mark Categories in the Philippines', match: true, head: ['Category', 'Description', 'Example'], rows: [['Word Mark', 'Text-only standard letters, numbers, or brand names without styling', '"PaySwift"'], ['Figurative Mark', 'Pure graphic symbols or standalone icons containing no words', 'App icon symbol'], ['Combined Mark', 'Integrated combination of brand graphic symbol and word lettering', 'Logo + brand name'], ['3D Mark', 'Distinctive three-dimensional product shape or container packaging', 'Unique hardware casing'], ['Stamped Container', 'Qualifying marks directly molded or impressed onto product packaging', 'Embossed glass/plastic']] },
        { t: 'list', title: 'Non-registrable types (Philippine framework does not recognize non-visual sensory marks)', items: ['Sound Marks – audio chimes or jingles cannot be filed.', 'Scent Marks – olfactory signatures are non-registrable.'], keys: ['Sound Marks', 'Scent Marks'] },
        { t: 'list', title: 'Absolute Refusal Grounds', items: ['Generic Terms – direct product names (e.g., "Pay App").', 'Merely Descriptive – words describing function alone without acquired secondary meaning.', 'Confusingly Similar – marks matching prior registered brands in identical or related classes.'], keys: ['Generic Terms', 'Merely Descriptive', 'Confusingly Similar'] },
        { t: 'list', title: '7 Steps to Register a Trademark with IPOPHL (eTMFile workflow)', ord: true, items: ['Select Brand – Pick unique, non-generic brand elements.', 'Search Database – Check prior art in IPOPHL register.', 'Classify Goods – Assign correct Nice Classification codes.', 'eTMFile Online – Submit app & representation image.', 'Pay Official Fees – Pay per class; archive receipt confirmation.', 'Examination – Pass examination & public gazette period.', 'Maintain 10-Yr Term – Submit mandatory Declarations of Actual Use.'], keys: ['Select Brand', 'Search Database', 'Classify Goods', 'eTMFile Online', 'Pay Official Fees', 'Examination', 'Maintain 10-Yr Term'] },
        { t: 'table', title: 'Nice Classification Strategy for Software', match: true, head: ['Class', 'Covers', 'Essential for'], rows: [['Class 09', 'Downloadable software: mobile apps, desktop software, IoT firmware, standalone operating binaries', 'Mobile-first app startups'], ['Class 42', 'SaaS & tech services: non-downloadable cloud software, Software-as-a-Service platforms, cloud hosting, IT consulting', 'B2B cloud platforms'], ['Service classes', 'Primary industry function, e.g. Class 36 for FinTech payment services or Class 41 for EdTech platform delivery', 'Industry operations']] },
        { t: 'ex', title: 'Case Study: LearnSpark Multi-Application Strategy', x: 'Filing 01: brand name word mark "LearnSpark" filed under Class 41 (Educational Services) & Class 09 (Mobile App).\nFiling 02: figurative app icon (book & lightbulb symbol) filed separately so the graphic symbol remains protected even if word styling changes.\nKey takeaway: registering the brand name alone does not automatically protect graphic app icon variants. Separate applications ensure comprehensive protection.' }
      ]
    }
  ]
});

SM.addLesson('tp', {
  id: 'tp4', n: 'Legal & Ethical', title: 'Legal, Ethical, and Professional Issues in Information Security',
  ref: { f: 'f4', p: '1-19' },
  obj: ['Understand the scope of an organization\'s legal and ethical responsibilities.', 'Distinguish law, ethics, policy and types of law.', 'Identify relevant Philippine IT laws.'],
  summary: 'Information security practitioners must understand the legal environment, stay current with laws and regulations, and watch for new issues. Laws mandate or prohibit behavior and carry sanctions; ethics define socially acceptable behavior. Organizations face liability and must exercise due care and due diligence. Policies act as laws inside an organization; ignorance of a policy is an acceptable defense. Types of law: civil, criminal, private, public. Key Philippine laws: Cybercrime Prevention Act (RA 10175), Data Privacy Act (RA 10173), DICT Act (RA 10844), FOI (EO No. 2), Anti-Bullying Act (RA 10627), Anti-OSAEC Act, E-Commerce Act (RA 8792), IP Code (RA 8293), Right of Reply.',
  quick: [
    'To minimize liabilities/reduce risks: understand current legal environment, stay current with laws and regulations, watch for new issues.',
    'Laws = rules that mandate or prohibit certain societal behavior; ethics = define socially acceptable behavior. Laws carry sanctions of a governing authority; ethics do not.',
    'Cultural mores = fixed moral attitudes or customs of a particular group.',
    'Liability = legal obligation beyond criminal or contract law; restitution = compensate for wrongs.',
    'Due care = employees know acceptable behavior and consequences; due diligence = valid effort to protect others, continually maintained.',
    'Jurisdiction = court\'s right to hear a case; long arm jurisdiction = any court imposing its authority if it can establish jurisdiction.',
    'Policies function as laws within an organization; ignorance of a policy IS an acceptable defense.',
    'Policy enforcement criteria: dissemination, review, comprehension, compliance, uniform enforcement.',
    'Types of law: civil, criminal, private, public.',
    'RA 10175 Cybercrime Prevention Act of 2012; RA 10173 Data Privacy Act of 2012 (NPC); RA 10844 DICT Act of 2015; FOI (EO No. 2); RA 10627 Anti-Bullying Act of 2013; Anti-OSAEC Act; RA 8792 E-Commerce Act of 2000; RA 8293 IP Code; Right of Reply Law.'
  ],
  misc: [
    'Ignorance of a POLICY is an acceptable defense, but ignorance of the LAW is not (this is the key policy vs law difference).',
    'Ethics do not carry sanctions of a governing authority.',
    'The Data Privacy Act created the National Privacy Commission (NPC), not the DICT.'
  ],
  subs: [
    {
      id: 'tp4-1', title: 'Introduction: Law and Ethics', ref: { f: 'f4', p: '2-3' }, pri: ['definition', 'comparison'],
      blocks: [
        { t: 'p', x: 'You must understand the scope of an organization\'s legal and ethical responsibilities.' },
        { t: 'list', title: 'To minimize liabilities/reduce risks, the information security practitioner must:', items: ['Understand current legal environment', 'Stay current with laws and regulations', 'Watch for new issues that emerge'] },
        { t: 'def', term: 'Laws', def: 'Rules that mandate or prohibit certain societal behavior; laws carry sanctions of a governing authority.', simple: 'Official rules backed by penalties.', grp: 'le' },
        { t: 'def', term: 'Ethics', def: 'Define socially acceptable behavior; ethics do not carry sanctions of a governing authority.', simple: 'Society\'s idea of right and wrong behavior.', grp: 'le' },
        { t: 'def', term: 'Cultural mores', def: 'Fixed moral attitudes or customs of a particular group; ethics are based on these.', simple: 'A group\'s traditional moral customs.' },
        { t: 'table', title: 'Laws vs Ethics', head: ['', 'Laws', 'Ethics'], rows: [['Definition', 'Rules that mandate or prohibit certain societal behavior', 'Define socially acceptable behavior'], ['Sanctions', 'Carry sanctions of a governing authority', 'Do not carry sanctions'], ['Basis', 'Governing authority', 'Cultural mores']] }
      ]
    },
    {
      id: 'tp4-2', title: 'Organizational Liability and the Need for Counsel', ref: { f: 'f4', p: '4-5' }, pri: ['definition', 'exam'],
      blocks: [
        { t: 'def', term: 'Liability', def: 'The legal obligation of an entity extending beyond criminal or contract law; includes the legal obligation to make restitution.', simple: 'Being legally responsible for harm.', grp: 'liab' },
        { t: 'def', term: 'Restitution', def: 'To compensate for wrongs committed by an organization or its employees.', simple: 'Paying back or making up for harm done.', grp: 'liab' },
        { t: 'def', term: 'Due care', def: 'Insuring that employees know what constitutes acceptable behavior and know the consequences of illegal or unethical actions.', simple: 'Making sure staff know the rules and the consequences.', grp: 'due' },
        { t: 'def', term: 'Due diligence', def: 'Making a valid effort to protect others; continually maintaining the level of effort.', simple: 'Keep making a real, ongoing effort to protect people.', grp: 'due', noAuto: false },
        { t: 'def', term: 'Jurisdiction', def: 'A court\'s right to hear a case if the wrong was committed in its territory or involved its citizenry.', simple: 'Which court is allowed to handle a case.', grp: 'jur' },
        { t: 'def', term: 'Long arm jurisdiction', def: 'The right of any court to impose its authority over an individual or organization if it can establish jurisdiction.', simple: 'A court reaching beyond its usual area when it can justify it.', grp: 'jur' }
      ]
    },
    {
      id: 'tp4-3', title: 'Policy versus Law and Types of Law', ref: { f: 'f4', p: '6-8' }, pri: ['definition', 'enumeration', 'comparison', 'exam'],
      blocks: [
        { t: 'def', term: 'Policies', def: 'A body of expectations that describe acceptable and unacceptable employee behaviors in the workplace. Policies function as laws within an organization and must be crafted carefully to ensure they are complete, appropriate, and fairly applied to everyone.', simple: 'An organization\'s own rules for employees.' },
        { t: 'note', x: 'Difference between policy and law: ignorance of a policy is an acceptable defense.' },
        { t: 'list', title: 'Criteria for policy enforcement', ord: true, items: ['Dissemination (distribution)', 'Review (reading)', 'Comprehension (understanding)', 'Compliance (agreement)', 'Uniform enforcement'] },
        { t: 'def', term: 'Civil law', def: 'Governs a nation or state; manages relationships/conflicts between organizational entities and people.', simple: 'Disputes between people and organizations.', grp: 'law' },
        { t: 'def', term: 'Criminal law', def: 'Addresses violations harmful to society; actively enforced by the state.', simple: 'Crimes prosecuted by the government.', grp: 'law' },
        { t: 'def', term: 'Private law', def: 'Regulates relationships between individuals and organizations.', simple: 'Rules for dealings between private parties.', grp: 'law' },
        { t: 'def', term: 'Public law', def: 'Regulates the structure/administration of government agencies and relationships with citizens, employees, and other governments.', simple: 'Rules about government and its relationships.', grp: 'law' },
        { t: 'list', title: 'Types of Law', items: ['Civil', 'Criminal', 'Private', 'Public'] }
      ]
    },
    {
      id: 'tp4-4', title: 'Relevant Philippine IT Laws', ref: { f: 'f4', p: '9-18' }, pri: ['memorize', 'exam'],
      blocks: [
        { t: 'p', x: 'Several laws govern information technology in the Philippines, with the Cybercrime Prevention Act of 2012 (RA 10175) being a key piece of legislation. The Data Privacy Act of 2012 (RA 10173) focuses on protecting personal and sensitive personal information. The Department of Information and Communications Technology (DICT), established by RA 10844, oversees the ICT sector, including cybersecurity and data privacy.' },
        { t: 'def', term: 'Cybercrime Prevention Act of 2012 (RA 10175)', def: 'Addresses cybercrimes like illegal access to computer systems, data interference, and cyber-squatting. Key provisions: defines and penalizes various cybercrimes; provides for law enforcement and prosecution of cyber offenses; addresses issues like online libel and illegal access to data.', simple: 'The main anti-cybercrime law (hacking, data interference, cyber-squatting, online libel).', aka: ['RA 10175'], grp: 'phlaw' },
        { t: 'def', term: 'Data Privacy Act of 2012 (RA 10173)', def: 'Protects personal information and sensitive personal information collected and processed by both government and private entities. Key provisions: establishes the National Privacy Commission (NPC) to oversee its implementation; outlines principles for lawful processing of personal data, including consent, transparency, and security.', simple: 'Protects personal data; created the National Privacy Commission.', aka: ['RA 10173'], grp: 'phlaw' },
        { t: 'def', term: 'DICT Act of 2015 (RA 10844)', def: 'Establishes the Department of Information and Communications Technology (DICT) as the primary government agency for ICT matters. Key provisions: oversees development of ICT infrastructure (telecommunications and broadband); regulates ICT services including telecommunications and internet access; promotes cybersecurity and data privacy.', simple: 'Created the DICT to lead government ICT matters.', aka: ['RA 10844', 'Department of Information and Communications Technology Act of 2015'], grp: 'phlaw' },
        { t: 'def', term: 'Freedom of Information (FOI)', def: 'Gives citizens the right to access government information. Requires government agencies to disclose official records and documents, with limited exceptions (e.g., national security). Operationalized by Executive Order No. 2.', simple: 'Citizens can request government records.', aka: ['FOI', 'Executive Order No. 2'], grp: 'phlaw' },
        { t: 'def', term: 'Anti-Bullying Act of 2013 (RA 10627)', def: 'Addresses bullying in schools, including cyberbullying. Requires schools to implement policies to prevent and address bullying; covers online harassment and cyberbullying.', simple: 'Schools must prevent bullying, including online.', aka: ['RA 10627'], grp: 'phlaw' },
        { t: 'def', term: 'Anti-Online Sexual Abuse or Exploitation of Children (OSAEC) Act', def: 'Addresses online sexual abuse and exploitation of children; criminalizes the production and distribution of child pornography and other forms of child sexual exploitation.', simple: 'Protects children from online sexual abuse.', aka: ['OSAEC Act', 'Anti-OSAEC Act'], grp: 'phlaw' },
        { t: 'def', term: 'Electronic Commerce Act of 2000 (RA 8792)', def: 'Recognizes the legal effect, validity, and enforceability of electronic documents and transactions.', simple: 'Electronic documents and transactions are legally valid.', aka: ['RA 8792', 'E-Commerce Act'], grp: 'phlaw' },
        { t: 'def', term: 'Intellectual Property Code of the Philippines (RA 8293)', def: 'Protects copyright and other intellectual property rights, including software.', simple: 'The Philippine IP law (copyright, patents, trademarks — including software).', aka: ['RA 8293', 'IP Code'], grp: 'phlaw' },
        { t: 'def', term: 'Right of Reply Law', def: 'Grants individuals the right to respond to false or misleading information published about them.', simple: 'You may answer false reports about you.', grp: 'phlaw' },
        { t: 'table', title: 'Philippine IT laws at a glance', match: true, head: ['Law', 'Number / Basis', 'Focus'], rows: [
          ['Cybercrime Prevention Act of 2012', 'RA 10175', 'cybercrimes: illegal access, data interference, cyber-squatting, online libel'],
          ['Data Privacy Act of 2012', 'RA 10173', 'personal and sensitive personal information; created the NPC'],
          ['DICT Act of 2015', 'RA 10844', 'establishes the DICT as primary ICT agency'],
          ['Freedom of Information', 'Executive Order No. 2', 'citizens\' right to access government information'],
          ['Anti-Bullying Act of 2013', 'RA 10627', 'bullying in schools, including cyberbullying'],
          ['Anti-OSAEC Act', '—', 'online sexual abuse or exploitation of children'],
          ['Electronic Commerce Act of 2000', 'RA 8792', 'legal validity of electronic documents and transactions'],
          ['Intellectual Property Code', 'RA 8293', 'copyright and other IP rights, including software'],
          ['Right of Reply Law', '—', 'right to respond to false or misleading published information']
        ] }
      ]
    },
    {
      id: 'tp4-5', title: 'Privacy and Identity Theft', ref: { f: 'f4', p: '12-13' }, pri: ['definition', 'process'],
      blocks: [
        { t: 'def', term: 'Privacy', def: 'One of the hottest topics in information security; a "state of being free from unsanctioned intrusion". The ability to aggregate data from multiple sources allows creation of information databases previously impossible, and the number of statutes addressing an individual\'s right to privacy has grown.', simple: 'Being free from unwanted intrusion into your information.' },
        { t: 'def', term: 'Identity Theft', def: 'According to the Federal Trade Commission: occurring when someone uses your personally identifying information, like your name, Social Security number, or credit card number, without your permission, to commit fraud or other crimes.', simple: 'Someone using your personal details to commit fraud.' },
        { t: 'list', title: 'If someone suspects identity theft', ord: true, items: ['Report to the three dominant consumer reporting companies that your identity is threatened', 'Account: close compromised accounts and dispute accounts opened without permission', 'Register your concern with the FTC', 'Report the incident to either your local police or police in the location where the identity theft occurred'] },
        { t: 'src', x: 'These slides come from "Principles of Information Security, 4th Edition" (a U.S. textbook) — the FTC and consumer reporting companies are U.S. institutions.' }
      ]
    }
  ]
});
