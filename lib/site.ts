// Links shared by the nav and footer (CONTENT.md §2). Labels and order follow calmtree.in.

/** The CalmTree product: accounts, assessments, cart, legal pages. This site links to it (docs/calmtree/PLAN.md A1). */
export const APP_ORIGIN = 'https://www.calmtree.in'

export const app = (path: string) => `${APP_ORIGIN}${path}`

export const SITE = {
  name: 'Calmtree',
  tagline: 'Understand · Reflect · Grow',
  blurb: 'Self-reflection assessments for individuals and confidential workplace insights for organisations.',
  disclaimer:
    'Calmtree assessments and content are educational self-reflection resources. They do not provide diagnosis, treatment, emergency support or a substitute for qualified professional care.',
  email: 'alok@calmtree.in',
} as const

export const LOGIN_HREF = app('/login?mode=individual')
export const SIGNUP_HREF = app('/signup')
export const ORG_SIGNUP_HREF = app('/signup/organisation')

export const NAV_LINKS = [
  { label: 'Individuals', href: '/for-individuals' },
  { label: 'Organisations', href: '/for-organizations' },
  { label: 'Partners', href: '/partners' },
  { label: 'Human Signals', href: '/humansignals' },
  { label: 'Pricing', href: '/pricing' },
] as const

/** The first three rows of the "Assessments" panel, with the live site's sub-lines. */
export const ASSESSMENT_MENU = [
  { label: 'All assessments', note: 'Every area in one library', href: '/assessments' },
  { label: 'How Calmtree Works', note: 'From a question to a next step', href: '/how-it-works' },
  { label: 'Our Approach', note: 'How the assessments are made, and their limits', href: '/approach' },
] as const

export type FooterLink = { label: string; href: string }

export const FOOTER_COLUMNS: readonly { title: string; links: readonly FooterLink[] }[] = [
  {
    title: 'Explore',
    links: [
      { label: 'For Individuals', href: '/for-individuals' },
      { label: 'For Organisations', href: '/for-organizations' },
      { label: 'Assessments', href: '/assessments' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Sample report', href: '/sample-result' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Guides', href: app('/resources') },
      { label: 'FAQs', href: '/faq' },
      { label: 'Blog', href: app('/blog') },
      { label: 'Ebooks', href: app('/resources/ebooks') },
      { label: 'HumanSignals', href: '/humansignals' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Calmtree', href: '/about' },
      { label: 'How Calmtree Works', href: '/how-it-works' },
      { label: 'Our Approach', href: '/approach' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: app('/privacy-policy') },
      { label: 'Terms of Use', href: app('/terms') },
      { label: 'Payments & Refunds', href: app('/refunds') },
      { label: 'Educational Use & Disclaimers', href: app('/disclaimer') },
      { label: 'Data Protection (DPDP)', href: app('/data-rights') },
    ],
  },
]

export const FOOTER_BOTTOM: readonly FooterLink[] = [
  { label: 'Workplace privacy', href: app('/privacy/workplace') },
  { label: 'Cookies', href: app('/cookies') },
  { label: 'Data processing terms', href: app('/dpa') },
]

export const isExternal = (href: string) => /^https?:\/\//.test(href)
