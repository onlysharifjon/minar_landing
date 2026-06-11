import Header          from '@/components/Header'
import Hero            from '@/components/Hero'
import Benefits        from '@/components/Benefits'
import Courses         from '@/components/Courses'
import Testimonials    from '@/components/Testimonials'
import Offer           from '@/components/Offer'
import HowItWorks      from '@/components/HowItWorks'
import FAQ             from '@/components/FAQ'
import ContactForm     from '@/components/ContactForm'
import Footer          from '@/components/Footer'
import StickyMobileCTA from '@/components/StickyMobileCTA'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Benefits />
      <Courses />
      <Testimonials />
      <Offer />
      <HowItWorks />
      <FAQ />
      <ContactForm />
      <Footer />
      <StickyMobileCTA />
    </main>
  )
}
