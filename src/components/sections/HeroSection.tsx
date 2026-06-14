'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { STATS } from '@/data'

gsap.registerPlugin(ScrollTrigger)

const HeroCinematicScene = dynamic(() => import('@/components/3d/HeroCinematicScene'), { ssr: false })

export default function HeroSection({ active = true }: { active?: boolean }) {
  useEffect(() => {
    if (!active) return

    const triggers: ScrollTrigger[] = []

    document.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count || '0')
      const suffix = el.dataset.suffix || '+'
      triggers.push(ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: function () {
              el.textContent = Math.round(this.targets()[0].val) + suffix
            },
          })
        },
      }))
    })

    return () => triggers.forEach(trigger => trigger.kill())
  }, [active])

  return (
    <section id="hero" className="hero-section">
      <div className="grid-bg" />
      {active && <HeroCinematicScene />}

      <div className="hero-copy">
        <div className="hero-badge reveal">
          <span />
          Design. Develop. Elevate.
        </div>

        <h1 className="reveal hero-title">
          Build with Purpose.<br />
          <span>Launch with Confidence.</span>
        </h1>

        <p className="reveal hero-description">
          We create high-performance websites and scalable systems that support growth, streamline operations, and elevate your market presence.
        </p>

        <div className="reveal" style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
          <a href="#services" className="btn-primary">
            Explore Services
            <svg width="14" viewBox="0 0 24 24" fill="white"><path d="M5 12h14M12 5l7 7-7 7" stroke="white" strokeWidth="2" fill="none"/></svg>
          </a>
          <a href="#contact" className="btn-outline">Start a Project</a>
        </div>

        <div className="reveal hero-stats">
          {STATS.map(s => (
            <div key={s.label}>
              <div data-count={s.count} data-suffix={s.suffix} className="hero-stat-number">
                0{s.suffix}
              </div>
              <div className="hero-stat-label">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
