'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { NAV_LINKS } from '@/data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobile] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.to(navRef.current, { opacity: 1, y: 0, duration: 0.55, delay: 0.15, ease: 'power2.out' })
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleClick = (href: string) => {
    setMobile(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav ref={navRef} style={{ opacity: 0, transform: 'translateY(-20px)' }} className={`
        fixed top-0 left-0 right-0 z-[1000] px-[5%] h-[72px]
        flex items-center justify-between
        backdrop-blur-xl border-b border-[rgba(105,231,255,0.14)]
        transition-all duration-500
        ${scrolled ? 'bg-[rgba(1,4,10,0.94)] shadow-[0_8px_40px_rgba(0,0,0,0.42)]' : 'bg-[rgba(1,4,10,0.72)]'}
      `}>
        <a href="#hero" onClick={() => handleClick('#hero')} className="flex items-center gap-2.5 cursor-pointer">
          <div className="brand-logo-mark">
            <Image src="/assets/images/tempest_logo_uploaded.png" alt="Tempest logo" width={38} height={38} priority />
          </div>
          <span className="brand-wordmark">Tempest</span>
        </a>

        <ul className="hidden md:flex items-center gap-9 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleClick(link.href)}
                className="nav-link-button"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleClick('#contact')}
              className="btn-primary"
              style={{ padding: '10px 24px', fontSize: '0.85rem' }}
            >
              Let&apos;s Build
            </button>
          </li>
        </ul>

        <button className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer bg-transparent border-none"
          onClick={() => setMobile(true)} aria-label="Open menu">
          {[0, 1, 2].map(i => (
            <span key={i} style={{ display: 'block', width: 24, height: 2, background: '#69e7ff', borderRadius: 2 }} />
          ))}
        </button>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button
          onClick={() => setMobile(false)}
          style={{
            position: 'absolute', top: 24, right: 24,
            fontSize: '1.5rem', color: '#b9ced6', cursor: 'pointer',
            background: 'none', border: 'none', padding: 8,
          }}
          aria-label="Close menu"
        >x</button>
        {NAV_LINKS.map(link => (
          <button key={link.href}
            onClick={() => handleClick(link.href)}
            className="mobile-nav-link"
          >
            {link.label}
          </button>
        ))}
        <button onClick={() => handleClick('#contact')} className="btn-primary mt-4">
          Let&apos;s Build
        </button>
      </div>
    </>
  )
}
