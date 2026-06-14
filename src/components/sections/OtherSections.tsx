'use client'

import Image from 'next/image'
import { FormEvent } from 'react'
import { motion } from 'framer-motion'
import { PROJECTS, SERVICES, TESTIMONIALS, WHY_CARDS } from '@/data'

const sectionTitle = {
  fontFamily: 'Syne, sans-serif',
  fontSize: 'clamp(2.2rem,5vw,3.8rem)',
  fontWeight: 800,
  lineHeight: 1.1,
  letterSpacing: 0,
} as const

export function AboutSection() {
  const pillars = [
    { icon: '01', title: 'Precise Strategy', desc: 'Every build starts with clarity around audience, goals, and launch priorities.' },
    { icon: '02', title: 'Premium Execution', desc: 'Design, development, and content are shaped into one polished experience.' },
    { icon: '03', title: 'Secure Delivery', desc: 'Performance, trust, and reliability are handled before your launch goes live.' },
    { icon: '04', title: 'Scalable Systems', desc: 'We create digital foundations that can grow as your company grows.' },
  ]

  return (
    <section id="about" className="section-band section-band-deep">
      <div className="about-grid">
        <motion.div className="reveal" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <div className="about-visual">
            <img src="/assets/images/software_design.jpg" alt="Tempest Studio" />
          </div>
          <div className="about-badge">
            <div>3+</div>
            <span>Years of Excellence</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }}>
          <div className="section-label reveal">Who We Are</div>
          <h2 className="reveal" style={sectionTitle}>
            Driven by <span className="gradient-text">Craft,</span><br />
            Measured by Impact
          </h2>
          <p className="section-copy reveal">
            Tempest is a digital innovation studio built for brands that care about first impressions, reliable systems, and measurable business momentum.
          </p>
          <p className="section-copy reveal">
            From discovery to launch support, our process is direct, collaborative, and focused on turning your idea into a digital presence that feels premium and performs with confidence.
          </p>

          <div className="about-pillars">
            {pillars.map(p => (
              <motion.div key={p.title} whileHover={{ y: -4, borderColor: 'rgba(105,231,255,0.38)' }} className="mini-card">
                <div className="mini-card-icon">{p.icon}</div>
                <div className="mini-card-title">{p.title}</div>
                <div className="mini-card-copy">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function WhySection() {
  return (
    <section id="why" className="section-band">
      <div className="section-label reveal">Why Tempest</div>
      <h2 className="reveal" style={sectionTitle}>
        The Tempest <span className="gradient-text">Advantage</span>
      </h2>

      <div className="advantage-grid">
        {WHY_CARDS.map((c, i) => (
          <motion.div
            key={c.title}
            className="why-card reveal"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.45, delay: (i % 4) * 0.05 }}
            whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(20,184,166,0.16)' }}
          >
            <div className="why-card-icon">{c.icon}</div>
            <div className="why-card-title">{c.title}</div>
            <div className="why-card-copy">{c.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="section-band section-band-deep">
      <div className="section-label reveal">Our Work</div>
      <h2 className="reveal" style={{ ...sectionTitle, marginBottom: 8 }}>
        Real Clients, <span className="gradient-text">Real Results</span>
      </h2>
      <p className="section-copy reveal" style={{ maxWidth: 560, marginBottom: 56 }}>
        Every project here is launched with a clear purpose: stronger presence, smoother operations, and business value that can be measured.
      </p>

      <div className="project-grid">
        {PROJECTS.map((p, i) => (
          <motion.div key={p.name} className="project-card reveal" initial={{ opacity: 0, y: 38 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.48, delay: (i % 3) * 0.06 }} whileHover={{ y: -5 }}>
            <div className="project-card-head">
              <div style={{ flex: 1 }}>
                <div className="project-name">{p.name}</div>
              </div>
              <div className="project-tag">{p.tag}</div>
            </div>
            <div className="project-card-body">
              <p>{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  const all = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section id="testimonials" className="section-band testimonials-section">
      <div style={{ paddingLeft: '5%', paddingRight: '5%' }}>
        <div className="section-label reveal">Social Proof</div>
        <h2 className="reveal" style={{ ...sectionTitle, marginBottom: 56 }}>
          Clients Who <span className="gradient-text">Trust Us</span>
        </h2>
      </div>

      <div style={{ overflow: 'hidden' }}>
        <div className="testimonials-track">
          {all.map((t, i) => {
            const initials = t.name.split(' ').map(n => n[0]).join('').slice(0, 2)
            return (
              <div key={`${t.name}-${i}`} className="testimonial-card">
                <div className="stars">*****</div>
                <p>"{t.quote}"</p>
                <div className="testimonial-person">
                  <div>{initials}</div>
                  <span>
                    <strong>{t.name}</strong>
                    <small>{t.role} / {t.service}</small>
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const message = [
      'New Tempest project inquiry',
      `Name: ${data.get('name') || '-'}`,
      `Email: ${data.get('email') || '-'}`,
      `Service: ${data.get('service') || '-'}`,
      `Message: ${data.get('message') || '-'}`,
    ].join('\n')

    window.location.href = `https://api.whatsapp.com/send/?phone=919042991193&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`
  }

  return (
    <section id="contact" className="section-band section-band-deep">
      <div className="section-label reveal">Get in Touch</div>
      <h2 className="reveal contact-title">
        Let&apos;s Build Something <span className="gradient-text">Extraordinary</span>
      </h2>
      <p className="section-copy reveal" style={{ maxWidth: 560, marginBottom: 56 }}>
        Whether you have a project in mind or just want to explore possibilities, we&apos;d love to hear from you.
      </p>

      <div className="contact-grid">
        <div>
          {[
            { icon: 'EM', label: 'Email', value: 'tempest.ai6designer@gmail.com' },
            { icon: 'RT', label: 'Response Time', value: 'Within 24 hours' },
            { icon: 'AV', label: 'Availability', value: 'Open for new projects' },
          ].map(item => (
            <div key={item.label} className="contact-info-row">
              <div>{item.icon}</div>
              <span>
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Name<input name="name" type="text" placeholder="Your name" className="form-input" required /></label>
            <label>Email<input name="email" type="email" placeholder="your@email.com" className="form-input" required /></label>
          </div>
          <label>
            Service
            <select name="service" className="form-input" required defaultValue="">
              <option value="" disabled>Select a service</option>
              {SERVICES.map(service => (
                <option key={service.slug} value={service.title}>{service.title}</option>
              ))}
            </select>
          </label>
          <label>Message<textarea name="message" placeholder="Tell us about your project..." className="form-textarea" required /></label>
          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Send Message to WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8.2V6.6c0-.8.5-1.1 1.2-1.1H17V2.4c-.9-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.2v1.8H7.5v3.5h2.8V22H14V11.7h2.8l.5-3.5H14Z" />
    </svg>
  )
}

export function Footer() {
  const footerColumns = [
    {
      title: 'Services',
      links: [
        { label: 'Website Design', href: '/services#website-designing' },
        { label: 'Software Dev', href: '/services#software-development' },
        { label: 'Hosting & SEO', href: '/services#web-hosting-maintenance' },
        { label: 'Marketing', href: '/services#social-media-marketing' },
        { label: 'E-Commerce', href: '/services#e-commerce-development' },
        { label: 'AI Chatbots', href: '/services#ai-chatbot-integration' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/#about' },
        { label: 'Projects', href: '/#projects' },
        { label: 'Testimonials', href: '/#testimonials' },
        { label: 'Contact', href: '/#contact' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Start a Project', href: '/#contact' },
        { label: 'Email Us', href: 'mailto:tempest.ai6designer@gmail.com' },
      ],
    },
  ]

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <div className="brand-logo-mark">
              <Image src="/assets/images/tempest_logo_uploaded.png" alt="Tempest logo" width={38} height={38} />
            </div>
            <span className="brand-wordmark">Tempest</span>
          </div>
          <p>
            Digital innovation studio crafting high-performance websites, software, and marketing solutions.
          </p>
          <div className="footer-socials">
            <a href="https://www.instagram.com/tempest_ai6?igsh=MWRjYXBzZG9rZ3FzOQ==" target="_blank" rel="noreferrer" aria-label="Tempest Instagram"><InstagramIcon /></a>
            <a href="https://www.facebook.com/share/1CkYERFhRg/" target="_blank" rel="noreferrer" aria-label="Tempest Facebook"><FacebookIcon /></a>
          </div>
        </div>

        {footerColumns.map(col => (
          <div key={col.title}>
            <div className="footer-column-title">{col.title}</div>
            <ul>
              {col.links.map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <div>Copyright 2026 Tempest Digital Studio. All rights reserved.</div>
        <div>Build with purpose. Launch with confidence.</div>
      </div>
    </footer>
  )
}
