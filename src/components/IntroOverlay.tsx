'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface IntroOverlayProps {
  onComplete: () => void
}

const LETTERS = 'TEMPEST'.split('')
const BEAMS = Array.from({ length: 18 }, (_, i) => i)
const SPARKS = Array.from({ length: 34 }, (_, i) => i)

export default function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLDivElement>(null)
  const bloomRef = useRef<HTMLDivElement>(null)
  const flashRef = useRef<HTMLDivElement>(null)
  const shutterRef = useRef<HTMLDivElement>(null)
  const beamsRef = useRef<HTMLSpanElement[]>([])
  const sparksRef = useRef<HTMLSpanElement[]>([])
  const lettersRef = useRef<HTMLSpanElement[]>([])

  useEffect(() => {
    const context = gsap.context(() => {
      const compact = window.matchMedia('(max-width: 620px)').matches

      gsap.set(beamsRef.current, {
        opacity: 0,
        scaleY: 0.1,
        yPercent: 75,
        rotateZ: () => gsap.utils.random(compact ? -4 : -7, compact ? 4 : 7),
        transformOrigin: '50% 100%',
      })

      gsap.set(sparksRef.current, {
        opacity: 0,
        x: () => gsap.utils.random(compact ? -180 : -520, compact ? 180 : 520),
        y: () => gsap.utils.random(compact ? -150 : -260, compact ? 150 : 260),
        scale: () => gsap.utils.random(0.25, compact ? 0.9 : 1.25),
      })

      gsap.set(lettersRef.current, {
        opacity: 0,
        z: compact ? -160 : -720,
        y: compact ? 22 : 48,
        rotateX: compact ? -22 : -64,
        filter: `blur(${compact ? 8 : 24}px)`,
        transformOrigin: `50% 50% ${compact ? -40 : -120}px`,
      })

      gsap.set([logoRef.current, taglineRef.current], { opacity: 0, y: compact ? 10 : 18, filter: `blur(${compact ? 6 : 16}px)` })
      gsap.set(wordRef.current, { perspective: compact ? 420 : 900, transformStyle: 'preserve-3d' })
      gsap.set(stageRef.current, { scale: compact ? 1.02 : 1.08 })
      gsap.set(shutterRef.current, { scaleX: 0, transformOrigin: '50% 50%' })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          gsap.to(overlayRef.current, {
            opacity: 0,
            duration: 0.65,
            ease: 'power2.inOut',
            onComplete: () => {
              if (overlayRef.current) overlayRef.current.style.display = 'none'
              onComplete()
            },
          })
        },
      })

      tl.to(flashRef.current, { opacity: 0.85, duration: 0.05, ease: 'none' }, 0)
        .to(flashRef.current, { opacity: 0, duration: 0.32, ease: 'power2.out' }, 0.05)
        .to(stageRef.current, { scale: 1, duration: compact ? 2.35 : 3.1, ease: 'power1.out' }, 0)
        .to(
          beamsRef.current,
          {
            opacity: () => gsap.utils.random(0.28, 0.88),
            scaleY: () => gsap.utils.random(compact ? 0.8 : 1.1, compact ? 1.7 : 2.6),
            yPercent: compact ? -8 : -22,
            duration: compact ? 0.9 : 1.15,
            stagger: { each: 0.018, from: 'center' },
            ease: 'expo.out',
          },
          0.08,
        )
        .to(
          beamsRef.current,
          {
            x: () => gsap.utils.random(compact ? -18 : -42, compact ? 18 : 42),
            opacity: 0,
            scaleY: compact ? 2.4 : 4.6,
            duration: compact ? 0.62 : 0.82,
            stagger: { each: 0.012, from: 'edges' },
            ease: 'power4.in',
          },
          0.92,
        )
        .to(bloomRef.current, { opacity: compact ? 0.72 : 1, scale: compact ? 1.12 : 1.35, duration: 0.5, ease: 'power2.out' }, 0.24)
        .to(bloomRef.current, { opacity: compact ? 0.16 : 0.24, scale: compact ? 1.8 : 2.8, duration: compact ? 1.15 : 1.7, ease: 'power2.inOut' }, 0.74)
        .to(
          sparksRef.current,
          {
            opacity: () => gsap.utils.random(0.3, 0.95),
            x: () => gsap.utils.random(compact ? -300 : -850, compact ? 300 : 850),
            y: () => gsap.utils.random(compact ? -190 : -360, compact ? 190 : 360),
            duration: compact ? 1.25 : 1.8,
            stagger: { each: 0.01, from: 'random' },
            ease: 'power2.out',
          },
          0.12,
        )
        .to(sparksRef.current, { opacity: 0, duration: 0.7, stagger: 0.004 }, 1.45)
        .to(
          lettersRef.current,
          {
            opacity: 1,
            z: 0,
            y: 0,
            rotateX: 0,
            filter: 'blur(0px)',
            duration: compact ? 0.72 : 0.95,
            stagger: { each: 0.065, from: 'center' },
            ease: 'expo.out',
          },
          0.76,
        )
        .fromTo(
          wordRef.current,
          { scale: compact ? 0.98 : 0.94 },
          { scale: 1, duration: 1.4, ease: 'power2.out' },
          0.7,
        )
        .to(
          wordRef.current,
          {
            textShadow:
              '0 0 16px rgba(105, 231, 255, 0.95), 0 0 62px rgba(20, 184, 166, 0.62), 0 0 150px rgba(37, 99, 235, 0.5)',
            duration: 0.22,
            ease: 'power4.in',
          },
          1.48,
        )
        .to(
          wordRef.current,
          {
            textShadow:
              '0 0 8px rgba(210, 247, 255, 0.7), 0 0 34px rgba(20, 184, 166, 0.36)',
            duration: 0.54,
            ease: 'power2.out',
          },
          1.7,
        )
        .to(logoRef.current, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.58 }, 1.2)
        .to(taglineRef.current, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.58 }, 1.58)
        .to({}, { duration: 0.9 })
        .to(shutterRef.current, { scaleX: 1, duration: 0.45, ease: 'power4.inOut' }, 2.7)
        .to([wordRef.current, logoRef.current, taglineRef.current], { opacity: 0, duration: 0.2 }, 2.72)
        .to(shutterRef.current, { scaleX: 0, duration: 0.52, ease: 'power3.inOut' }, 3.08)
    }, overlayRef)

    return () => context.revert()
  }, [onComplete])

  return (
    <div ref={overlayRef} className="intro-overlay" role="presentation" aria-hidden="true">
      <div ref={flashRef} className="intro-flash" />
      <div ref={stageRef} className="tempest-title-stage">
        <div className="intro-depth-grid" />
        <div className="intro-vignette" />

        <div className="intro-beam-field">
          {BEAMS.map((beam) => (
            <span
              key={beam}
              ref={(node) => {
                if (node) beamsRef.current[beam] = node
              }}
              className="intro-beam"
              style={{
                left: `${(beam / (BEAMS.length - 1)) * 100}%`,
                height: `${46 + (beam % 7) * 8}vh`,
                animationDelay: `${beam * 0.03}s`,
              }}
            />
          ))}
        </div>

        <div ref={bloomRef} className="intro-bloom" />

        <div className="intro-spark-field">
          {SPARKS.map((spark) => (
            <span
              key={spark}
              ref={(node) => {
                if (node) sparksRef.current[spark] = node
              }}
              className="intro-spark"
            />
          ))}
        </div>

        <div className="intro-title-lockup">
          <div ref={logoRef} className="intro-brand-mark">
            <img src="/assets/images/tempest_logo_requested.png" alt="" aria-hidden="true" />
          </div>
          <div ref={wordRef} className="intro-logo-text" aria-label="TEMPEST">
            {LETTERS.map((letter, index) => (
              <span
                key={`${letter}-${index}`}
                ref={(node) => {
                  if (node) lettersRef.current[index] = node
                }}
              >
                {letter}
              </span>
            ))}
          </div>
          <div ref={taglineRef} className="intro-tagline">
            Digital Innovation Studio
          </div>
        </div>

        <div ref={shutterRef} className="intro-shutter" />
      </div>
    </div>
  )
}
