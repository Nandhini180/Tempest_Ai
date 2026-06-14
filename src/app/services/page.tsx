import Image from 'next/image'
import { SERVICE_DETAILS } from '@/data'

export default function ServicesPricingPage() {
  return (
    <main className="services-detail-page">
      <header className="services-detail-nav">
        <a href="/#hero" className="footer-brand">
          <div className="brand-logo-mark">
            <Image src="/assets/images/tempest_logo_uploaded.png" alt="Tempest logo" width={38} height={38} priority />
          </div>
          <span className="brand-wordmark">Tempest</span>
        </a>
        <nav>
          <a href="/#services">Services</a>
          <a href="/#projects">Projects</a>
          <a href="/#contact" className="btn-primary">Start a Project</a>
        </nav>
      </header>

      <section className="services-detail-hero">
        <div className="section-label">Services & Pricing</div>
        <h1>
          Choose the digital solution that fits your next stage.
        </h1>
        <p>
          Clear packages, refined delivery, and scalable systems for brands that want premium execution without confusion.
        </p>
      </section>

      <section className="services-detail-grid">
        {SERVICE_DETAILS.map((service, index) => (
          <article id={service.slug} key={service.slug} className="service-detail-card">
            <div className="service-detail-head">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2>{service.title}</h2>
                <strong>{service.price}</strong>
              </div>
            </div>

            <p>{service.summary}</p>

            {'packages' in service && service.packages ? (
              <div className="package-grid">
                {service.packages.map((pack) => (
                  <div key={pack.name} className="package-card">
                    <h3>{pack.name}</h3>
                    <strong>{pack.price}</strong>
                    <p>{pack.description}</p>
                    <ul>
                      {pack.includes.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null}

            {'tiers' in service && service.tiers ? (
              <div className="hosting-tier-grid">
                {service.tiers.map((tier) => (
                  <div key={tier.name} className="package-card">
                    <h3>{tier.name}</h3>
                    <strong>{tier.price}</strong>
                    <p>{tier.description}</p>
                  </div>
                ))}
              </div>
            ) : null}

            {'addons' in service && service.addons ? (
              <div className="addons-panel">
                <h3>Add-On Services</h3>
                <div>
                  {service.addons.map((addon) => <span key={addon}>{addon}</span>)}
                </div>
              </div>
            ) : null}
          </article>
        ))}
      </section>
    </main>
  )
}
