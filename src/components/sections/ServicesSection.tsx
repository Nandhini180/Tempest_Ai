'use client'
import { SERVICES } from '@/data'
import dynamic from 'next/dynamic'

const ServicesScene = dynamic(() => import('@/components/3d/ServicesScene'), { ssr: false })

export default function ServicesSection({ active = true }: { active?: boolean }) {
  return (
    <section id="services" className="services-section" style={{
      position: 'relative', background: 'linear-gradient(180deg,#031014,#07151c)',
      padding: 'clamp(80px,10vw,140px) 5%', overflow: 'hidden',
    }}>
      {active && <ServicesScene />}

      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div className="services-header" style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-end', marginBottom: 64, gap: 32, flexWrap: 'wrap',
        }}>
          <div>
            <div className="section-label reveal">What We Do</div>
            <h2 className="reveal services-title" style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(2.2rem,5vw,3.8rem)',
              fontWeight: 800, lineHeight: 1.1,
              letterSpacing: 0,
            }}>
              Our <span className="gradient-text">Services</span>
            </h2>
          </div>
          <p className="reveal services-copy" style={{
            fontSize: '1.05rem', color: '#8BA4C8',
            maxWidth: 360, lineHeight: 1.8,
          }}>
            From concept to deployment - end-to-end digital solutions tailored to your business goals.
          </p>
        </div>

        {/* Grid */}
        <div className="services-grid" style={{
          display: 'grid',
          gap: 24,
        }}>
          {SERVICES.map((s, i) => (
            <article
              key={s.title}
              className="service-card reveal"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="service-card-glow" />

              {/* Image */}
              <div className="service-image-frame">
                <img
                  src={s.img} alt={s.title}
                  loading="lazy"
                  style={{
                    width: '100%', height: '100%', objectFit: 'contain',
                    transition: 'transform 0.5s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
                {/* Shimmer overlay on hover */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, transparent 40%, rgba(56,189,248,0.08) 60%, transparent 80%)',
                  pointerEvents: 'none',
                }} />
              </div>

              {/* Body */}
              <div style={{ padding: '24px 28px 32px' }}>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '0.7rem', fontWeight: 700, color: '#38BDF8',
                  letterSpacing: '0.2em', marginBottom: 10,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 10,
                }}>
                  {s.title}
                </div>
                <div style={{ fontSize: '0.88rem', color: '#8BA4C8', lineHeight: 1.7 }}>
                  {s.desc}
                </div>
              </div>

              {/* Arrow */}
              <a href={`/services#${s.slug}`} aria-label={`View ${s.title} pricing and details`} style={{
                position: 'absolute', bottom: 24, right: 24,
                width: 36, height: 36, borderRadius: '50%',
                background: 'rgba(37,99,235,0.15)',
                border: '1px solid rgba(56,189,248,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg viewBox="0 0 24 24" stroke="white" strokeWidth="2.5" fill="none" width="13">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
