'use client'
import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import ServicesSection from '@/components/sections/ServicesSection'
import { AboutSection, WhySection, ProjectsSection, TestimonialsSection, ContactSection, Footer } from '@/components/sections/OtherSections'
import { useScrollAnimations } from '@/lib/useScrollAnimations'

const IntroOverlay  = dynamic(() => import('@/components/IntroOverlay'),           { ssr: false })

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false)

  useScrollAnimations(introComplete)

  useEffect(() => {
    if (!introComplete) return

    // Cursor glow
    const glow = document.getElementById('cursor-glow')
    if (glow) {
      const onMove = (e: MouseEvent) => {
        glow.style.left = e.clientX + 'px'
        glow.style.top  = e.clientY + 'px'
      }
      window.addEventListener('mousemove', onMove, { passive: true })
      return () => window.removeEventListener('mousemove', onMove)
    }
  }, [introComplete])

  useEffect(() => {
    if (!introComplete) return

    // Scroll progress
    const progress = document.getElementById('scroll-progress')
    const onScroll = () => {
      if (!progress) return
      const scrolled  = window.scrollY
      const maxScroll = document.body.scrollHeight - window.innerHeight
      progress.style.width = (scrolled / maxScroll * 100) + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [introComplete])

  return (
    <>
      {/* Intro */}
      <IntroOverlay onComplete={() => setIntroComplete(true)} />

      {/* Scroll progress bar */}
      <div id="scroll-progress" />

      {/* Cursor glow */}
      <div className="cursor-glow" id="cursor-glow" />

      {/* App */}
      <Navbar />
      <main>
        <HeroSection active={introComplete} />
        <ServicesSection active={introComplete} />
        <AboutSection />
        <WhySection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
