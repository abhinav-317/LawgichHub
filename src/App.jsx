import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LegalVisuals from './components/LegalVisuals'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const targets = [...document.querySelectorAll('[data-reveal], .section-intro, .judgment-points, .judgment-panel, #faq .space-y-3 > div')]
    document.documentElement.classList.add('has-motion')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -42px' })
    targets.forEach((target) => observer.observe(target))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-motion')
    }
  }, [])

  return (
    <div className="site-shell">
      <Navbar />
      <main>
        <Hero />
        <LegalVisuals />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
