import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DemandBoard } from '../components/DemandBoard'
import { DemandField } from '../components/DemandField'
import { CustomerSummary, CustomerTabs, ResultsNote } from '../components/CustomerResults'
import { InsightCards } from '../components/InsightCards'
import { MethodField } from '../components/MethodField'
import { clients, customerResults, insights, principles, proof, services, statement } from '../data/content'
import { site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const methodPinRef = useRef<ScrollTrigger | null>(null)
  const [principle, setPrinciple] = useState(0)
  const [customerId, setCustomerId] = useState(customerResults[0].id)
  const customer = customerResults.find((item) => item.id === customerId) ?? customerResults[0]
  const words = statement.split(' ')

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from('.hero-copy > *:not(.float-tile)', {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
        })
        gsap.to('.float-tile', {
          y: -12,
          duration: 3.2,
          yoyo: true,
          repeat: -1,
          stagger: 0.4,
          ease: 'sine.inOut',
        })
      }

      gsap.utils.toArray<HTMLElement>('.statement-word').forEach((word) => {
        gsap.fromTo(
          word,
          { opacity: 0.22 },
          {
            opacity: 1,
            scrollTrigger: {
              trigger: word,
              start: 'top 82%',
              end: 'top 48%',
              scrub: true,
            },
          },
        )
      })

      const method = root.querySelector<HTMLElement>('.method')
      if (method) {
        if (reduce) {
          gsap.utils.toArray<HTMLElement>('.principle-item').forEach((item, index) => {
            ScrollTrigger.create({
              trigger: item,
              start: 'top 60%',
              end: 'bottom 40%',
              onEnter: () => setPrinciple(index),
              onEnterBack: () => setPrinciple(index),
            })
          })
        } else {
          let lastPrinciple = -1
          methodPinRef.current = ScrollTrigger.create({
            trigger: method,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * principles.length * 0.72)}`,
            pin: true,
            anticipatePin: 1,
            pinSpacing: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const next = Math.min(
                principles.length - 1,
                Math.floor(self.progress * principles.length),
              )
              if (next === lastPrinciple) return
              lastPrinciple = next
              setPrinciple(next)
            },
          })
        }
      }

      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, root)

    return () => {
      methodPinRef.current = null
      ctx.revert()
    }
  }, [])

  return (
    <div ref={rootRef} className="home">
      <section className="hero">
        <DemandField />
        <div className="hero-board">
          <DemandBoard />
          <div className="float-tile tile-a">
            <span>Commercial queries</span>
            <strong>Draft</strong>
          </div>
        </div>
        <div className="hero-copy">
          <div className="float-tile tile-b">
            <span>Meetings this month</span>
            <strong>15</strong>
          </div>
          <p className="eyebrow">{site.role}</p>
          <h1>I look at what people already search for. Then I help the business reach those closest to buying.</h1>
          <div className="float-tile tile-c">
            <span>Pages rewritten</span>
            <strong>13</strong>
          </div>
          <p>
            Data shows what people are already looking for. I start with people ready
            to buy or book, then work with people who are still comparing or just
            looking.
          </p>
        </div>
      </section>

      <section className="statement">
        <p>
          {words.map((word, index) => (
            <span key={`${word}-${index}`} className="statement-word">
              {word}{' '}
            </span>
          ))}
        </p>
      </section>

      <section className="proof" id="helped">
        <div className="section-head">
          <p className="eyebrow">People I helped</p>
          <h2>The work is meetings, pages, and journeys that reach a business.</h2>
          <p className="draft-flag">Draft figures until the live ledger is connected</p>
        </div>
        <h3 className="client-marquee-title">Clients that I worked with</h3>
        <div className="client-marquee" aria-label="Clients that I worked with">
          <div className="client-track">
            <ul className="proof-clients">
              {clients.map((client) => (
                <li key={client.name}>
                  <img src={client.logo} alt={client.name} width={88} height={88} />
                </li>
              ))}
            </ul>
            <ul className="proof-clients proof-clients-loop" aria-hidden="true">
              {clients.map((client) => (
                <li key={`${client.name}-loop`}>
                  <img src={client.logo} alt="" width={88} height={88} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="proof-grid">
          {proof.map((item) => (
            <article key={item.label}>
              <strong>{item.value}</strong>
              <h3>{item.label}</h3>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="services" id="services">
        <div className="services-intro">
          <h2>Services that I provide</h2>
        </div>
        {services.map((service) => (
          <article key={service.id} className={`service-panel tone-${service.tone}`}>
            <div className="service-copy">
              <p className="service-index">{service.index}</p>
              <h2>{service.name}</h2>
              <h3>{service.headline}</h3>
              <p>{service.summary}</p>
              <p className="looks-like">What this looks like</p>
              <ul>
                {service.looksLike.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to="/services" className="panel-link">
                See the offer
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="insights" id="insights">
        <div className="section-head">
          <p className="eyebrow">Insights and stories</p>
          <h2>Stories from the work.</h2>
        </div>
        <InsightCards items={insights} />
        <div className="insight-more">
          <Link to="/insights" className="text-link">
            All stories
          </Link>
        </div>
      </section>

      <section className="numbers" id="numbers">
        <div className="section-head">
          <p className="eyebrow">The numbers</p>
          <h2>See what changed for each business, before and after.</h2>
          <p className="draft-flag">Draft figures until the live ledger is connected</p>
        </div>
        <CustomerTabs selectedId={customer.id} onSelect={setCustomerId} />
        <ResultsNote text={customer.why} />
        <CustomerSummary customer={customer} />
      </section>

      <section className="method">
        <div className="method-copy">
          <p className="eyebrow">How I work</p>
          {principles.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={`principle-item ${index === principle ? 'is-active' : ''}`}
              onClick={() => {
                setPrinciple(index)
                const pin = methodPinRef.current
                if (!pin?.isActive) return
                const y =
                  pin.start +
                  ((index + 0.5) / principles.length) * (pin.end - pin.start)
                window.scrollTo({ top: y })
              }}
            >
              {item.name}
            </button>
          ))}
          <p className="principle-line">{principles[principle].line}</p>
        </div>
        <MethodField step={Math.min(principle, 3)} />
      </section>

      <section className="close">
        <div className="close-tiles" aria-hidden="true">
          <span>Queries</span>
          <span>Intent</span>
          <span>Pages</span>
          <span>Enquiries</span>
        </div>
        <h2>Have a commercial query sitting close to a sale?</h2>
        <Link to="/contact" className="close-cta">
          WhatsApp me
        </Link>
      </section>

      <footer className="site-footer">
        <p>{site.fullName}</p>
        <p>{site.role} · {site.location}</p>
        <p>Demand Board is an original interface. It is not a Google product screen.</p>
      </footer>
    </div>
  )
}
