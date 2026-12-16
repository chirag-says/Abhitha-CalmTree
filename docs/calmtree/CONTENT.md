# calmtree.in content inventory

Captured 2026-12-16 from the live site using headless Chromium (Playwright) plus WebFetch spot checks. `https://calmtree.in` 301-redirects to `https://www.calmtree.in`, so all paths below are relative to `https://www.calmtree.in`. The site is a client-rendered JS app (Vite bundles under `/assets/`, server functions at `/_serverFn/<hash>`), so content was read from rendered `document.body.innerText` after scrolling.

Conventions:
- Text in quotes or in code-free blocks under a page is verbatim from the rendered page. Line breaks inside headings are rendered as spaces.
- `[inferred]` marks anything I concluded rather than read.
- `[abridged]` marks long legal text where only headings and the business-relevant facts are quoted; the full text is at the URL.
- Nothing was submitted: no form, no account, no consent notice accepted, no checkout.

---

## 1. Site map

### 1a. Public marketing and content pages

| URL | `<title>` | Reached from |
|---|---|---|
| `/` | Calmtree \| Understand yourself better. Bring out your best. | Logo |
| `/for-individuals` | For Individuals \| Calmtree | Header "Individuals", footer "For Individuals" |
| `/for-organizations` | For Organisations \| Calmtree | Header "Organisations", footer "For Organisations" |
| `/partners` | Partners \| Calmtree | Header "Partners" |
| `/humansignals` | Human Signals: ideas on people, work and life \| Calmtree | Header "Human Signals", footer "HumanSignals" |
| `/humansignals?category=mind` (also `choice`, `money`, `business`, `ai-human`) | same | Topic chips on /humansignals |
| `/pricing` | Pricing \| Calmtree | Header "Pricing" |
| `/pricing/individuals` | Pricing for Individuals \| Calmtree | Footer "Pricing", "Buy Category", "View All Category Bundles" |
| `/pricing/organizations` | Pricing for Organisations \| Calmtree | "Plans and pricing" on /resources/workplace-guide only |
| `/how-it-works` | How Calmtree Works \| Calmtree | "See How It Works", footer, Assessments dropdown |
| `/approach` | Our Approach \| Calmtree | Footer "Our Approach", Assessments dropdown |
| `/assessments` | Self-Reflection Assessments \| Calmtree | Dropdown "All assessments", footer "Assessments" |
| `/assessments?free=true`, `?paid=true`, `?category=<name>`, combinations | same | Library filters, category tiles |
| `/assessments/<slug>` (100 pages, listed in section 4d) | `<Assessment name> \| Calmtree` | Library cards |
| `/sample-result` | A sample result \| Calmtree | Footer "Sample report", "See a Sample Result" |
| `/resources` | Resources \| Calmtree | Footer "Guides" |
| `/resources?format=guide`, `?format=article`, `?area=<name>` | Resources \| Calmtree | Resource filters |
| `/resources/workplace-guide` | Workplace measurement guide \| Calmtree | /resources?format=guide |
| `/resources/sample-report` | Sample organisation report \| Calmtree | /resources?format=guide |
| `/resources/ebooks` | Ebooks \| Calmtree Workbooks & Journals | Footer "Ebooks" |
| `/blog` | Blog \| Calmtree | Footer "Blog" |
| `/blog/self-awareness-is-a-skill` | Self-Awareness Is a Skill You Can Build \| Calmtree | /blog, /resources |
| `/blog/how-your-mind-handles-stress` | How Your Mind Handles Stress \| Calmtree | /blog, /sample-result |
| `/blog/understanding-emotions-without-judging-them` | Understanding Your Emotions Without Judging Them \| Calmtree | /blog, /sample-result |
| `/faq` | Frequently asked questions \| Calmtree | Footer "FAQs" |
| `/about` | About Calmtree \| Calmtree | Footer "About Calmtree" |
| `/contact` (also `?kind=partner`, `?kind=demo`) | Contact Calmtree \| Calmtree | Footer "Contact", "Become a Partner", "Book a demo", "Request a Quote" |
| `/decode-your-mind` | Decode Your Mind by Calmtree | Not linked from any page I visited; found only in `/sitemap.xml` |

### 1b. Legal pages (all share a left tab bar with the same 8 links)

| URL | `<title>` | Footer label |
|---|---|---|
| `/privacy-policy` | Privacy notice for individuals \| Calmtree | Privacy Policy |
| `/terms` | Terms of Use \| Calmtree | Terms of Use |
| `/refunds` | Refunds and Cancellations \| Calmtree | Payments & Refunds |
| `/disclaimer` | Disclaimer \| Calmtree | Educational Use & Disclaimers |
| `/data-rights` | Your Data and Rights \| Calmtree | Data Protection (DPDP) |
| `/privacy/workplace` | Workplace privacy notice \| Calmtree | Workplace privacy |
| `/cookies` | Cookie Policy \| Calmtree | Cookies |
| `/dpa` | Data Processing Terms \| Calmtree | Data processing terms |

### 1c. Auth and app pages

| URL | `<title>` | Notes |
|---|---|---|
| `/login?mode=individual` | Sign in \| Calmtree | Header "Log In"; redirects to `&redirect=%2Fdashboard` |
| `/login?mode=org` | Sign in \| Calmtree | "Log In" on /for-organizations |
| `/signup` | Get started \| Calmtree | Header "Get Started"; becomes `/signup?next=%2Fdashboard` |
| `/signup/individual?next=%2Fdashboard` | Create your account \| Calmtree | |
| `/signup/organisation` | Set up your organisation \| Calmtree | becomes `?next=%2Forg%2Fonboarding` |
| `/forgot-password` | Reset your password \| Calmtree | |
| `/cart` | Your cart \| Calmtree | Reached by "Buy Category" |
| `/dashboard`, `/dashboard/data`, `/org/onboarding` | Sign in \| Calmtree | Login wall: redirect to /login |

### 1d. Other

- `/robots.txt`: `Allow: /`, `Disallow: /api/`, `Sitemap: https://calmtree.in/sitemap.xml`.
- `/sitemap.xml` lists only 7 URLs: `/`, `/about`, `/contact`, `/decode-your-mind`, `/privacy-policy`, `/terms`, `/for-organizations` (on the apex domain, which 301s to www).
- 404 page (tested `/guides`, `/signals`, `/workplace-guide`, `/nonexistent-page-404`): title "Calmtree | Understand Your Mind. Improve Your Life.", body "404 / Page not found / The page you're looking for doesn't exist or has been moved. / Go home".
- External sites linked: `https://www.humansignals.in` (articles), YouTube and Instagram (only from /decode-your-mind), WhatsApp/LinkedIn/Facebook share links (blog posts).

---

## 2. Navigation

### 2a. Header (desktop, left to right)

1. Logo: round badge image `/brand/logo-64w.webp` (alt "Calmtree logo") + wordmark "Calmtree" → `/`
2. "Assessments" (dropdown button, chevron)
3. "Individuals" → `/for-individuals`
4. "Organisations" → `/for-organizations`
5. "Partners" → `/partners`
6. "Human Signals" → `/humansignals`
7. "Pricing" → `/pricing`
8. CTA (outlined): "Log In" → `/login?mode=individual`
9. CTA (filled green): "Get Started" → `/signup`

A cart count badge ("1") appears next to "Log In" once something is in the cart.

### 2b. "Assessments" dropdown (order as rendered)

- "All assessments" / "Every area in one library" → `/assessments`
- "How Calmtree Works" / "From a question to a next step" → `/how-it-works`
- "Our Approach" / "How the assessments are made, and their limits" → `/approach`
- Then the 10 areas: "Self-Awareness", "Emotional Strength", "Relationships", "Workplace", "Leadership", "Founders", "Gen Z & Digital Life", "Career Direction", "Family & Parenting", "Life Transitions" → `/assessments?category=<full category name>`

Full category names used in URLs: "Self-Awareness & Personality", "Emotional Strength & Everyday Mind", "Relationships & Emotional Connection", "Workplace Effectiveness", "Leadership & Teams", "Founders & Entrepreneurship", "Gen Z & Digital Life", "Career Direction", "Family & Parenting", "Life Transitions & Healthy Ageing".

### 2c. Mobile (390px)

"Open menu" button opens a panel with an "ASSESSMENTS" group (All assessments, How Calmtree Works, Our Approach, then the 10 areas in the dropdown order), then Individuals, Organisations, Partners, Human Signals, Pricing, Log In, Get Started.

### 2d. Footer (dark green band, identical on every page)

Brand block: logo, "Calmtree", "Understand · Reflect · Grow", "Self-reflection assessments for individuals and confidential workplace insights for organisations."

| Explore | Resources | Company | Legal |
|---|---|---|---|
| For Individuals → /for-individuals | Guides → /resources | About Calmtree → /about | Privacy Policy → /privacy-policy |
| For Organisations → /for-organizations | FAQs → /faq | How Calmtree Works → /how-it-works | Terms of Use → /terms |
| Assessments → /assessments | Blog → /blog | Our Approach → /approach | Payments & Refunds → /refunds |
| Pricing → /pricing/individuals | Ebooks → /resources/ebooks | Contact → /contact | Educational Use & Disclaimers → /disclaimer |
| Sample report → /sample-result | HumanSignals → /humansignals | | Data Protection (DPDP) → /data-rights |

Disclaimer line: "Calmtree assessments and content are educational self-reflection resources. They do not provide diagnosis, treatment, emergency support or a substitute for qualified professional care."

Bottom bar: "© 2026 Calmtree" · "Workplace privacy" → /privacy/workplace · "Cookies" → /cookies · "Data processing terms" → /dpa

No social media links, email, phone or address in header or footer.

### 2e. Cookie banner (every page until dismissed)

"Analytics is optional" / "We would like to count page views and which features get used, so we know what to improve. No session recording, no advertising, no tracking across other sites. The site works the same either way." Buttons: "Allow analytics", "No thanks". Link: "What we store" → /cookies.

---

## 3. Pages, section by section

### 3.1 Home `/`

Meta description: "Short self-reflection assessments across ten areas of life, practical insights and a Journey Book for individuals, and a confidential workplace programme for organisations." og:title "Calmtree | Understand yourself better." og:description "Self-reflection assessments for individuals and confidential workplace insights for organisations."

1. Hero (image right: `/brand/v3-home-hero.webp`, "A large tree on a green hill at sunrise.")
   - Eyebrow: "SELF-AWARENESS FOR EVERYDAY LIFE"
   - H1: "Understand yourself better." / "Grow into your best self." (second line in green)
   - Body: "Thoughtful self-reflection assessments to help you understand your emotions, relationships and everyday behaviour — and make more intentional choices."
   - CTAs: "Start 3 Free Assessments" → /assessments?free=true (filled); "See How It Works" → /how-it-works (outlined, play icon)
   - Ticks: "Quick & Easy" · "Personalised Insights" · "Practical Next Steps"
2. Free assessments band (gift icon)
   - H2: "Start with 3 Free Assessments"
   - Body: "Get a personal glimpse into your mindset, emotions and life patterns."
   - Cards (each with "Start Free"):
     - "Burnout Risk Check" / "How close to burnout are you?" → /assessments/burnout-risk-check
     - "Relationship Health Check" / "How healthy is your closest relationship?" → /assessments/relationship-health
     - "Career Satisfaction Index" / "How aligned is your career with your values?" → /assessments/career-satisfaction
3. H2: "Explore More on Calmtree"; link "Browse All Assessments (100)" → /assessments
   - 10 coloured icon tiles: "Emotional Strength", "Family & Parenting", "Self-Awareness", "Workplace", "Relationships", "Life Transitions", "Career Direction", "Leadership", "Founders", "Gen Z & Digital Life" → category filter URLs
4. Three-up band:
   - "Know Yourself Better" / "Gain clarity on your strengths and patterns."
   - "Make Meaningful Choices" / "Apply insights at work, in relationships and life."
   - "Keep Growing" / "Build greater awareness, balance and resilience."
5. Footer.

### 3.2 For Individuals `/for-individuals`

1. Hero (image `/brand/v3-ind-hero-1462w.webp`, "A man looks up thoughtfully among green trees.")
   - Eyebrow/breadcrumb: "Individuals"
   - H1: "For Individuals"
   - Body: "Know yourself better, build inner strength and make more confident life and career choices."
   - Four benefit chips: "Gain Clarity on what matters" · "Build Emotional Resilience" · "Make Better Life & Career Choices" · "Grow at Your Own Pace"
2. Free band (image `/brand/v3-ind-free-1425w.webp`, "A woman with her eyes closed, smiling in the sun.")
   - H2: "Start with 3 Free Introductory Assessments"
   - Body: "Explore key aspects of yourself with three carefully chosen assessments."
   - CTA: "Start Free Assessments" → /assessments?free=true
3. H2: "What You Get with Every Assessment" (image `/brand/v3-ind-laptop-668w.webp`, no alt)
   - "Your Reflection Profile" · "Key Insights & Patterns" · "Your Strengths & Growth Areas" · "Practical Suggestions"
4. H2: "Explore Our Assessment Categories": the 10 category tiles (same order as home).
5. Closing band: "Complete each assessment in 3–5 minutes" / "Get personalised insights you can use."

### 3.3 For Organisations `/for-organizations`

1. Hero (image `/brand/v3-org-hero-888w.webp`, "Four colleagues smile at a laptop around an office table.")
   - Eyebrow: "FOR ORGANISATIONS"
   - H1: "Understand your workplace. Build stronger teams."
   - Body: "A simple, evidence-informed programme to explore workplace patterns, track progress and identify areas for improvement."
   - CTA: "Explore Workplace Programme" → /for-organizations#programme
   - Header "Log In" on this page points to /login?mode=org.
2. Three benefits:
   - "Understand Workplace Patterns" / "Get a clear view of strengths and areas of focus across teams."
   - "Track Change Over Time" / "See how people and teams progress across the year."
   - "Identify Opportunities to Improve" / "Turn insights into practical workplace interventions."
3. H2: "How the Programme Works" / "A simple, four-round annual programme to create a meaningful and ongoing view of your workplace."
   - "Foundation Scan" / "A baseline assessment to understand the current workplace landscape."
   - "Pulse 1 (Quarter 2)" / "A short, focused check‑in to track progress and changes."
   - "Pulse 2 (Quarter 3)" / same text
   - "Pulse 3 (Quarter 4)" / same text
4. H2: "10 Workplace Dimensions We Assess" / "A practical, well-rounded view of key factors that shape a healthy and high-performing workplace."
   - "Leadership & Trust" / "Clarity and trust in senior leadership."
   - "Manager Effectiveness" / "Direct manager support, feedback and listening."
   - "Communication & Transparency" / "Timely, usable organisational communication."
   - "Role Clarity & Accountability" / "Expectations, ownership and decision rights."
   - "Collaboration & Teamwork" / "Support and resolution across teams."
   - "Workload & Wellbeing" / "Manageable workload, recovery and support."
   - "Psychological Safety & Inclusion" / "Speaking up and respectful participation."
   - "Engagement & Purpose" / "Meaning, motivation and contribution."
   - "Growth & Recognition" / "Learning, recognition and advancement clarity."
   - "Change Readiness & Agility" / "Support and adaptation through change."
5. H2: "Simple, Transparent Pricing" / "Per employee per assessment, with four rounds annually (Foundation + 3 Pulses)."
   - Table "Team Size (No. of Employees) | Price per Employee per Assessment": Up to 15 ₹200 · 16 – 50 ₹180 · 51 – 100 ₹170 · 101 – 250 ₹160 · 251+ ₹150
   - "4 rounds annually | GST extra"
   - CTA: "Get Started for Your Organisation" → /signup/organisation

### 3.4 Partners `/partners`

1. Hero (image `/brand/v3-partners-hero-910w.webp`, "Two people in suits shake hands.")
   - Eyebrow: "PARTNER WITH US"
   - H1: "Grow with Calmtree."
   - Body: "Help organisations understand their people better while creating new business opportunities for your practice or business."
   - CTAs: "Become a Partner" → /contact?kind=partner; "Enquire Now" → /contact?kind=partner
2. "Who can partner?": "HR & OD Consultants" · "Management Consultants" · "HR Tech & L&D Companies" · "Business Associations"
3. "Why partner with Calmtree?": "Expand your service offerings" · "Create new business opportunities" · "Offer a scalable digital solution" · "Build recurring revenue"
4. "Partnership options":
   - "Referral Partner" / "Introduce organisations to Calmtree"
   - "Business Partner" / "Actively promote and generate customers"
   - "Implementation Partner" / "Support onboarding and adoption"
5. Closing: "Let’s build stronger workplaces together." CTA "Become a Partner" → /contact?kind=partner

### 3.5 Human Signals `/humansignals`

Content is pulled from `GET /api/humansignals`; article cards link out to humansignals.in.

1. Hero (image `/brand/v3-hs-hero.webp`, "A cup of tea beside a stack of books on a table among plants.")
   - Eyebrow: "HUMAN SIGNALS"
   - H1: "Ideas, Insights and Perspectives on People, Work and Life."
   - Body: "Short, practical and research-informed reads to help you understand yourself, build better relationships, work more effectively and live with greater balance."
   - Topic chips: "Mind" · "Choice" · "Money" · "Business" · "AI + Human" · "All Topics" → /humansignals?category=…
2. "Featured Reads" with search input (placeholder "Search articles, topics or keywords"). Three cards, each "2 min read", "Read Insight", "(opens on HumanSignals.in in a new tab)":
   - Mind: "Who Are You When Your Job Title Disappears?" / "Work gives us more than income. Sometimes it gives us our name."
   - Choice: "Why Intelligent People Make Irrational Decisions" / "Intelligence improves reasoning. It does not remove the machinery that produces bias."
   - Money: "Why People With Enough Money Still Feel Financially Insecure" / "Security is partly a number and partly a story the mind tells about the number."
3. "Explore More Insights" / "Browse all 50 articles on HumanSignals, across Mind, Choice, Money, Business and AI + Human." Button "View All Articles" → https://www.humansignals.in/signals
4. "Topics on HumanSignals": Mind, Choice, Money, Business, AI + Human, each "10 articles" → humansignals.in/signals?category=…
5. "Turn Insight into Self-Understanding" / "Explore a relevant Calmtree assessment and get your personalised insights." CTA "Explore Assessments" → /assessments

Topic filter pages show "10 of 50 articles" and a one-line topic description:
- Mind: "Psychology, emotions, identity, relationships, ageing, purpose."
- Choice: "Behavioural science, decision-making, biases, habits and judgement."
- Money: "Financial behaviour, spending, saving, security, status and retirement."
- Business: "Consumer, founder and workplace psychology."
- AI + Human: "Trust, autonomy, cognition and behaviour around AI."

Full list of the 50 article titles shown (all link to `https://www.humansignals.in/signals/<slug>`):
- Mind: Who Are You When Your Job Title Disappears? · Why We Know What to Do — and Still Don't Do It · Why Success Eventually Stops Feeling Like Success · Why We Still Seek Approval When We No Longer Need It · The Psychology of Starting Again After 50 · Why Regret Often Hurts More Than Failure · Why Some People Adapt to Change Better Than Others · Why We Compare Ourselves Even When We Know Better · Why Familiar Unhappiness Can Feel Safer Than Change · Why Purpose Becomes More Important as We Grow Older
- Choice: Why Intelligent People Make Irrational Decisions · Why Losing ₹10,000 Hurts More Than Gaining ₹10,000 Feels Good · Why Too Many Choices Can Make Us Choose Nothing · Why the First Number You See Changes What You Decide · Why We Look for Evidence That Proves Us Right · Why Doing Nothing Often Feels Safer Than Making a Decision · Why We Make Different Decisions When the Same Facts Are Framed Differently · Why Urgency Makes Us Choose Differently · Why We Copy Other People When We Are Unsure · Why Today's Reward Often Beats Tomorrow's Bigger Reward
- Money: Why People With Enough Money Still Feel Financially Insecure · Why Retirement Changes Our Relationship With Spending · Why ₹1 Lakh Earned Feels Different From ₹1 Lakh Inherited · Why We Hold Losing Investments Longer Than We Should · Why Lifestyle Inflation Happens Almost Invisibly · Why Couples Fight About Money Even When They Have Enough · Why Market Falls Make Rational Investors Irrational · Why We Spend More Easily With Cards Than Cash · Why Wealth Is Often About Status Rather Than Consumption · Why Some People Cannot Give Themselves Permission to Spend
- Business: Why ₹999 Feels Different From ₹1,000 · Why Customers Trust Reviews Written by Complete Strangers · Why Free Can Sometimes Make a Product Harder to Sell · Why Customers Say They Want Choice but Often Buy Less When Given More · Why Customers Abandon Purchases They Had Already Decided to Make · Why Premium Pricing Can Sometimes Increase Demand · Why Founders Become Emotionally Attached to Bad Ideas · Why Employees Stop Speaking Even When Leaders Ask for Feedback · Why Customers Remember How You Made Them Feel More Than What You Said · Why People Resist Change Even When the New System Is Better
- AI + Human: Why We Trust AI Even When We Know It Can Be Wrong · When Personalisation Stops Feeling Helpful and Starts Feeling Creepy · Does AI Make Us Think Less — or Think Better? · Why People Tell AI Things They Wouldn't Tell Another Person · Can an AI Make You Doubt Your Own Judgement? · Why Polite and Friendly AI Feels More Intelligent · What Happens When AI Always Agrees With Us? · Will We Lose Skills Because AI Makes Them Unnecessary? · Why Some People Welcome AI While Others Fear It · What Should Humans Continue Doing Even When AI Can Do It Better?

### 3.6 Pricing `/pricing`

1. Hero (image `/brand/v3-pricing-hero.webp`): eyebrow "PRICING"; H1 "Simple, Transparent Pricing"; body "Start with free assessments, explore individual assessments or choose a category bundle."
2. "For Individuals" / "Explore, reflect and gain insights into what matters to you."
   - "10 Free Assessments" / "Try them at no cost to experience Calmtree." / "Free" / CTA "Start Free" → /assessments?free=true
   - "Single Assessment" / "Choose any assessment from our library of 100." / "₹299" / "GST extra" / CTA "Buy Assessment" → /assessments
   - "Category Bundle" / "Get all 9–11 assessments in a category (e.g., Relationships, Workplace, Leadership)." / "₹1,999" / "GST extra" / CTA "Buy Category" → /pricing/individuals
3. "For Organisations" / "A structured workplace assessment programme to understand, track and improve team effectiveness."
   - "Four assessment rounds annually: Foundation Scan + 3 Quarterly Pulses" · "10 Workplace Dimensions"
   - Table "Number of Employees | Price per Assessment (per employee)": Up to 15 ₹200 · 16 – 50 ₹180 · 51 – 100 ₹170 · 101 – 250 ₹160 · 251+ ₹150
   - "Annual cost = Price per assessment × 4 rounds × Number of employees|GST extra"
4. Trust strip: "Secure & Private" / "Your data is protected and used only as stated." · "Non-Clinical" / "For self-reflection, learning and workplace insights." · "Evidence-Informed" / "Built on established psychological principles." · "Practical & Actionable" / "Clear insights you can apply in real life and at work."

### 3.7 Pricing for Individuals `/pricing/individuals`

- Eyebrow "INDIVIDUAL ASSESSMENT PRICING"; H1 "Choose what matters to you."; body "Start with free self-reflection or explore a topic in greater depth."
- "INTRODUCTORY" / "FREE" / "10 introductory assessments" / "Explore Calmtree at no cost" / CTA "Start Free" → /assessments
- "SINGLE ASSESSMENT" / "₹299" / "One assessment of your choice" / "Personal insights and next steps" / CTA "Choose Assessment" → /assessments
- "CATEGORY BUNDLE" / "₹1,999" / "One full assessment category" / "Approx. 9–11 assessments" / CTA "Choose Category" → /assessments
- "All prices are exclusive of applicable taxes (GST extra)."
- "No full-library pass. Purchases provide access according to the applicable product terms." ("product terms" → /refunds)

### 3.8 Pricing for Organisations `/pricing/organizations`

- Eyebrow "FOR ORGANISATIONS"; H1 "People Insights for a Healthier, High-Performing Workplace"; body "A simple, psychology-informed assessment programme that helps you understand your people, strengthen culture and drive performance."
- Chips: "Annual programme (4 assessment rounds)" · "Actionable people and team insights" · "Build a healthier, more engaged culture" · "Secure, confidential and educational only"
- "Workplace Assessment Programme" / "Foundation Scan + 3 Quarterly Pulses | Track progress, identify opportunities and take focused action through the year."
- "What’s Included": "Foundation Scan (baseline insights)" · "3 Quarterly Pulses (track change and impact)" · "Aggregated Reports (group findings only)" · "Organisation Dashboard (scores, trends and key priorities)" · "Suggested Improvements (with practical next steps)"
- "Prices by organisation size":

| Organisation Size (Number of Employees) | Price per Assessment (per Employee) | Annual Programme Price (4 Rounds per Employee) |
|---|---|---|
| Up to 15 | ₹200 (—) | ₹12,000 |
| 16 – 50 | ₹180 (10% Off) | ₹36,000 |
| 51 – 100 | ₹170 (15% Off) | ₹68,000 |
| 101 – 250 | ₹160 (20% Off) | ₹1,60,000 |
| 251+ | ₹150 (25% Off) | Based on actual employee count |

  The annual figures equal price × 4 × the top of each band (e.g. 200 × 4 × 15 = 12,000) [inferred].
- CTAs: "Get Started" → /signup/organisation; "Request a Quote" → /contact?kind=demo
- "Minimum price per assessment: ₹150." "Taxes extra (GST as applicable) on all prices."

### 3.9 How Calmtree Works `/how-it-works`

1. Eyebrow "HOW CALMTREE WORKS"; H1 "A simple, thoughtful process for meaningful insights."; body "Take an assessment, understand your results and turn insights into positive action — for yourself or your team." (image `/brand/v3-how-hero-888w.webp`)
2. "For Individuals" / "Understand yourself better, gain clarity and take small, practical steps towards growth."
   - Step 1 "Choose an Assessment" / "Pick from 100 self-reflection assessments across 10 life areas."
   - Step 2 "Take the Assessment" / "Answer a short set of questions (3–5 minutes)."
   - Step 3 "Get Your Insights" / "Receive your personal reflection profile with strengths and growth areas."
   - Step 4 "Take Meaningful Steps" / "Use practical suggestions to build awareness and make better choices."
3. "For Organisations" / "Gain a clear, evidence-based view of your workplace and build a healthier, higher-performing team."
   - Step 1 "Set Up Your Programme" / "Register your organisation and onboard your team (quick and simple)."
   - Step 2 "Run the Assessments" / "A structured programme with four rounds — a Foundation Scan and three quarterly pulses."
   - Step 3 "Get a Consolidated Report" / "Receive department and organisation insights across 10 workplace dimensions, with trends over time."
   - Step 4 "Take Focused Action" / "Use the insights to strengthen team effectiveness, wellbeing and workplace culture."
4. Trust strip: "Private & Secure" / "Your data is protected and used only as stated." · "Non-Clinical" / "For self-reflection, learning and workplace insights (not a diagnostic service)." · "Evidence-Informed" / "Built on established psychological principles and best practices." · "Practical & Actionable" / "Clear, easy-to-use insights you can apply in real life and at work."
5. "Ready to begin?" / "Explore assessments for yourself or get your organisation started." CTAs "Explore Assessments" → /assessments; "Register Your Organisation" → /signup/organisation

### 3.10 Our Approach `/approach`

1. Eyebrow "OUR APPROACH"; H1 "A Human-Centred, Evidence-Informed Approach"; body "We combine psychological principles, real-life relevance and practical insights to help individuals and organisations understand, reflect and grow."
2. Four pillars: "Rooted in Psychology" / "Built on established psychological concepts and research." · "Real-Life & Relatable" / "Designed for everyday challenges at home, work and life transitions." · "Insight to Action" / "Gives you clear, practical steps for personal and team growth." · "Non-Clinical & Educational" / "A self-reflection platform for learning, awareness and positive change."
3. Cycle: "Understand" / "Gain awareness of your patterns" · "Reflect" / "See your strengths and growth areas" · "Grow" / "Take small, meaningful steps forward"
4. "The Calmtree Difference": "Comprehensive–100 self-reflection assessments across 10 life areas." · "Practical–Easy to use, clear insights and actionable suggestions." · "Workplace Ready–A structured programme for teams and organisations." · "Privacy First–Your data is protected and used only as stated." · "Built for India–Culturally relevant, inclusive and applicable across diverse settings."
5. "Our Commitment": "Your Privacy" / "Respected and protected" · "Your Growth" / "Supported with meaningful insights" · "Wellbeing for All" / "Individuals, teams and workplaces"

### 3.11 Assessment Library `/assessments`

- Breadcrumb "Individuals"; H1 "Assessment Library"; body "Explore 100 self-reflection assessments across 10 life areas." (image `/brand/v3-lib-hero.webp`)
- Stats: "100 Assessments" · "10 Categories" · "10 Free Assessments"
- Search placeholder: "Search assessments (e.g., stress, leadership, relationships...)"; Sort select "Most Relevant" / "Title A–Z"; view toggle "Grid" / "List"
- "Browse by Category" with counts: All Assessments 100 · Emotional Strength 10 · Family & Parenting 10 · Self-Awareness 10 · Workplace 10 · Relationships 11 · Life Transitions 10 · Career Direction 10 · Leadership 9 · Founders 10 · Gen Z & Digital Life 10
- Tabs: "All Assessments (100)" · "Free Assessments (10)" → ?free=true · "Paid Assessments (90)" → ?paid=true
- Cards: free cards carry a "Free" badge and "Start Free"; paid cards show "Start Assessment". Every card shows "3–5 mins". 6 cards per page, button "Load More Assessments".
- "Category Bundles" / "Get a deeper understanding with a full category bundle (10 assessments)." Three shown: "Emotional Strength / 10 Assessments / ₹1,999 / Buy Category", "Self-Awareness / 10 Assessments / ₹1,999 / Buy Category", "Workplace / 10 Assessments / ₹1,999 / Buy Category"; link "View All Category Bundles" → /pricing/individuals

### 3.12 Assessment detail `/assessments/<slug>` (template, same on all 100)

Example: Burnout Risk Check (image `/brand/ref-intro-hero-678w.webp`, "A brass compass resting on a mossy rock.")
- "Back to Assessments" → /assessments; category label ("Emotional Strength")
- H1: assessment name; sub-heading: tagline ("How close to burnout are you?"); description ("A quick, situational self-check on your burnout risk. Ten honest questions, instant results, completely private.")
- Three benefits: "Understand Yourself" / "Recognise your strengths, patterns and blind spots." · "Gain Clarity" / "Make sense of your thoughts, feelings and responses." · "Get Practical Insights" / "Simple, actionable suggestions to help you grow."
- "About This Assessment": "Questions 10" · "Time to Complete 3 to 5 minutes" · "What You'll Get": "Your personal profile" · "Key insights in simple language" · "Practical growth suggestions"
- Free: button "Start Assessment". Paid: block "Unlock this assessment" / "₹299 + GST for this one, or ₹1,999 + GST for every assessment in its area, for 12 months. Sign in first, so your result has somewhere to live." / "Sign in to continue" → /login?redirect=%2Fassessments%2F<slug>
- "See a Sample Result" → /sample-result
- Reassurance: "Your Privacy Matters" / "Your responses are confidential, securely stored and used only to generate your insights." · "Educational Only" / "For self-reflection and personal growth." · "Not a Diagnosis" / "This is not a clinical or medical assessment." · "A Safe Space" / "Take it at your own pace, anytime, anywhere." · "Retake & Track" / "You can retake this assessment after 30 days to see your growth."

### 3.13 Sample result `/sample-result`

- Breadcrumb "Assessments › Burnout Risk Check › Sample report"; buttons "Download Report (PDF)" (not clicked) and "Take this one yourself" → /assessments/burnout-risk-check
- Intro: "A sample report: a real assessment scored by the same engine your answers go through. Only the answers are invented: nobody actually took this."
- Eyebrow "SAMPLE RESULT · BURNOUT RISK CHECK"; H1 "Your Personal Insights"; body "A snapshot of your thinking, emotional and behavioural patterns, with practical ways to build greater clarity and growth." (image `/brand/result-tree.webp`)
- "YOUR REFLECTION PROFILE" / "Overloaded Achiever" / "Emotional Strength"
- In-page nav: At a Glance · Key Dimension Scores · What to Focus On Next · Your Growth Actions · What this may mean · When to check again · Related in this area
- "At a Glance": "30 out of 50". "In Short": "Your answers describe someone still delivering while running short on what makes delivering sustainable. Recovery is not keeping up with demand, and the effort each day asks of you is rising. This is not a judgement about how capable you are. It is the pattern that usually comes before people start describing themselves as burnt out, and it is considerably easier to change now than later."
- "Key Dimension Scores": "Each bar is one part of Burnout Risk Check, scored only from the questions that belong to it. On this assessment the lower end is the healthier one, so a fuller bar is where the pressure sat." Bars (all 50%): Recovery, Energy, Exhaustion, Detachment, Engagement, Self-pressure, Efficacy, Sustainability, Emotional Load. "Your answers sat at much the same level across all of these."
- "What to Focus On Next": "What are you protecting by holding this pace, and who else actually believes it needs protecting?" · "What would you say to someone you care about if they described this month to you?"
- "Your Growth Actions":
  1. "TODAY" / "Name one thing you will not do this week, and tell whoever needs to know. Removing something is the action that reliably works at this point; adding a technique on top usually is not."
  2. "THIS WEEK" / "For four days, note when your energy actually drops. Most people are wrong about where the cost is coming from, and the wrong thing gets protected as a result."
  3. "THIS MONTH" / "Have one conversation about your load with the person who can change it. Not a complaint: a specific request with a number in it."
- "What this may mean": "Overloaded Achiever is band II of IV, counted from the harder end, where IV is the steadiest. On this assessment the lower end is the healthier one."
- "When to check again": "Check again in four weeks, after you have changed something. Retaking without a change measures the same month twice." / "A retake is compared against your own earlier result on this assessment, never against anyone else."
- "Related in this area" / "Other ways into the same part of life.": Stress Level Check, Work-Life Harmony Check, Screen Dependency Score (each "Take it")
- "Getting support: If this has been going on for months, or if it is showing up in your sleep, your body or your relationships, speaking to a doctor or a mental health professional is the appropriate next step rather than an overreaction."
- "Recommended for You" / "Continue your growth journey with these curated resources.": "Article: How Your Mind Handles Stress" · "Article: Understanding Your Emotions Without Judging Them" · "Guide: Our approach"
- "Educational Use Only: This assessment is for self-reflection and personal development. It is not a clinical, diagnostic or treatment tool and does not replace professional advice."
- Collapsible "How this was measured" (Show/Hide): "WHAT IT SET OUT TO MEASURE" / "Helps users reflect on emotional exhaustion, detachment, recovery and whether their current pace feels sustainable." · "WHERE THE NUMBER CAME FROM" / "Answers are scored on a fixed scale and added up. This sample answered the middle option on every question, which came to 30 out of 50 and fell in the Overloaded Achiever band. You answered 10 of 10 questions." · "WHO ANSWERED" / "You did. This is a self-assessment: it records how you saw things on the day you answered, not an observation of you by anyone else." · "WHAT CAN MOVE IT" / "Answers of this kind shift with the week you are having, with how generously you are reading yourself that day, and with where you were when you answered. A different score a month from now is as likely to mean something changed as it is to mean the first one was wrong, which is why a retake is worth more after 30 days than after a few." · "WHERE THE WORDS CAME FROM" / "The interpretation and guidance above come from Calmtree's reviewed result library, which is versioned and published per assessment rather than edited in place." · "WHAT IT IS NOT" / "Not a diagnosis, not a clinical screen, and not a measure of anyone but you. Psychology education — not medical or counselling advice."

### 3.14 Resources `/resources`

1. Eyebrow "RESOURCES HUB"; H1 "Practical Ideas for a More Balanced and Fulfilling Life"; body "Articles, guides, tools and learning resources to help you understand yourself, build better relationships and grow in life and work." Pills: "Read" · "Download" · "Learn" · "Reflect" (image `/brand/ref-hub-hero-597w.webp`)
2. Area filter chips: All Resources, Self-Awareness, Emotional Strength, Relationships, Workplace, Leadership, Founders, Gen Z & Digital Life, Career Direction, Family & Parenting, Life Transitions (→ /resources?area=…)
3. "Featured Insight": Self-Awareness · 2 min read · "Self-Awareness Is a Skill You Can Build" / "Self-awareness is not a fixed trait you are born with or without. It is a set of habits, and small changes compound." / "By Alok Jha" / "10 Jul 2026" / "Read Article"
4. "Latest Articles & Insights" (search "Search resources", "View All Articles" → /blog): the other two blog posts.
5. Format tiles: "Guides" / "Deeper learning with actionable ideas" (→ /resources?format=guide) · "Mini-Learning" / "Short lessons for everyday life" (no link) · "Reflection Exercises" / "Prompts to help you think and grow" (no link)
6. "From HumanSignals" / "Understanding why we do what we do" / "Explore More on HumanSignals" → https://www.humansignals.in/
7. "Related Assessments" / "Go deeper with Calmtree assessments on topics from this page." chips → category pages.

`?format=guide` lists "5 resources": "Our approach" / "How the assessments are made, how insights are generated, and what Calmtree is not." · "Workplace measurement guide" / "The year in four survey rounds, the workplace dimensions, and how employees' answers are protected." · "Sample organisation report" / "What leaders see after a Foundation Scan, built from an illustrative company." · "Sample individual result" / "A real report for one assessment, answered with sample answers, so you can see the format." · "Frequently asked questions" / "Privacy, pricing, what a result means, and how the organisation programme runs." `?format=article` lists "3 resources" (the three blog posts).

### 3.15 Workplace measurement guide `/resources/workplace-guide`

- Eyebrow "WORKPLACE MEASUREMENT GUIDE"; H1 "A year of listening, in four rounds."; body "What the programme measures, how employees take part, what leaders see, and what it will not do."
- "The year": "The programme runs as 4 survey rounds, one a quarter: the Foundation Scan, then a pulse each quarter after it. The same 10 anchor questions appear in every round, so the year can be compared round by round."
  - "QUARTER 1 / Foundation Scan / 30 questions, three for each of the 10 dimensions. It sets the baseline and the Workplace Index."
  - "QUARTER 2 / Pulse 1 / 14 questions: the anchors again, and whether what you have changed since is visible to people." (Quarter 3 Pulse 2, Quarter 4 Pulse 3: same text)
  - "A Focused Deep Dive is an optional paid add-on, one extra round beside the programme: the anchors plus five questions on one area you choose (manager deep dive, workload & sustainable work, change & communication)."
- "The 10 dimensions": same 10 names and descriptions as /for-organizations (without trailing full stops).
- "How employees take part": "Each person gets a secure personal link by email; no account is needed. Before answering they read what the survey is for, who sees what, how long answers are kept and where to get support, and they agree to take part. Every question can be answered "not applicable", and a written comment is always optional." / "Responses are confidential rather than anonymous: the link lets us stop duplicates and send reminders, but answers are stored apart from who gave them, and no one at the organisation can see an individual's answers."
- "What leaders see": "Scores out of 100 for each dimension, a Workplace Index from each Foundation Scan, and a Pulse Trend Index that follows the anchors across every round. The two indices are kept apart because they are built from different questions." / "Results appear only for groups of at least 7 people who responded. Smaller groups are combined, and any figure that could be worked out from the others is withheld too. Department views follow the same rule. Comments are read by a person, stripped of anything identifying, and shared only as themes." / "Reports cover the year: an executive snapshot, an organisational diagnostic, a quarterly pulse report and an annual review, each with suggested improvements to discuss. See the sample report."
- "What it will not do": "Show any individual's answers, scores or comments, at any price." · "Support decisions about one person's hiring, pay, promotion or employment." · "Diagnose anyone, or say why a score moved. It describes; people explain." · "Forecast where scores will go."
- CTAs: "Book a demo" → /contact?kind=demo; "Plans and pricing" → /pricing/organizations

### 3.16 Sample organisation report `/resources/sample-report`

- Banner: "Illustrative · synthetic data. Meridian Components Pvt Ltd is an illustrative company and every figure on this page is made up to show the format. It is not a benchmark and not a real organisation's results."
- "Print or save as PDF"; "Executive Snapshot" / "Foundation Scan · Q1 baseline, illustrative October 2026" / "Meridian Components Pvt Ltd (illustrative)"
- Facts: Eligible employees 100 · Completed responses 82 · Participation 82% · Instrument version foundation-scan-v1.0 · Smallest group reported 7 · Data Synthetic
- Privacy note: "Privacy: group results only. Any figure based on too few people to protect their identity is withheld, as is any figure that could be worked out from the others by subtraction. No individual's answers appear anywhere in this report."
- "Calmtree workplace surveys are a structured employee feedback and organisational reflection tool. They are not clinical tests, do not diagnose stress, burnout or any condition, and must not be used for hiring, appraisal, promotion, discipline or termination."
- "These questions are a pilot design, not a psychometrically validated assessment. The Workplace Index is a descriptive pilot index and the bands are narrative heuristics rather than population norms. Read the results as a prompt for a conversation with your people, not as a measurement of them."
- "Workplace Index 72.5/ 100" / "The average of the 10 dimension scores from the Foundation Scan, each weighted equally. A descriptive index for comparing this organisation with itself over time, not a norm or a benchmark."
- Dimension scores (illustrative): Leadership & Trust 78 · Manager Effectiveness 68 · Communication & Transparency 72 · Role Clarity & Accountability 76 · Collaboration & Teamwork 82 (Favourable) · Workload & Wellbeing 61 (Attention recommended) · Psychological Safety & Inclusion 70 · Engagement & Purpose 79 · Growth & Recognition 65 · Change Readiness & Agility 74 (all others "Relative strength")
- "Where to look first": Workload & Wellbeing 61, Growth & Recognition 65, Manager Effectiveness 68. "Suggested next conversations:" "Assess how workload is allocated" · "Review the rhythm of manager check-ins" · "Introduce development conversations". "These are hypotheses to test with the people involved, not causes the survey has found."
- "Pulse Trend Index": Q1 Foundation Scan (anchors only) 70.0, 82 responses; Q2 Progress Pulse 73.0, 78 responses; "+3.0 points: small movement. …"
- "Summary", "What this does not tell us" (four bullets on why, individuals, causation, non-respondents)
- "Generated 16 December 2026 by Calmtree." CTAs "Book a demo" → /contact?kind=demo; "How the year works" → /resources/workplace-guide

### 3.17 Ebooks `/resources/ebooks`

- Eyebrow "RESOURCES"; H1 "Practical tools you'll actually use."; body "Workbooks, journals and toolkits, designed to be simple, repeatable and rooted in psychology."
- One product: "Change your Day, Not your Life." / "Print-ready PDF. · 289 pages" / "₹499" / button "Buy for ₹499" (cover image on Cloudinary). Heart icon link "Sign in to save …". Clicking "Buy for ₹499" while signed out goes to /login?redirect=%2Fresources%2Febooks.

### 3.18 Blog `/blog` and posts

- Eyebrow "BLOG"; H1 "Psychology for everyday life"; body "Short, practical reads on self-awareness, emotions and the mind. No jargon."
- Three posts, all "By Alok Jha", author box "Writing for Calmtree.":
  - "Self-Awareness Is a Skill You Can Build" · Self-Awareness · 2 min read · 10 Jul 2026 · dek "Self-awareness is not a fixed trait you are born with or without. It is a set of habits, and small changes compound." Sections: "What self-awareness actually means", "Why it feels harder than it should", "Three practices that build it", "Start small".
  - "How Your Mind Handles Stress" · Emotional Strength · 2 min read · 22 Jun 2026 · dek "Stress is not the enemy. It is your mind preparing you to act. The trouble starts when the signal never switches off." Sections: "What is actually happening", "The difference that matters", "What helps", "When to take it seriously".
  - "Understanding Your Emotions Without Judging Them" · Emotional Strength · 1 min read · 05 Jun 2026 · dek "Naming what you feel changes how it feels. A shift from reacting to noticing gives you room to choose." Sections: "Emotions are information", "The cost of judging them", "Naming lowers the volume", "A gentler default".
- Post template: breadcrumb Resources › area; "Save" (→ login); "Share:" WhatsApp, LinkedIn, Facebook; "EXPLORE YOURSELF FURTHER" / "Take a <Area> assessment" / area blurb ("How you think, decide and show up." for Self-Awareness; "Stress, burnout, mood and coping." for Emotional Strength) / "Take Assessment"; "Related Articles" / "View All" → /resources?format=article; "More on This Topic": Guide Our approach · Guide Sample individual result · Guide Frequently asked questions. Full article bodies are on the live URLs [abridged here].

### 3.19 FAQ `/faq`

Eyebrow "FREQUENTLY ASKED QUESTIONS"; H1 "Questions, answered plainly."; sub "For individuals, for organisations, and about your data." Accordions, answers verbatim:

For individuals
- "Is a Calmtree result a diagnosis?" — "No. Every assessment is an educational self-reflection tool. A result reflects the answers you gave on one day and is a prompt for reflection, not a clinical finding. If something you read worries you, please speak to a qualified professional."
- "How long does an assessment take?" — "Three to five minutes. Most have ten questions about everyday situations."
- "What is free?" — "10 assessments are free from start to finish, one in each area of life, with no card and no account needed."
- "How does paying work?" — "You unlock an area of life, not a single assessment: every paid assessment in it for 12 months, from ₹1,999 plus GST at 18%, added at checkout. Nothing renews by itself. See pricing."
- "Can I retake an assessment?" — "Yes. We suggest leaving about a month, so the comparison is against a real gap in time rather than the same week twice. Each result is kept so you can compare."

For organisations
- "What does the annual programme include?" — "Four survey rounds a year: a Foundation Scan across ten workplace dimensions, a Progress Pulse, a Focused Deep Dive into one area you choose, and an Annual Review Pulse, with reports and an action tracker throughout. The workplace guide walks through the year."
- "Can we see an individual employee's answers?" — "No. Results are shown only for groups of at least 7 people who responded; smaller groups are combined with others rather than shown. No individual answer, score or comment ever reaches an employer."
- "Are the surveys anonymous?" — "They are confidential. Each employee gets a secure personal link so we can stop duplicate responses and send reminders, but their answers are stored separately from who they are, and the organisation only ever sees group results."
- "What happens to written comments?" — "A person at Calmtree reads each one, removes anything that could identify someone, and groups them into themes. Only themes are shared, and only for groups large enough to report."
- "Can results be used for decisions about individuals?" — "No. Findings describe groups and conditions at work. They must not be used for hiring, pay, promotion or any decision about one person."
- "What does it cost?" — "One rate per employee for the year, on a plan set by your headcount, with a Custom Solution for larger organisations. Prices exclude GST. See plans and pricing or book a demo."

Privacy and your data
- "Who can see my individual results?" — "Only you. If your employer sent you an assessment, they see group findings and never your answers."
- "How long is data kept?" — "Your own results are kept until you delete them or close your account. Workplace survey answers are kept 24 months, or until the organisation's account closes, then deleted automatically."
- "How do I download or delete my data?" — "Signed in, open Your data: you can download everything, delete a result, choose which emails you get, or delete your account. The data rights page explains the rest."

Closing: "Something not covered? Ask us." ("Ask us" → /contact)

### 3.20 About `/about`

1. Eyebrow "ABOUT CALMTREE"; H1 "A Platform for Self-Understanding, Growth and Healthier Workplaces."; body "Calmtree helps individuals and organisations gain practical, psychology-informed insights to understand themselves better, strengthen relationships, work more effectively and navigate life and work with greater clarity." CTAs "Get Started" → /signup; "Explore Assessments" → /assessments (image `/brand/ref-about-hero-759w.webp`, "A large tree on a grassy hill at sunrise.")
2. "Our Story": "Calmtree was created from a simple belief — that greater self-awareness can lead to better choices, stronger relationships, healthier workplaces and a more fulfilling life. It brings together our experience in psychology, people, organisations and building practical, scalable digital solutions for today's needs."
3. "Our Mission": "To make high-quality, practical self-reflection and workplace insights accessible, easy to use and relevant for everyday life and work."
4. "Our Vision": "To be a trusted, India-born platform that helps people and organisations build greater self-understanding, well-being and human effectiveness."
5. "What We Do": "For Individuals" / "Self-reflection assessments, personalised insights and practical resources to help you understand yourself better, make informed choices and grow at your own pace." · "For Organisations" / "A structured workplace programme that provides insights on people, teams and workplace experience to build more engaged, collaborative and effective organisations."
6. "Our Foundations": "People-Centred Design" · "Practical & Actionable Insights" · "Privacy & Confidentiality" · "Educational & Non-Clinical" · "Relevant to Indian Context" · "Continuous Improvement"
7. "Our Team" / "A small, experienced and passionate team bringing together expertise in psychology, mental health, product design, technology and people practices."
   - "Alok Jha" / "Founder & CEO" / "Psychology and business strategy" (photo `/founder.jpg`)
   - "Dr. Omkar Mate" / "Psychiatrist · Clinical Safety Advisor" / "Sensitive content and safety language" (photo `/cofounder.png`)
   - "Apurva Jha" / "Product Design Lead" / "User journeys and report design" (photo `/apurv.jpg`)
   - "Chirag" / "Lead Engineer" / "Platform architecture and the assessment engine" (photo `/techlead.png`)
   - "Hemal Jobanputra" / "Workplace & HR Advisory Lead" / "Workplace assessments and organisational reports" (initials "HJ", no photo)
8. "Our Commitment": "Ethical & Responsible Use" · "Clear Communication" · "User Privacy" · "Meaningful Impact"

### 3.21 Contact `/contact`

1. Eyebrow "CONTACT CALMTREE"; H1 "Talk to Us. We’re Here to Help."; body "Have a question, need support, or want to explore Calmtree for your organisation? Reach out to us — we’d love to hear from you." Chips "Friendly Support" · "Confidential & Secure" (image `/brand/ref-contact-hero-591w.webp`, "A post box on a wooden post in a green meadow, hills behind.")
2. "Choose the Right Way to Reach Us" (clickable cards that set the reason [inferred]):
   - "General Enquiries" / "Questions about assessments, resources or getting started."
   - "Organisation Enquiries" / "Explore workplace assessments, pilots or custom programmes for your organisation."
   - "Support" / "Need help with your account, assessments or payments? We're here to assist."
   - "Partnerships & Collaborations" / "Content, distribution, research or other meaningful partnerships."
3. "Send Us a Message" form (see section 5).
4. "Book a Discovery Call (For Organisations)" / "A quick, no-obligation conversation to understand your needs and see how Calmtree can help." Button "Book a Call".
5. "Have a Quick Question?" / "Check our FAQs for quick answers." / "View FAQs" → /faq
6. Closing: "Let’s Create More Self-Aware Individuals and Healthier Workplaces." CTA "Get Started with Calmtree" → /signup

No email, phone or address is printed on this page.

### 3.22 Decode Your Mind `/decode-your-mind` (unlinked; in sitemap)

- Eyebrow "THE CHANNEL BY CALMTREE"; H1 "Decode Your Mind."; body "Practical psychology on YouTube and Instagram. Short, honest, useful."
- CTAs: "Subscribe on YouTube" → https://www.youtube.com/@decodeminddeep; "Follow on Instagram" → https://www.instagram.com/calmtree.in?igsh=MW5uczZ2eXJ4MHRsOA==
- "Latest videos" (each labelled "Decode Your Mind"): "Why your brain loves overthinking" · "Burnout vs stress: the real difference" · "How emotional intelligence is built" · "The psychology of habits that stick" · "Understanding personality types" · "What boundaries actually mean"
- "From Instagram" (embed area)
- "What we cover": "Psychology Concepts" / "Bite-sized lessons that turn theory into clarity." · "Human Behaviour" / "Why we do what we do, in work, love and life." · "Mental Wellness" / "Calm, sustainable practices for everyday life." · "Personality Education" / "Know your style. Understand others. Communicate better."
- Uses the standard site header and footer; only the `<title>` format differs.

### 3.23 Auth pages

- Log in (individual) `/login?mode=individual`: "Welcome Back" / "Access your assessments, insights and resources." / "Log In to Calmtree" / "Individual Account" / toggle "Individual" | "Organisation" / fields "Email address", "Password" / "Forgot Password?" / "Log In" / "Email me a sign-in code instead" / "New to Calmtree? Create an Account" / "By continuing you agree to our Terms and Privacy Policy." Image "A woman with her eyes closed, smiling in the sun."
- Log in (organisation) `/login?mode=org`: same, with "Access your organisation account to manage assessments, people and reports.", "Organisation Account", field "Work email", and "Your organisation never sees an individual's answers: only group results, for groups of at least 7 people." Image "Three colleagues smile at a laptop at an office table."
- Get started `/signup`: "Already have an account? Log In" / "Welcome to Calmtree" / "Choose your account type to get started." / "Individual" / "Explore assessments, insights and resources for your personal growth." / "Organisation" / "Workplace assessments and insights for teams and organisations."
- Create account (individual) `/signup/individual`: left panel "FOR INDIVIDUALS" / "Understand yourself better. Grow with purpose." / "Self-reflection assessments to understand your emotions, relationships and everyday behaviour, with practical next steps." / ticks "Quick and easy, 3–5 minutes each" · "Personalised insights" · "Private, secure and reliable". Form "Create Your Account" / "Get started with Calmtree for yourself."
- Create organisation account `/signup/organisation`: left panel "FOR ORGANISATIONS" / "Build a healthier, more effective workplace." / "Workplace assessments and insights to understand your people, track progress and create a stronger culture." / ticks "People insights that matter" · "Track change over time" · "Private, secure and reliable". Form "Create Your Organisation Account" / "Get started with Calmtree for your team."
- Reset `/forgot-password`: "Reset Your Password" / "Enter your registered email and we'll send you a link to create a new password." / field "Email" / "Send Reset Link" / "Remembered your password? Log In"
- Cart `/cart` (empty): "Your cart" / "Review your selections and proceed to checkout." / steps "1 Cart" · "2 Checkout & payment" · "3 Order confirmation" / "Your cart is empty" / "Add an area or a single assessment from the library, then come back here to check out." / "Browse assessments"

### 3.24 Legal pages [abridged]

Every legal page has eyebrow "LEGAL & COMPLIANCE", the 8-tab bar, an "At a Glance" table of contents, a "Need Help?" box with "alok@calmtree.in", and ends "Contact: grievance@calmtree.in". Four pages carry a banner of the form "This page is not final. N details are still to be confirmed, and it has not yet been reviewed by legal counsel. It is published so it can be checked, not relied upon." (privacy-policy N=5, refunds N=3, data-rights N=2, privacy/workplace N=1, dpa N=5).

- `/privacy-policy` "Privacy Policy". Sections: 1. Who we are · 2. You must be 18 or older · 3. What we collect · 4. Why we use it · 5. Assessments you take for yourself · 6. Surveys your employer invited you to take · 7. Who else processes your data · 8. How long we keep it · 9. Security · 10. Your rights, and who to contact · 11. Changes · 12. Related pages. Key facts: "Calmtree Pvt Ltd operates calmtree.in and its related services. Our registered office is at to be confirmed before launch, Mumbai, Maharashtra, India." · "There is no free-text field in any assessment." · "We do not sell your data. We do not share it with advertisers." · "If you take an assessment without an account, it is held in your browser for that visit and is not sent to us unless you create an account to keep it." · Processors table: Supabase, Vercel, PostHog (United States), Razorpay (India), Cloudinary, Resend, Sentry, Google (sign-in) · Retention: results until deleted; 30 days after account closure; employer-invited responses 24 months; analytics 14 months. "Effective date: 20 Oct 2026".
- `/terms` "Terms of Use" / "By using Calmtree, you agree to these terms. Please read them carefully." Sections 1–12: Acceptance of Terms · Nature of Our Services · No Medical or Counselling Advice · User Accounts and Responsibilities · Intellectual Property · Purchases and Refunds · Limitation of Liability · Indemnification · Termination · Governing Law · Changes to These Terms · Contact Us. Key facts: "Calmtree is a psychology education and self-discovery platform." · "All prices are in Indian Rupees (INR) and include applicable taxes unless stated otherwise." · "An individual purchase grants a personal, non-transferable licence to the paid assessments in the areas you bought, for twelve months from the date of purchase." · "Nothing renews automatically" · courts of Mumbai, Maharashtra. "Effective date: 20 Oct 2026".
- `/refunds` "Payments & Refunds" / "When you can get your money back, when you cannot, and how to ask." Sections: Who you are paying · Individual purchases · Upgrading · Organisation cycles · Cancelling · When access ends · How to ask for a refund. Key facts: "Purchases on Calmtree are made from Calmtree Pvt Ltd, Mumbai, Maharashtra, India. GSTIN: to be confirmed before launch." · "Payments are processed by Razorpay." · "Calmtree sells access to one or more areas of assessments, or to every area at once as the Calmtree Pass, for twelve months." · "Before you have used it: a full refund within 7 days from purchase, provided no assessment in that category has been completed." · "After a result has been generated: no refund once a result has been generated." · organisations buy "an improvement cycle: a year of work, priced by headcount" · "Email alok@calmtree.in from the address on the account, with the date of the purchase and the amount." · "We aim to respond within 15 days."
- `/disclaimer` "Educational Use & Disclaimers" / "What Calmtree is, what it is not, and what to do if you need care rather than a result." Sections: Disclaimer · What a result actually is · Do not use Calmtree to make a decision about someone's care · Assessments sent by an employer · Our assessments are our own · External links and third-party content · Limits on liability · Questions about this page. Key facts: "In India, dial 112 for emergencies, or Tele-MANAS on 14416 for mental health support, available at any hour and free of charge." · "Calmtree assessments are written in-house. They are not licensed, standardised clinical instruments, and they have not been through the validation process a clinical instrument requires."
- `/data-rights` "Your Data and Rights" / "What you can ask us to do with your data, how to ask, and what happens if we get it wrong." Sections: What you can ask for · Things you can do yourself, right now · How to make a request · If your employer sent you the assessment · Grievance officer · If we do not resolve it. Key facts: rights under "India's Digital Personal Data Protection Act"; "Email grievance@calmtree.in … We respond within 30 days." Grievance officer block: "Alok Jha / Grievance Officer and Data Protection Contact, Calmtree Pvt Ltd / Email: grievance@calmtree.in / Phone: to be confirmed before launch / Address: to be confirmed before launch" · "We acknowledge a grievance within 15 days and aim to resolve it within 30 days."
- `/privacy/workplace` "Workplace privacy notice" / "For employees invited to a Calmtree survey by their organisation, and for the people who run those surveys." Sections 1–10 (Who this notice is for · Who is responsible · What we collect · Confidential, not anonymous · What your organisation sees, and what it never sees · What it may not be used for · How long it is kept · Your choices · For administrators · Changes and contact). Key facts: group results "only for groups of at least 7 people"; answers 24 months, invitations 90 days; "Owners and administrators sign in with a second step from an authenticator app."; consent version "2026-10-cycle-v2".
- `/cookies` "Cookie Policy" / "Everything Calmtree stores in your browser, named individually." Sections: The short version · Necessary, and not optional · Analytics, and how to refuse it · Changing your mind · Questions. Necessary items: Supabase session, calmtree_assessment_consent, calmtree_cookie_consent, calmtree_pending_result ("for up to 24 hours"), calmtree_completion_prompt_shown, sidebar_state. Optional: "PostHog cookies (ph_*)", 12 months.
- `/dpa` "Data Processing Terms" / "What Calmtree does with your employees' data, and what it is built so we cannot do." Sections 1–8 (Who is responsible for what · What we process · What your organisation can and cannot see · Consent · Who else is involved · Security · How long we keep it · Getting a copy, and asking questions). Key facts: "Where fewer than 7 valid responses exist for a group, no scores are shown at all … Your administrators can raise that threshold; they cannot lower it." · "Response timing is never shared." · signed copy via "Alok Jha at alok@calmtree.in".

---

## 4. Offerings

### 4a. Individuals

- 100 self-reflection assessments in 10 areas, each 10 questions, "3 to 5 minutes", result shown instantly (assessment pages: "Ten honest questions, instant results").
- 10 free (one per area), 90 paid.
- Each result: reflection profile name + band, score "out of 50" (sample), dimension bars, focus questions, three growth actions (Today / This week / This month), retake guidance, related assessments, support note (from /sample-result).
- Retake: "You can retake this assessment after 30 days to see your growth."
- Resources: 3 blog articles, 5 guides, 1 ebook ("Change your Day, Not your Life.", ₹499, 289-page PDF), HumanSignals articles (external).
- Meta description mentions "a Journey Book for individuals"; no page I visited describes a Journey Book.

### 4b. Organisations

- "Workplace Assessment Programme": Foundation Scan (Q1, 30 questions) + Pulse 1/2/3 (Q2–Q4, 14 questions each), 10 workplace dimensions, Workplace Index and Pulse Trend Index, group results only for groups of at least 7, comments shared only as themes, organisation dashboard, suggested improvements.
- Optional "Focused Deep Dive" add-on (anchors + 5 questions on manager deep dive, workload & sustainable work, or change & communication); no price shown.
- FAQ mentions "a Custom Solution for larger organisations" and "an action tracker"; no page details either.
- Employees take part by personal email link, no account; admins use authenticator-app 2FA.

### 4c. Partners

Referral Partner, Business Partner, Implementation Partner. Target: HR & OD Consultants, Management Consultants, HR Tech & L&D Companies, Business Associations. No terms, commission or programme details published; all CTAs go to the contact form with `?kind=partner`.

### 4d. Human Signals

On calmtree.in: "Short, practical and research-informed reads to help you understand yourself, build better relationships, work more effectively and live with greater balance." 50 articles in 5 topics (Mind, Choice, Money, Business, AI + Human), 10 each, hosted on https://www.humansignals.in. The humansignals.in homepage (WebFetch) describes itself as "Psychology, behaviour and the choices we make" / "A free Signal every week on how we think, choose and behave." and does not mention Calmtree.

### 4e. All 100 assessments

Every one: 10 questions, "3 to 5 minutes". Format: name — tagline — description (from the detail page). FREE marks the 10 free ones; the rest are paid. Slug = `/assessments/<slug>`.

**Emotional Strength (10)** — area blurb "Stress, burnout, mood and coping."
- FREE `burnout-risk-check` Burnout Risk Check — How close to burnout are you? — A quick, situational self-check on your burnout risk. Ten honest questions, instant results, completely private.
- `stress-level-check` Stress Level Check — How much stress are you carrying? — A quick self-check on your current stress patterns. Ten honest questions, instant results, completely private.
- `work-life-harmony` Work-Life Harmony Check — Is your work-life balance sustainable? — Assess your boundaries, mental detachment, recovery and role flexibility. Ten honest questions, instant results, completely private.
- `screen-dependency` Screen Dependency Score — How dependent are you on screens? — Reflect on automatic checking, loss of control and interference with attention or relationships. Ten honest questions, instant results.
- `workload-recovery-capacity` Workload Recovery Capacity — Can you recover between demanding periods? — Measure whether your energy and concentration return adequately between demanding work periods.
- `meeting-fatigue-check` Meeting Fatigue Check — Are meetings draining your energy? — Measure cognitive, social and schedule-related fatigue created by meetings.
- `workplace-interruption-sensitivity` Workplace Interruption Sensitivity — How sensitive are you to interruptions? — Measure how strongly messages, requests and task-switching affect your concentration.
- `after-work-detachment` After-Work Detachment Check — Can you switch off after work? — Measure your ability to mentally disengage from work and re-enter personal life after working hours.
- `workplace-emotional-load` Workplace Emotional Load Check — How heavy is your emotional load at work? — Measure the emotional effort of managing reactions, supporting others and carrying tension.
- `change-fatigue` Change Fatigue Assessment — Is constant change wearing you down? — Measure depletion, cynicism and reduced engagement from repeated workplace change.

**Self-Awareness (10)** — area blurb "How you think, decide and show up."
- FREE `confidence-quotient` Confidence Quotient — How strong is your self-confidence? — Explore your self-belief, willingness to act and comfort expressing your needs. Ten honest questions, instant results, completely private.
- `emotional-intelligence` Emotional Intelligence Snapshot — How well do you read and manage emotions? — Explore your emotional awareness, regulation, empathy and expression. Ten honest questions, instant results, completely private.
- `personality-compass` Personality Compass — What drives your everyday preferences? — Map your social energy, structure preference, decision style and adaptability. Ten honest questions, instant results, completely private.
- `communication-style` Communication Style Profile — How do you naturally communicate? — Identify your communication pattern when sharing ideas, giving feedback and handling disagreement. Ten situational questions, instant private results.
- `learning-style` Learning Style Preferences — How do you learn best? — Discover the learning formats you naturally prefer while encouraging a flexible, mixed-method approach. Ten situational questions, instant private results.
- `happiness-blueprint` Happiness Blueprint — What supports your everyday wellbeing? — Explore the four foundations of wellbeing: connection, engagement, meaning and recovery. Ten honest questions, instant results.
- `workplace-personality-style` Workplace Personality Style — What's your natural working style? — Discover your most natural approach to tasks, people and execution at work. Ten situational questions, instant private results.
- `social-energy-at-work` Social Energy at Work Check — Does interaction energise or drain you? — Discover whether workplace interaction energises you, requires recovery or works best in a balanced pattern.
- `structure-vs-flexibility` Structure vs Flexibility Preference — Do you prefer plans or freedom? — Measure your preference for structure and plans versus autonomy and experimentation.
- `detail-vs-big-picture` Detail vs Big-Picture Orientation — Where does your attention naturally go? — Identify whether you naturally focus on accuracy, systems, strategic direction or translating between levels.

**Workplace (10)**
- FREE `career-satisfaction` Career Satisfaction Index — How aligned is your career with your values? — Measure alignment between your work, strengths, growth and personal meaning. Ten honest questions, instant results.
- `team-player-index` Team Player Index — How effective are you as a team player? — Reflect on your reliability, collaboration, openness and conflict behaviour. Ten honest questions, instant results.
- `risk-taking-at-work` Risk-Taking at Work Profile — How do you handle risk at work? — Identify how you balance opportunity, uncertainty, evidence and downside when making work decisions.
- `workplace-assertiveness-style` Workplace Assertiveness Style — How assertive are you at work? — Discover how you express opinions, requests, boundaries and disagreement at work.
- `control-orientation` Control Orientation Assessment — How do you relate to control at work? — Explore whether you respond to outcomes through personal agency, shared thinking, adaptation or increased control.
- `recognition-need-at-work` Recognition Need at Work — What kind of recognition motivates you? — Identify the form of recognition that most strongly supports your motivation and perceived value at work.
- `independence-vs-collaboration` Independence vs Collaboration Profile — Do you work best alone or with others? — Discover how you prefer to divide thinking, ownership and execution between individual and group work.
- `workplace-adaptability-style` Workplace Adaptability Style — How well do you adapt to change at work? — Measure your comfort with changing priorities, unfamiliar methods and uncertainty at work.
- `workplace-stress-trigger-map` Workplace Stress Trigger Map — What triggers your workplace stress? — Identify the work condition most likely to activate your stress: workload, uncertainty, relationships, control or evaluation.
- `unclear-role-stress` Unclear Role Stress Assessment — Is role ambiguity causing you stress? — Measure stress from uncertain priorities, conflicting expectations and unclear authority.

**Relationships (11)**
- FREE `relationship-health` Relationship Health Check — How healthy is your closest relationship? — Reflect on communication, trust, emotional safety and reciprocity. Ten honest questions, instant results, completely private.
- `relationship-communication-pattern` Relationship Communication Pattern — How well do you communicate in your closest relationship? — Measure openness, clarity, emotional tone and repair behaviour in your closest relationship.
- `emotional-needs-awareness` Emotional Needs Awareness — How well do you understand your emotional needs? — Explore your awareness of emotional needs, comfort expressing them and ability to respond to others.
- `closeness-personal-space` Closeness and Personal Space Preference — How do you balance closeness and independence? — Measure your comfort with intimacy, need for personal space and ability to negotiate closeness.
- `conflict-response-pattern` Conflict Response Pattern — How do you handle conflict in relationships? — Measure your typical responses to relationship conflict: avoidance, escalation, repair and resolution.
- `trust-vulnerability-readiness` Trust and Vulnerability Readiness — How comfortable are you being vulnerable? — Measure your willingness to be seen, share uncertainty and tolerate emotional exposure.
- `relationship-expectations-check` Relationship Expectations Check — Are your relationship expectations realistic? — Measure awareness, realism and flexibility of expectations in your closest relationship.
- `appreciation-expression-style` Appreciation Expression Style — How well do you express appreciation? — Measure how naturally you communicate appreciation and positive recognition in close relationships.
- `boundary-balance-relationships` Boundary Balance in Relationships — How healthy are your relationship boundaries? — Measure clarity, communication and maintenance of personal boundaries while staying connected.
- `difficult-conversation-readiness` Difficult Conversation Readiness — Can you handle tough conversations? — Measure your willingness, preparation and emotional regulation for conversations that carry emotional risk.
- `repair-after-conflict` Repair After Conflict Capacity — How well do you repair after conflict? — Measure your ability to reconnect, take responsibility and rebuild trust after a conflict.

**Leadership (9)**
- FREE `entrepreneur-resilience` Entrepreneur Resilience Index — How resilient are you as a founder? — Explore how you respond to uncertainty, setbacks and prolonged effort. Ten honest questions, instant results, completely private.
- `leadership-dna` Leadership DNA Assessment — What kind of leader are you? — Discover your leadership style across personal example, management discipline, relational influence and vision building.
- `deadline-pressure-response` Deadline Pressure Response Check — How do you respond to deadlines? — Discover your typical behavioural pattern as deadlines approach and pressure increases.
- `pressure-decision-style` Pressure Decision Style — How do you decide under pressure? — Identify your decision pattern when time is limited and consequences matter.
- `natural-leadership-orientation` Natural Leadership Orientation — What is your natural leadership style? — Identify the leadership contribution you most naturally use in teams and projects.
- `feedback-response-style` Feedback Response Style — How do you respond to feedback? — Identify your default response when receiving evaluative, critical or corrective feedback.
- `team-trust-style` Team Trust Style — How do you build and evaluate trust? — Identify how you build, evaluate and extend trust in teams and work relationships.
- `psychological-safety-check` Psychological Safety Experience Check — Does your team feel safe for honest communication? — Measure how safe it feels to speak up, ask questions, admit mistakes and offer dissent.
- `workplace-influence-style` Workplace Influence Style — How do you influence others at work? — Identify the influence method you most naturally use when formal authority is absent.

**Founders (10)**
- FREE `founder-readiness-assessment` Founder Readiness Assessment — A quick read on your practical founder readiness. — Helps prospective founders reflect on motivation, uncertainty, customer focus, discipline and personal readiness for entrepreneurship. Ten honest questions, instant results, completely private.
- `entrepreneurial-risk-orientation` Entrepreneurial Risk Orientation — A quick read on your entrepreneurial risk orientation. — Maps a founder’s natural preference for caution, experimentation, calculated commitment and bold risk-taking. Ten honest questions, instant results, completely private.
- `decision-making-under-uncertainty` Decision-Making Under Uncertainty — A quick read on your decision-making under uncertainty. — Assesses how effectively a founder frames, tests and commits to decisions when information is incomplete. Ten honest questions, instant results, completely private.
- `co-founder-working-alignment` Co-Founder Working Alignment — A quick read on your co-founder working alignment. — Examines the clarity, trust, role discipline and conflict habits that support a healthy co-founder working relationship. Ten honest questions, instant results, completely private.
- `delegation-readiness` Delegation Readiness — A quick read on your delegation readiness. — Assesses a founder’s ability to transfer ownership, define outcomes and avoid becoming the venture’s operating bottleneck. Ten honest questions, instant results, completely private.
- `control-and-trust-pattern` Control and Trust Pattern — A quick read on your control and trust pattern. — Maps the extent to which a founder retains control, uses structured oversight or transfers meaningful trust to others. Ten honest questions, instant results, completely private.
- `vision-to-execution-balance` Vision-to-Execution Balance — A quick read on your vision-to-execution balance. — Assesses the ability to translate an ambitious direction into priorities, experiments, ownership and operating rhythm. Ten honest questions, instant results, completely private.
- `founder-burnout-warning-signs` Founder Burnout Warning Signs — A quick read on your founder-burnout warning signs. — Helps founders notice exhaustion, identity pressure, isolation, detachment and unsustainable operating habits. Ten honest questions, instant results, completely private.
- `fundraising-readiness-mindset` Fundraising Readiness Mindset — A quick read on your fundraising readiness. — Explores evidence, investor communication, resilience and expectations before beginning a fundraising process. Ten honest questions, instant results, completely private.
- `founder-learning-agility` Founder Learning Agility — A quick read on your founder learning agility. — Assesses how effectively a founder seeks evidence, updates beliefs and converts experience into better decisions. Ten honest questions, instant results, completely private.

**Gen Z & Digital Life (10)**
- FREE `digital-overload-check` Digital Overload Check — A quick read on your digital overload. — Helps young adults reflect on constant connectivity, mental fatigue, sleep disruption and difficulty disengaging from screens. Ten honest questions, instant results, completely private.
- `social-comparison-pressure` Social Comparison Pressure — A quick read on your social-comparison pressure. — Explores how strongly other people’s achievements, appearance and online visibility influence self-evaluation. Ten honest questions, instant results, completely private.
- `fomo-response-pattern` FOMO Response Pattern — A quick read on your fear of missing out. — Examines the fear of missing opportunities, social experiences, trends or information and how it affects choices. Ten honest questions, instant results, completely private.
- `online-identity-balance` Online Identity Balance — A quick read on your balanced online identity. — Assesses authenticity, privacy, boundaries and the relationship between online presentation and offline self-worth. Ten honest questions, instant results, completely private.
- `career-uncertainty-tolerance` Career Uncertainty Tolerance — A quick read on your career uncertainty tolerance. — Explores how well a young adult can move forward when career direction, opportunities and outcomes remain unclear. Ten honest questions, instant results, completely private.
- `academic-pressure-pattern` Academic Pressure Pattern — A quick read on your academic pressure. — Helps students reflect on performance pressure, perfectionism, fear of failure and recovery around study. Ten honest questions, instant results, completely private.
- `external-validation-dependence` External Validation Dependence — A quick read on your external-validation dependence. — Examines how strongly approval, praise, attention and others’ reactions determine confidence and choices. Ten honest questions, instant results, completely private.
- `friendship-and-belonging-check` Friendship and Belonging Check — A quick read on your healthy friendship and belonging. — Explores the quality, reciprocity and emotional safety of a young adult’s friendship network. Ten honest questions, instant results, completely private.
- `attention-fragmentation-check` Attention Fragmentation Check — A quick read on your attention fragmentation. — Assesses frequent task-switching, interrupted concentration and difficulty sustaining attention in study or work. Ten honest questions, instant results, completely private.
- `independent-living-readiness` Independent Living Readiness — A quick read on your independent-living readiness. — Explores practical responsibility, self-management, help-seeking and emotional readiness for greater independence. Ten honest questions, instant results, completely private.

**Career Direction (10)**
- FREE `career-clarity-check` Career Clarity Check — A quick read on your career clarity. — Assesses how clearly a person understands preferred direction, values, strengths and next steps in work. Ten honest questions, instant results, completely private.
- `role-fit-reflection` Role Fit Reflection — A quick read on your current role fit. — Helps users evaluate alignment between a current role and their strengths, values, work preferences and development needs. Ten honest questions, instant results, completely private.
- `strengths-in-action-assessment` Strengths-in-Action Assessment — A quick read on your strengths use in action. — Explores whether a person can recognise, apply and communicate their strengths in real work situations. Ten honest questions, instant results, completely private.
- `learning-agility-check` Learning Agility Check — A quick read on your professional learning agility. — Assesses openness to feedback, experimentation, unlearning and applying lessons across new professional situations. Ten honest questions, instant results, completely private.
- `career-change-readiness` Career Change Readiness — A quick read on your career-change readiness. — Explores motivation, evidence, financial preparation and emotional readiness for a meaningful career transition. Ten honest questions, instant results, completely private.
- `promotion-readiness` Promotion Readiness — A quick read on your promotion readiness. — Assesses evidence of broader contribution, leadership behaviour, business understanding and readiness for increased responsibility. Ten honest questions, instant results, completely private.
- `networking-comfort-assessment` Networking Comfort Assessment — A quick read on your professional networking comfort. — Explores confidence in building authentic professional relationships, asking for help and maintaining contact. Ten honest questions, instant results, completely private.
- `meaning-at-work-reflection` Meaning at Work Reflection — A quick read on your meaning at work. — Explores purpose, contribution, values and whether a person can locate meaning within or beyond a current role. Ten honest questions, instant results, completely private.
- `side-hustle-readiness` Side-Hustle Readiness — A quick read on your side-hustle readiness. — Assesses clarity, time capacity, discipline, market testing and financial expectations before starting a side business. Ten honest questions, instant results, completely private.
- `future-skills-readiness` Future Skills Readiness — A quick read on your future-skills readiness. — Explores awareness, adaptability and deliberate action to remain professionally relevant as work changes. Ten honest questions, instant results, completely private.

**Family & Parenting (10)**
- FREE `parenting-communication-pattern` Parenting Communication Pattern — A quick read on your constructive parenting communication. — Explores listening, clarity, emotional safety and age-appropriate communication between a parent and child. Ten honest questions, instant results, completely private.
- `parent-teen-connection-check` Parent-Teen Connection Check — A quick read on your parent-teen connection. — Helps parents reflect on trust, autonomy, listening and connection with an adolescent. Ten honest questions, instant results, completely private.
- `family-boundary-balance` Family Boundary Balance — A quick read on your healthy family boundaries. — Assesses privacy, responsibility, involvement and autonomy within family relationships. Ten honest questions, instant results, completely private.
- `caregiver-load-reflection` Caregiver Load Reflection — A quick read on your caregiver strain. — Helps people providing family care notice emotional load, practical strain, isolation and sustainability. Ten honest questions, instant results, completely private.
- `family-conflict-response` Family Conflict Response — A quick read on your constructive family-conflict response. — Explores how a family handles disagreement, hierarchy, emotion and repair. Ten honest questions, instant results, completely private.
- `intergenerational-expectations-check` Intergenerational Expectations Check — A quick read on your intergenerational expectation strain. — Highlights pressure created by differing expectations about duty, marriage, career, money, care and independence across generations. Ten honest questions, instant results, completely private.
- `parenting-under-stress` Parenting Under Stress — A quick read on your stress-related parenting disruption. — Assesses how pressure affects patience, consistency, repair and self-regulation in parenting. Ten honest questions, instant results, completely private.
- `couple-to-parent-role-balance` Couple-to-Parent Role Balance — A quick read on your couple-to-parent role balance. — Explores how well partners protect communication, teamwork and connection after becoming parents. Ten honest questions, instant results, completely private.
- `sibling-relationship-pattern` Sibling Relationship Pattern — A quick read on your healthy adult sibling relationship. — Assesses reciprocity, comparison, history, boundaries and adult connection between siblings. Ten honest questions, instant results, completely private.
- `family-decision-making-style` Family Decision-Making Style — A quick read on your collaborative family decision-making. — Explores participation, transparency, authority and follow-through in important family decisions. Ten honest questions, instant results, completely private.

**Life Transitions (10)**
- FREE `psychological-retirement-readiness` Psychological Retirement Readiness — A quick read on your psychological retirement readiness. — Explores identity, routine, relationships, purpose and emotional preparation for retirement. Ten honest questions, instant results, completely private.
- `attitude-towards-ageing` Attitude Towards Ageing — A quick read on your constructive attitude towards ageing. — Assesses beliefs, flexibility, self-respect and openness to growth in later life. Ten honest questions, instant results, completely private.
- `purpose-after-50` Purpose After 50 — A quick read on your purpose after 50. — Explores clarity, contribution, curiosity and meaningful direction in the second half of life. Ten honest questions, instant results, completely private.
- `life-transition-adaptability` Life Transition Adaptability — A quick read on your life-transition adaptability. — Assesses flexibility, emotional processing, planning and support during major life transitions. Ten honest questions, instant results, completely private.
- `identity-beyond-work` Identity Beyond Work — A quick read on your identity beyond work. — Explores whether self-worth and identity are supported by relationships, interests, values and contribution beyond employment. Ten honest questions, instant results, completely private.
- `social-connection-check` Social Connection Check — A quick read on your social connection. — Assesses the availability, diversity and quality of meaningful social connection in later adulthood. Ten honest questions, instant results, completely private.
- `meaning-and-legacy-reflection` Meaning and Legacy Reflection — A quick read on your meaning and legacy clarity. — Explores contribution, values, relationships and the kind of influence a person hopes to leave. Ten honest questions, instant results, completely private.
- `change-and-loss-adjustment` Change and Loss Adjustment — A quick read on your adjustment to change and loss. — Helps users reflect on emotional processing, support, identity and adaptation after significant change or loss. Ten honest questions, instant results, completely private.
- `health-behaviour-motivation` Health Behaviour Motivation — A quick read on your health-behaviour motivation. — Explores motivation, consistency, self-efficacy and practical planning around health-supporting behaviour. Ten honest questions, instant results, completely private.
- `reinvention-readiness` Reinvention Readiness — A quick read on your reinvention readiness. — Assesses curiosity, identity flexibility, practical experimentation and confidence to begin a new chapter. Ten honest questions, instant results, completely private.

Note: Entrepreneur Resilience Index has a founder tagline ("How resilient are you as a founder?") but its detail page files it under Leadership, and Founders has its own free assessment.

### 4f. Pricing, all plans as shown (currency INR, ₹)

| Plan | Price | Period / unit | Tax wording | Exact feature text | Source |
|---|---|---|---|---|---|
| Free / Introductory | "Free" / "FREE" | — | — | "Try them at no cost to experience Calmtree." · "10 introductory assessments" · "Explore Calmtree at no cost" | /pricing, /pricing/individuals |
| Single Assessment | "₹299" | one assessment; detail page says "for 12 months" (Terms: twelve months access) | "GST extra"; detail page "₹299 + GST" | "Choose any assessment from our library of 100." · "One assessment of your choice" · "Personal insights and next steps" | /pricing, /pricing/individuals, detail pages |
| Category Bundle | "₹1,999" | one category, 12 months | "GST extra"; cart adds "GST (18%) ₹360", "Total payable ₹2,359" | "Get all 9–11 assessments in a category (e.g., Relationships, Workplace, Leadership)." · "One full assessment category" · "Approx. 9–11 assessments"; cart line "Emotional Strength Category / 9 assessments • Save ₹692" | /pricing, /pricing/individuals, /cart |
| Ebook "Change your Day, Not your Life." | "₹499" | one-time | not stated | "Print-ready PDF. · 289 pages" | /resources/ebooks |
| Organisation, up to 15 employees | ₹200 | per employee per assessment; 4 rounds/year; annual "₹12,000" | "GST extra" / "Taxes extra (GST as applicable) on all prices." | | /for-organizations, /pricing, /pricing/organizations |
| Organisation, 16 – 50 | ₹180 ("10% Off") | annual "₹36,000" | same | | same |
| Organisation, 51 – 100 | ₹170 ("15% Off") | annual "₹68,000" | same | | same |
| Organisation, 101 – 250 | ₹160 ("20% Off") | annual "₹1,60,000" | same | | same |
| Organisation, 251+ | ₹150 ("25% Off") | annual "Based on actual employee count" | same | "Minimum price per assessment: ₹150." | same |
| Focused Deep Dive (org add-on) | not shown | "one extra round" | — | "optional paid add-on" | /resources/workplace-guide |
| Calmtree Pass (all areas) | not shown | twelve months | — | named only in /refunds; /pricing/individuals says "No full-library pass." | /refunds |

Formula shown: "Annual cost = Price per assessment × 4 rounds × Number of employees". The ₹692 saving equals 9 × ₹299 − ₹1,999, so the bundle appears to cover the 9 paid assessments in an area [inferred].

---

## 5. Functional flows

### 5a. Individual assessment

1. Library card or detail page → "Start Assessment" (free) opens an inline "Before you begin" consent step on the same URL:
   - "This is a non-clinical self-reflection assessment. Results reflect the answers you give and are not a diagnosis. Review how your information is used before continuing: Assessment disclaimer · Privacy notice"
   - "What this is" / "This assessment is an educational self-reflection tool. It is designed to help you notice patterns in your current experiences and preferences. It is not a clinical test, medical device, diagnosis, treatment recommendation or substitute for professional care."
   - "What the result means" / "Your result is based only on the answers you provide and the scoring rules for this assessment. It may be affected by your interpretation of questions, current circumstances and response style. It should be treated as a prompt for reflection, not a fixed label, prediction or statement of fact about you."
   - "Taking part is voluntary" / "Participation is voluntary. You may stop before submission. You may skip an assessment if a question feels uncomfortable. Once a result has been generated, some processing may already have occurred; you may still exercise applicable data rights as described in the Privacy Policy."
   - "How you answer, not only what you answer" / "Alongside your answers, Calmtree records how long each question was on screen. This is used to judge how much weight a set of responses can carry, and to check that our assessments are working as intended. It is never shown to anyone else, including an employer where an assessment was sent by one, and it is not used to identify you."
   - Checkbox: "I am 18 or older. I understand that this is a non-clinical educational self-reflection assessment, not medical or counselling advice. I have read the Privacy Policy and consent to the processing of my responses to generate and, if I choose, store my result."
   - Button: "Agree and start"
2. I stopped here and did not tick the box or press "Agree and start", so the question screens and a live result page were not observed. What the site says about them: 10 questions; "Every answer is a scale value or an option" with "no free-text field in any assessment" (/privacy-policy); time on screen per question is recorded; no account needed for free assessments (FAQ); results finished before sign-in are held in localStorage `calmtree_pending_result` "for up to 24 hours" and a one-time sign-up prompt appears (`calmtree_completion_prompt_shown`) (/cookies); without an account the result "is held in your browser for that visit and is not sent to us unless you create an account to keep it" (/privacy-policy). Result format: see /sample-result (section 3.13).
3. Paid assessment: detail page shows "Unlock this assessment … Sign in first, so your result has somewhere to live." → "Sign in to continue" → /login?redirect=… Login is required before purchase.
4. Network seen: `POST /_serverFn/1044fa023b2b9f15c1847f6169b9ceeb00d8fe1b70795ce9e00c89a3469830b7` on every assessment detail page and /sample-result (content load [inferred]). No request fired when the consent step opened.

### 5b. Purchase

- "Buy Category" on /assessments adds the category to a cart and navigates to `/cart`: steps "1 Cart" · "2 Checkout & payment" · "3 Order confirmation"; line "Emotional Strength Category / 9 assessments • Save ₹692 / ₹1,999"; "Order summary / Subtotal (1 item) ₹1,999 / GST (18%) ₹360 / Total payable ₹2,359"; buttons "Proceed to checkout", "Continue exploring". I did not press "Proceed to checkout".
- Payment provider per /refunds and /privacy-policy: Razorpay. No Razorpay script request was seen before checkout.
- Ebook "Buy for ₹499" while signed out → /login?redirect=%2Fresources%2Febooks.
- Org: per /refunds, "A plan paid by invoice starts on the day its payment is received"; seats added mid-cycle "are invoiced separately at the annual rate".

### 5c. Sign-up and login

- Individual sign-up fields: "Full name" (placeholder "Full Name *"), "Email address" ("Email Address *"), "Mobile number (optional)", "Password" ("Create Password *") with live rules "At least 8 characters", "One uppercase letter", "One number"; checkbox "I agree to the Terms of Use and Privacy Policy *"; button "Create Account".
- Organisation sign-up fields: "Organisation name", "Your full name", "Work email", "Organisation Size * (number of employees)" with options "1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "501-1000 employees", "1000+ employees"; password with the same rules; terms checkbox; button "Create Organisation Account"; continues to `/org/onboarding`.
- Login: email + password, or "Email me a sign-in code instead" (a one-time code; an `input-otp` bundle is loaded [inferred]). Toggle Individual / Organisation. Google sign-in is listed as a processor in /privacy-policy and an `SsoButtons` bundle loads, but no Google button was rendered on the login page I saw.
- Org owners/administrators: "sign in with a second step from an authenticator app" (/privacy/workplace).
- Login walls: `/dashboard`, `/dashboard/data`, `/org/onboarding`, saving an article, buying anything.

### 5d. Contact

- Form "Send Us a Message": "Your Name *" (text, required), "Email Address *" (email, required), "Mobile Number" (tel), "I am reaching out for *" (select: General / Organisation / Support / Partnerships, required), "Your Message *" (textarea, required), "Website" (text, optional; likely a spam honeypot [inferred]), checkbox "I agree to the Privacy Policy and consent to be contacted by Calmtree for this enquiry. *", button "Send Message". Not submitted, so the endpoint is unknown.
- `?kind=partner` and `?kind=demo` pre-select the reason (`?kind=demo` selected "organisation").
- "Book a Call": clicking it opened no popup, no iframe, no new URL and fired no network request in headless Chromium. No Calendly or other booking service was detected. It probably scrolls to or pre-fills the form [inferred]; treat booking as not implemented.

### 5e. Workplace survey (employee side)

Per /resources/workplace-guide and /privacy/workplace: personal email link, no account, consent notice first, "not applicable" option on every question, optional written comment, Foundation Scan 30 questions, pulses 14 questions. Not walkable without an organisation account.

### 5f. External services seen or named

| Service | Evidence |
|---|---|
| PostHog analytics | Requests to `/ingest/static/*.js` and `/ingest/array/phc_…/config.js` (reverse-proxied); named in /cookies |
| Google Fonts | `fonts.googleapis.com/css2?family=Fraunces…&family=Inter…&family=Plus+Jakarta+Sans…` |
| Cloudinary | Ebook cover `res.cloudinary.com/epdoyuvp/…` |
| HumanSignals | `GET /api/humansignals`; images from `www.humansignals.in/_next/image` |
| Razorpay, Supabase, Vercel, Resend, Sentry, Google sign-in | Named in /privacy-policy and /dpa; not observed as requests before login/checkout |
| YouTube, Instagram | /decode-your-mind only |
| WhatsApp, LinkedIn, Facebook | Share links on blog posts |
| Server | Response header `Server: Caddy` on the apex redirect |

No Calendly, Typeform or Google Forms anywhere.

---

## 6. Brand

### 6a. Logo

Round cream badge with a small tree illustration and tiny "Calmtree" text inside (`/brand/logo-64w.webp`, also `/brand/logo-88w.webp` on /approach), followed by the wordmark "Calmtree" in a heavy dark-navy sans. Footer tagline: "Understand · Reflect · Grow".

### 6b. Colours (sampled with getComputedStyle; hex converted from OKLCH)

| Role | Computed value | ≈ Hex |
|---|---|---|
| Primary button fill ("Get Started", "Start 3 Free Assessments"); outline button text/border | oklch(0.444 0.138 145.2) | #026619 |
| Text links ("Browse All Assessments (100)") | oklch(0.486 0.157 143.2) | #0a7411 |
| Footer background | oklch(0.351 0.1 148.1) | #024819 |
| Headings (h1–h3, eyebrow) | oklch(0.222 0.048 257.9) | #0c1b31 |
| Body text | oklch(0.226 0.004 106.7) | #1c1c1a |
| Nav/link text | oklch(0.278 0.03 256.8) | #1f2937 |
| Page background (warm cream) | oklch(0.983 0.009 84.6) | #fcf9f3 |
| Header background | oklch(1 0 0) | #ffffff |
| Tinted section bands | oklch(0.979 0.011 136.6) | #f5faf3 |
| CSS var `--primary` / `--ring` (muted teal-green) | oklch(38.4% .05 163.7) | #284c3c |
| `--accent` | oklch(93.8% .028 133.7) | #e3efdc |
| `--secondary` | oklch(95.7% .022 145.4) | #e8f5e8 |
| `--muted` | oklch(95.1% .013 82.4) | #f3eee5 |
| `--card` | oklch(99.1% .006 84.6) | #fefcf8 |
| `--border` | oklch(90.9% .015 80.7) | #e6e0d6 |

`--radius` is .75rem. Buttons are fully rounded pills. Category tiles each use their own pastel tint and icon colour (green, orange, pink, blue, red, purple, teal, green, orange, indigo, from the home screenshot).

### 6c. Fonts

- Headings, eyebrows, buttons: "Plus Jakarta Sans" (h1 45px/800, h2 34.7px/800, h3 17.3px/700, buttons ~15–17px/700, eyebrow 13px/800 uppercase letter-spaced).
- Body and nav: "Inter", 16px/400.
- "Fraunces" is loaded from Google Fonts and set as `--font-display`, but no sampled element used it.

### 6d. Imagery

Warm photographic nature scenes (trees on hills at sunrise, leaves, stones, meadows) plus a few people/office photos; outline icons in tiles. All images served from `/brand/` as responsive `.webp` (`-<width>w` variants):

| Image | Alt / description | Page |
|---|---|---|
| /brand/v3-home-hero.webp | "A large tree on a green hill at sunrise." | / |
| /brand/v3-ind-hero.webp | "A man looks up thoughtfully among green trees." | /for-individuals |
| /brand/v3-ind-free.webp | "A woman with her eyes closed, smiling in the sun." | /for-individuals |
| /brand/v3-ind-laptop.webp | (no alt) | /for-individuals |
| /brand/v3-org-hero.webp | "Four colleagues smile at a laptop around an office table." | /for-organizations |
| /brand/v3-partners-hero.webp | "Two people in suits shake hands." | /partners |
| /brand/v3-hs-hero.webp | "A cup of tea beside a stack of books on a table among plants." | /humansignals |
| /brand/v3-pricing-hero.webp | (no alt) | /pricing |
| /brand/v3-lib-hero.webp | (no alt) | /assessments |
| /brand/v3-how-hero.webp, /brand/v3-how-leaves.webp | (no alt) | /how-it-works |
| /brand/v3-approach-hero.webp, /brand/v3-approach-leaves.webp | (no alt) | /approach |
| /brand/ref-intro-hero.webp | "A brass compass resting on a mossy rock." | every assessment detail page |
| /brand/result-tree.webp | (no alt) | /sample-result |
| /brand/ref-hub-hero.webp | "A stack of old books among green leaves, shelves of books behind." | /resources |
| /brand/ref-blog-self-awareness.webp | "An open notebook and a pen on a table by a window, with plants and a cup." | blog |
| /brand/ref-blog-stress.webp | "A small stack of stones on a rock, hills and a soft sunset behind." | blog |
| /brand/ref-blog-emotions.webp | "A glass jar of small glowing lights in the grass at dusk." | blog |
| /brand/ref-article-stones.webp | "A stack of smooth stones on a rock beside a stream." | blog posts |
| /brand/ref-approach-hero.webp | "A stack of smooth stones in calm water, under green leaves." | /resources?format=guide |
| /brand/org-hero.webp | (no alt) | /resources?format=guide |
| /brand/ref-about-hero.webp | "A large tree on a grassy hill at sunrise." | /about |
| /brand/ref-about-individuals.webp | "A person with a backpack sits on a hillside, looking out over green hills." | /about |
| /brand/ref-about-organisations.webp | "A circle of empty chairs on a lawn under trees." | /about |
| /brand/ref-contact-hero.webp | "A post box on a wooden post in a green meadow, hills behind." | /contact |
| /brand/v3-auth-person.webp | "A woman with her eyes closed, smiling in the sun." | /login (individual) |
| /brand/v3-auth-team.webp | "Three colleagues smile at a laptop at an office table." | /login (org) |
| /brand/v3-auth-tower.webp, /brand/v3-auth-reset.webp, /brand/app-empty.webp | (no alt) | org sign-up, reset, empty cart |
| /founder.jpg, /cofounder.png, /apurv.jpg, /techlead.png | team photos (Alok Jha, Dr. Omkar Mate, Apurva Jha, Chirag) | /about |
| res.cloudinary.com/…/ebook-covers/e48k1ckrksamktoiawte.png | "Change your Day, Not your Life." | /resources/ebooks |

### 6e. Tone of voice

Plain, calm and careful. Marketing pages use short benefit phrases ("Quick & Easy", "Practical Next Steps"). The result, FAQ and legal copy is unusually direct and hedged: it repeatedly says what the product is not ("Not a diagnosis, not a clinical screen"), names limits ("These are hypotheses to test with the people involved, not causes the survey has found."), and uses second person throughout. British/Indian spelling ("organisation", "behaviour", "programme"), with US spelling only in the `/for-organizations` and `/pricing/organizations` URLs.

---

## 7. Contact details (as published)

- Email: "alok@calmtree.in" (Need Help? box on every legal page; refunds, terms, DPA contact)
- Email: "grievance@calmtree.in" (footer line of every legal page; data requests; under-18 deletion)
- Grievance officer: "Alok Jha / Grievance Officer and Data Protection Contact, Calmtree Pvt Ltd"
- Phone: "to be confirmed before launch" (/data-rights)
- Address: "to be confirmed before launch" (/data-rights); "Our registered office is at to be confirmed before launch, Mumbai, Maharashtra, India." (/privacy-policy)
- Legal entity: "Calmtree Pvt Ltd, Mumbai, Maharashtra, India. GSTIN: to be confirmed before launch." (/refunds)
- YouTube: https://www.youtube.com/@decodeminddeep (only on /decode-your-mind)
- Instagram: https://www.instagram.com/calmtree.in (only on /decode-your-mind)
- Crisis numbers quoted on /disclaimer: "dial 112 for emergencies, or Tele-MANAS on 14416"
- No contact details on /contact, in the header or in the footer.

---

## 8. Gaps and inconsistencies

Missing content a full website would need:
1. No phone number, postal address, registered office or GSTIN; all are literally "to be confirmed before launch".
2. /contact shows no email; the only route is the form. "Book a Call" does nothing observable and there is no booking integration.
3. No social links in header or footer; YouTube/Instagram appear only on the unlinked /decode-your-mind page.
4. No testimonials, case studies, client logos, usage numbers or press.
5. No published price for the Focused Deep Dive add-on, the "Custom Solution for larger organisations" (FAQ), or the "Calmtree Pass" (refunds).
6. Partner programme has no terms, commission, eligibility or process; only a contact form.
7. Content library is thin: 3 blog posts (all by Alok Jha), 5 guides, 1 ebook. "Mini-Learning" and "Reflection Exercises" tiles have no content or links.
8. The "Journey Book" in the home meta description is not explained anywhere.
9. No newsletter or email capture.
10. Team: Hemal Jobanputra has no photo; no team bios beyond one line each.
11. Legal pages carry "This page is not final … not yet been reviewed by legal counsel" banners.
12. Sitemap has 7 URLs on the apex domain; most pages (pricing, assessments, resources, 100 assessment pages) are absent.
13. Several images have empty alt text (pricing, library, how-it-works, approach, auth, empty-cart heroes).
14. Question screens and a live result page could not be documented without accepting the assessment consent notice (see 5a).

Contradictions on the live site (a redesign must pick one; these are business decisions):
- Free count: "Start 3 Free Assessments" / "Start with 3 Free Assessments" (home, /for-individuals) vs "10 Free Assessments" (/pricing, /assessments, FAQ "10 assessments are free").
- Bundle size: "9–11 assessments" (/pricing), "(10 assessments)" and "10 Assessments" (/assessments), "9 assessments • Save ₹692" (cart).
- Single purchase: /pricing offers "Single Assessment ₹299", but FAQ says "You unlock an area of life, not a single assessment … from ₹1,999".
- Full-library access: /pricing/individuals "No full-library pass." vs /refunds "every area at once as the Calmtree Pass".
- Org programme rounds: "Pulse 1/2/3" (/for-organizations, workplace guide, pricing) vs FAQ "a Progress Pulse, a Focused Deep Dive into one area you choose, and an Annual Review Pulse"; the guide calls the Deep Dive an optional paid add-on.
- Tax wording: /terms "include applicable taxes unless stated otherwise" vs every price card "GST extra" (consistent only through the "unless stated otherwise" clause).
- Taglines: `<title>` "Bring out your best." vs H1 "Grow into your best self." vs 404 title "Understand Your Mind. Improve Your Life."
- Retake: detail pages "after 30 days"; sample result "in four weeks"; FAQ "about a month".
- Entrepreneur Resilience Index is a founder assessment by its tagline but sits in the Leadership category.
- Hosting: /privacy-policy names Vercel; the apex redirect responds with `Server: Caddy` [observation, may be a proxy in front].
