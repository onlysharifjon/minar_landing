import Header         from '@/components/Header'
import Hero           from '@/components/Hero'
import Courses        from '@/components/Courses'
import Platform       from '@/components/Platform'
import WhyUs          from '@/components/WhyUs'
import Teachers       from '@/components/Teachers'
import Locations      from '@/components/Locations'
import Testimonials   from '@/components/Testimonials'
import Pricing        from '@/components/Pricing'
import FAQ            from '@/components/FAQ'
import ContactForm    from '@/components/ContactForm'
import Footer         from '@/components/Footer'
import StickyMobileCTA from '@/components/StickyMobileCTA'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Courses />
      <Platform />
      <WhyUs />
      <Teachers />
      <Locations />
      <Testimonials />
      <Pricing />
      <FAQ />
      <ContactForm />
      <Footer />
      <StickyMobileCTA />
    </main>
  )
}
