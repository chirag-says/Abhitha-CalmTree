import type { Metadata } from 'next'
import { About } from '@/components/sections/About'
import { Compare } from '@/components/sections/Compare'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { HomeContact } from '@/components/sections/HomeContact'
import { Pricing } from '@/components/sections/Pricing'
import { Process } from '@/components/sections/Process'
import { Services } from '@/components/sections/Services'
import { Team } from '@/components/sections/Team'
import { Testimonials } from '@/components/sections/Testimonials'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'

export const metadata: Metadata = {
  title: 'Home - MindCare — Your Path to Emotional Balance & Wellness',
  description:
    'Experience a more human approach to mental health. Connect with expert therapists and access personalized tools designed to help you thrive daily.',
}

// Section order of the original home page (docs/audit/home-js.md).
export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <Faq />
      <Pricing />
      <Compare />
      <Team />
      <HomeContact />
    </main>
  )
}
