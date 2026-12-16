// Organisation programme content, verbatim from docs/calmtree/CONTENT.md §3.3 "For Organisations",
// §3.8 "Pricing for Organisations" and §3.15 "Workplace measurement guide".

// §3.3, the three benefits.
export const ORG_BENEFITS: readonly { title: string; text: string }[] = [
  {
    title: 'Understand Workplace Patterns',
    text: 'Get a clear view of strengths and areas of focus across teams.',
  },
  {
    title: 'Track Change Over Time',
    text: 'See how people and teams progress across the year.',
  },
  {
    title: 'Identify Opportunities to Improve',
    text: 'Turn insights into practical workplace interventions.',
  },
] as const

// Names, quarters and text from §3.3 "How the Programme Works"; question counts from §3.15 "The year".
// "check‑in" carries the source's non-breaking hyphen (U+2011).
export const ORG_ROUNDS: readonly { name: string; quarter: string; text: string; questions: string }[] = [
  {
    name: 'Foundation Scan',
    quarter: 'Quarter 1',
    text: 'A baseline assessment to understand the current workplace landscape.',
    questions: '30 questions',
  },
  {
    name: 'Pulse 1',
    quarter: 'Quarter 2',
    text: 'A short, focused check‑in to track progress and changes.',
    questions: '14 questions',
  },
  {
    name: 'Pulse 2',
    quarter: 'Quarter 3',
    text: 'A short, focused check‑in to track progress and changes.',
    questions: '14 questions',
  },
  {
    name: 'Pulse 3',
    quarter: 'Quarter 4',
    text: 'A short, focused check‑in to track progress and changes.',
    questions: '14 questions',
  },
] as const

// §3.3 "10 Workplace Dimensions We Assess".
export const ORG_DIMENSIONS: readonly { name: string; text: string }[] = [
  { name: 'Leadership & Trust', text: 'Clarity and trust in senior leadership.' },
  { name: 'Manager Effectiveness', text: 'Direct manager support, feedback and listening.' },
  { name: 'Communication & Transparency', text: 'Timely, usable organisational communication.' },
  { name: 'Role Clarity & Accountability', text: 'Expectations, ownership and decision rights.' },
  { name: 'Collaboration & Teamwork', text: 'Support and resolution across teams.' },
  { name: 'Workload & Wellbeing', text: 'Manageable workload, recovery and support.' },
  { name: 'Psychological Safety & Inclusion', text: 'Speaking up and respectful participation.' },
  { name: 'Engagement & Purpose', text: 'Meaning, motivation and contribution.' },
  { name: 'Growth & Recognition', text: 'Learning, recognition and advancement clarity.' },
  { name: 'Change Readiness & Agility', text: 'Support and adaptation through change.' },
] as const

// §3.8 "Prices by organisation size". price is ₹ per employee per assessment.
export const ORG_TIERS: readonly {
  size: string
  min: number
  max: number | null
  price: number
  discount: string | null
  annual: string
}[] = [
  { size: 'Up to 15', min: 1, max: 15, price: 200, discount: null, annual: '₹12,000' },
  { size: '16 – 50', min: 16, max: 50, price: 180, discount: '10% Off', annual: '₹36,000' },
  { size: '51 – 100', min: 51, max: 100, price: 170, discount: '15% Off', annual: '₹68,000' },
  { size: '101 – 250', min: 101, max: 250, price: 160, discount: '20% Off', annual: '₹1,60,000' },
  { size: '251+', min: 251, max: null, price: 150, discount: '25% Off', annual: 'Based on actual employee count' },
] as const

// §3.8 "What’s Included".
export const ORG_INCLUDED: readonly string[] = [
  'Foundation Scan (baseline insights)',
  '3 Quarterly Pulses (track change and impact)',
  'Aggregated Reports (group findings only)',
  'Organisation Dashboard (scores, trends and key priorities)',
  'Suggested Improvements (with practical next steps)',
] as const

// §3.15 "What leaders see": the reporting rule, first two sentences.
export const ORG_PRIVACY = {
  fact: 'Results appear only for groups of at least 7 people who responded.',
  detail: 'Smaller groups are combined, and any figure that could be worked out from the others is withheld too.',
} as const

// §3.15 "What it will not do".
export const ORG_WILL_NOT: readonly string[] = [
  "Show any individual's answers, scores or comments, at any price.",
  "Support decisions about one person's hiring, pay, promotion or employment.",
  'Diagnose anyone, or say why a score moved. It describes; people explain.',
  'Forecast where scores will go.',
] as const
