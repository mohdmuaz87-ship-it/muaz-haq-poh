import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Stage = {
  impressions: string
  clicks: string
  ctr: string
  position: string
  impressionPeak: number
  clickPeak: number
}

const stages: Stage[] = [
  {
    impressions: '2.3K',
    clicks: '10',
    ctr: '0.4%',
    position: '44',
    impressionPeak: 110,
    clickPeak: 4,
  },
  {
    impressions: '5.7K',
    clicks: '50',
    ctr: '0.9%',
    position: '28',
    impressionPeak: 260,
    clickPeak: 8,
  },
  {
    impressions: '13.3K',
    clicks: '142',
    ctr: '1.1%',
    position: '14',
    impressionPeak: 620,
    clickPeak: 14,
  },
]

const dayLabels = ['1', '5', '9', '13', '17', '21', '25', '28']

function dailySeries(peak: number, days = 28) {
  return Array.from({ length: days }, (_, index) => {
    const day = index + 1
    const climb = 0.42 + (day / days) * 0.58
    const wave = 0.82 + Math.sin(day * 0.7) * 0.12 + Math.cos(day * 0.33) * 0.06
    return Math.max(0.4, Number((peak * climb * wave).toFixed(1)))
  })
}

function pathFrom(values: number[], width: number, height: number) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width
      const y = height - ((value - min) / Math.max(max - min, 1)) * (height - 16) - 8
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

function stageFromScrolls(scrolls: number) {
  if (scrolls >= 4) return 2
  if (scrolls >= 2) return 1
  return 0
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function DemandBoard() {
  const rootRef = useRef<HTMLElement>(null)
  const [stageIndex, setStageIndex] = useState(0)
  const [shownIndex, setShownIndex] = useState(0)
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null)
  const shownRef = useRef(0)
  const leavingRef = useRef<number | null>(null)
  const pendingRef = useRef<number | null>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const stage = stages[stageIndex]
  const shown = stages[shownIndex]
  const leaving = leavingIndex === null ? null : stages[leavingIndex]
  const impressions = useMemo(() => dailySeries(stage.impressionPeak), [stage.impressionPeak])
  const clicks = useMemo(() => dailySeries(stage.clickPeak), [stage.clickPeak])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) return
      gsap.from('.board-metric', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const hero = rootRef.current?.closest('.hero')
    if (!hero) return

    const maxScrolls = 6
    let scrolls = 0
    let settledY = window.scrollY
    let snapping = false
    let wheelGesture = false
    let quietTimer = 0
    let wheelTimer = 0
    let touchStartY = 0

    const stepSize = () => Math.max(1, Math.round((window.innerHeight * 3) / maxScrolls))
    const yFor = (count: number) => count * stepSize()
    const pinEnd = () => yFor(maxScrolls)

    const applyStage = () => {
      setStageIndex(stageFromScrolls(scrolls))
    }

    const snapToStage = () => {
      snapping = true
      const y = yFor(scrolls)
      window.scrollTo(0, y)
      settledY = y
      applyStage()
      window.requestAnimationFrame(() => {
        snapping = false
      })
    }

    const commitScroll = (direction: number) => {
      if (direction > 0) scrolls = Math.min(maxScrolls, scrolls + 1)
      if (direction < 0) scrolls = Math.max(0, scrolls - 1)
      snapToStage()
    }

    const sequenceActive = () => window.scrollY <= pinEnd() + 8

    const releaseWheelGesture = () => {
      wheelGesture = false
    }

    const onWheel = (event: WheelEvent) => {
      if (!sequenceActive()) return
      if (scrolls >= maxScrolls && event.deltaY > 0 && window.scrollY >= pinEnd() - 2) return
      if (event.deltaY === 0) return
      event.preventDefault()
      if (!wheelGesture) {
        wheelGesture = true
        commitScroll(event.deltaY > 0 ? 1 : -1)
      }
      window.clearTimeout(wheelTimer)
      wheelTimer = window.setTimeout(releaseWheelGesture, 180)
    }

    const onScroll = () => {
      if (snapping || wheelGesture) return
      window.clearTimeout(quietTimer)
      quietTimer = window.setTimeout(() => {
        if (snapping || wheelGesture) return
        const y = window.scrollY
        if (y > pinEnd() + 8) {
          settledY = y
          return
        }
        const delta = y - settledY
        if (Math.abs(delta) < 24) {
          settledY = y
          return
        }
        commitScroll(delta > 0 ? 1 : -1)
      }, 140)
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const down = event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' '
      const up = event.key === 'ArrowUp' || event.key === 'PageUp'
      if (!down && !up) return
      if (!sequenceActive()) return
      if (scrolls >= maxScrolls && down && window.scrollY >= pinEnd() - 2) return
      const target = event.target
      if (target instanceof HTMLElement && target.closest('input, textarea, select, button, a')) return
      event.preventDefault()
      commitScroll(down ? 1 : -1)
    }

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0
    }

    const onTouchMove = (event: TouchEvent) => {
      if (!sequenceActive()) return
      if (scrolls >= maxScrolls && window.scrollY >= pinEnd() - 2) return
      event.preventDefault()
    }

    const onTouchEnd = (event: TouchEvent) => {
      if (!sequenceActive()) return
      const endY = event.changedTouches[0]?.clientY ?? touchStartY
      const delta = touchStartY - endY
      if (Math.abs(delta) < 36) return
      if (scrolls >= maxScrolls && delta > 0 && window.scrollY >= pinEnd() - 2) return
      commitScroll(delta > 0 ? 1 : -1)
    }

    const onResize = () => {
      snapToStage()
      ScrollTrigger.refresh()
    }

    const trigger = ScrollTrigger.create({
      trigger: hero,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * 3)}`,
      pin: true,
      anticipatePin: 1,
    })

    applyStage()
    snapToStage()
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd)
    window.addEventListener('resize', onResize)

    return () => {
      window.clearTimeout(quietTimer)
      window.clearTimeout(wheelTimer)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
      window.removeEventListener('resize', onResize)
      trigger.kill()
    }
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (prefersReducedMotion()) return
    gsap.fromTo(
      root.querySelectorAll('.board-line'),
      { opacity: 0.2 },
      { opacity: 1, duration: 0.5, ease: 'power2.out' },
    )
  }, [stageIndex])

  useEffect(() => {
    const finishImmediate = (next: number) => {
      timelineRef.current?.kill()
      timelineRef.current = null
      shownRef.current = next
      leavingRef.current = null
      pendingRef.current = null
      setShownIndex(next)
      setLeavingIndex(null)
    }

    if (stageIndex === shownRef.current && leavingRef.current === null) return

    if (prefersReducedMotion()) {
      finishImmediate(stageIndex)
      return
    }

    if (leavingRef.current !== null) {
      pendingRef.current = stageIndex
      return
    }

    leavingRef.current = shownRef.current
    pendingRef.current = null
    setLeavingIndex(shownRef.current)
    setShownIndex(stageIndex)
  }, [stageIndex])

  useLayoutEffect(() => {
    if (leavingIndex === null) return
    const root = rootRef.current
    if (!root) return

    const outs = root.querySelectorAll<HTMLElement>('.metric-figure.is-out')
    const ins = root.querySelectorAll<HTMLElement>('.metric-figure.is-in')
    const metrics = root.querySelectorAll<HTMLElement>('.board-metric')

    timelineRef.current?.kill()
    gsap.set(outs, {
      scale: 1,
      opacity: 1,
      y: 0,
      transformOrigin: '50% 70%',
    })
    gsap.set(ins, {
      scale: 0.42,
      opacity: 0,
      y: 8,
      transformOrigin: '50% 70%',
    })

    const timeline = gsap.timeline({
      defaults: { overwrite: 'auto' },
      onComplete: () => {
        const next = pendingRef.current
        shownRef.current = shownIndex
        leavingRef.current = null
        pendingRef.current = null
        timelineRef.current = null
        gsap.set(ins, { clearProps: 'transform,opacity' })
        setLeavingIndex(null)
        if (next !== null && next !== shownIndex) {
          leavingRef.current = shownIndex
          setLeavingIndex(shownIndex)
          setShownIndex(next)
        }
      },
    })

    timeline
      .to(metrics, { duration: 0.01 })
      .to(outs, {
        scale: 0.46,
        opacity: 0,
        y: 6,
        duration: 0.42,
        ease: 'power2.in',
      })
      .fromTo(
        ins,
        { scale: 0.42, opacity: 0, y: 8 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
        },
        '-=0.04',
      )
      .to(metrics, { duration: 0.12 })

    timelineRef.current = timeline
    return () => {
      timeline.kill()
    }
  }, [leavingIndex, shownIndex])

  const metrics = [
    { label: 'Impressions', value: shown.impressions, from: leaving?.impressions, tone: 'copper' },
    { label: 'Total clicks', value: shown.clicks, from: leaving?.clicks, tone: 'moss' },
    { label: 'Click rate', value: shown.ctr, from: leaving?.ctr, tone: 'paper' },
    { label: 'Average position', value: shown.position, from: leaving?.position, tone: 'ink' },
  ]

  const shifting = leavingIndex !== null

  return (
    <article
      ref={rootRef}
      className={`demand-board${shifting ? ' is-shifting' : ''}`}
      aria-label="Demand Board sample view"
      data-stage={shownIndex}
      data-scrolls-needed="2-4-6"
    >
      <header className="board-head">
        <div>
          <p className="eyebrow">Demand Board</p>
          <h2>Search demand, last 28 days</h2>
        </div>
        <p className="draft-flag">Sample view · draft figures</p>
      </header>
      <div className="board-filters">
        <span>Window: 28 days</span>
        <span>Intent: commercial</span>
        <span>Surface: organic search</span>
      </div>
      <div className="board-metrics">
        {metrics.map((metric) => (
          <div key={metric.label} className={`board-metric tone-${metric.tone}`}>
            <span>{metric.label}</span>
            <div className="metric-slot">
              {metric.from ? (
                <strong className="metric-figure is-out" aria-hidden="true">
                  {metric.from}
                </strong>
              ) : null}
              <strong className="metric-figure is-in">{metric.value}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className="board-chart">
        <div className="chart-legend">
          <span>Impressions</span>
          <span>Total clicks</span>
        </div>
        <svg viewBox="0 0 640 220" role="img" aria-label="Daily impressions and clicks over 28 days">
          {[0, 1, 2, 3].map((line) => (
            <line
              key={line}
              className="chart-grid"
              x1="0"
              x2="640"
              y1={20 + line * 50}
              y2={20 + line * 50}
            />
          ))}
          <path className="board-line queries" d={pathFrom(impressions, 640, 220)} />
          <path className="board-line visits" d={pathFrom(clicks, 640, 220)} />
        </svg>
        <div className="chart-axis">
          {dayLabels.map((label) => (
            <span key={label}>Day {label}</span>
          ))}
        </div>
      </div>
      <p className="board-note">
        Daily demand across 28 days. Scroll to watch impressions, clicks, and average position move.
      </p>
    </article>
  )
}
