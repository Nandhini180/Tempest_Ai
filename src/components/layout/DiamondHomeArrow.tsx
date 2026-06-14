'use client'

import { MouseEvent, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function DiamondHomeArrow() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (maxScroll <= 0) {
        setVisible(false)
        return
      }

      setVisible(window.scrollY / maxScroll > 0.86)
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)

    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [pathname])

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return

    event.preventDefault()
    const hero = document.getElementById('hero')
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth' })
      return
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <a
      href="/#hero"
      aria-label="Return to main page"
      className={`diamond-home-arrow ${visible ? 'is-visible' : ''}`}
      onClick={handleClick}
    >
      <span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 5 5 12m7-7 7 7m-7-7v14" />
        </svg>
      </span>
    </a>
  )
}
