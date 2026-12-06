import { Link } from 'react-router-dom'
import { PageShell } from '../components/PageShell'
import { services } from '../data/content'

export function ServicesPage() {
  return (
    <PageShell eyebrow="Services" title="Start with the nearest commercial demand. Then climb.">
      <div className="service-stack">
        {services.map((service) => (
          <article key={service.id} className={`service-card tone-${service.tone}`}>
            <div className="service-copy">
              <p className="service-index">{service.index}</p>
              <h2>{service.name}</h2>
              <h3>{service.headline}</h3>
              <p>{service.summary}</p>
              <ul>
                {service.looksLike.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <Link to="/contact" className="close-cta">
        WhatsApp me
      </Link>
    </PageShell>
  )
}
