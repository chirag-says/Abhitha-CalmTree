// Links shared by the nav and footer (docs/audit/shared-js.md §3 and §13).

export const PAGE_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#service' },
  { label: 'Pricing', href: '/#pricing' },
] as const

export const FOOTER_SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Twitter', href: 'https://x.com' },
  { label: 'Linkedin', href: 'https://linkedin.com' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
] as const

export const FOOTER_INFO = [
  { icon: 'envelope', label: 'test@gmail.com', href: 'mailto:test@gmail.com' },
  { icon: 'phone', label: '+123 456 000', href: 'tel:+123456000' },
  { icon: 'mapPin', label: 'California, USA', href: 'https://www.google.com/maps' },
] as const

export const CREDIT = {
  name: 'Anayatul Islam',
  href: 'https://x.com/anayatul_islam',
} as const
