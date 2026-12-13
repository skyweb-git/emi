import { useEffect, useRef } from 'react'
import { journey } from '../data.ts'

type Point = { x: number; y: number }

function routePath(pins: Point[]) {
  if (pins.length === 0) return ''

  const first = pins[0]
  const last = pins[pins.length - 1]
  const points = [{ x: first.x, y: Math.max(10, first.y - 28) }, ...pins, { x: last.x, y: last.y + 48 }]

  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1]
    const b = points[i]
    const rise = (b.y - a.y) * 0.52
    d += ` C ${a.x} ${a.y + rise}, ${b.x} ${b.y - rise}, ${b.x} ${b.y}`
  }
  return d
}

export function Journey() {
  const mapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const bedRef = useRef<SVGPathElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const fillRef = useRef<SVGPathElement>(null)
  const travelerRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const map = mapRef.current
    const svg = svgRef.current
    const bed = bedRef.current
    const path = pathRef.current
    const fill = fillRef.current
    const traveler = travelerRef.current
    if (!map || !svg || !bed || !path || !fill || !traveler) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let length = 0

    const layout = () => {
      const mapRect = map.getBoundingClientRect()
      const pins = [...map.querySelectorAll<HTMLElement>('.journey-pin')]
      const points = pins.map((pin) => {
        const box = pin.getBoundingClientRect()
        return {
          x: box.left + box.width / 2 - mapRect.left,
          y: box.top + box.height / 2 - mapRect.top,
        }
      })

      svg.setAttribute('viewBox', `0 0 ${mapRect.width} ${mapRect.height}`)
      svg.setAttribute('width', String(mapRect.width))
      svg.setAttribute('height', String(mapRect.height))

      const d = routePath(points)
      bed.setAttribute('d', d)
      path.setAttribute('d', d)
      fill.setAttribute('d', d)
      length = d ? path.getTotalLength() : 0
    }

    const progress = () => {
      if (!length) layout()
      const mapRect = map.getBoundingClientRect()
      const cue = window.innerHeight * 0.62
      const raw = (cue - mapRect.top) / mapRect.height
      const amount = reduce ? 1 : Math.min(1, Math.max(0, raw))
      const along = length * amount

      fill.style.strokeDasharray = `${length}`
      fill.style.strokeDashoffset = `${length - along}`

      if (length) {
        const here = path.getPointAtLength(along)
        const next = path.getPointAtLength(Math.min(length, along + 2))
        const angle = (Math.atan2(next.y - here.y, next.x - here.x) * 180) / Math.PI + 90
        traveler.setAttribute('transform', `translate(${here.x} ${here.y}) rotate(${angle})`)
      }

      map.querySelectorAll<HTMLElement>('.journey-stop').forEach((stop, index) => {
        const pin = stop.querySelector('.journey-pin')
        if (!pin) return
        const reached = reduce || pin.getBoundingClientRect().top <= cue
        stop.classList.toggle('is-on', reached)
        const next = map.querySelectorAll<HTMLElement>('.journey-stop')[index + 1]
        const nextPin = next?.querySelector('.journey-pin')
        const isNow = reached && (!nextPin || nextPin.getBoundingClientRect().top > cue)
        stop.classList.toggle('is-now', isNow)
      })
    }

    layout()
    progress()

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        progress()
      })
    }

    const observer = new ResizeObserver(() => {
      layout()
      progress()
    })
    observer.observe(map)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const total = String(journey.length).padStart(2, '0')

  return (
    <section className="journey" aria-label="Awards">
      <header className="journey-head">
        <h2>Awards</h2>
        <p>Follow the years. Each stop is a recognition from the public awards record.</p>
      </header>
      <div className="journey-map" ref={mapRef}>
        <svg className="journey-svg" ref={svgRef} aria-hidden="true">
          <path className="journey-road-bed" ref={bedRef} />
          <path className="journey-road" ref={pathRef} />
          <path className="journey-road-fill" ref={fillRef} />
          <g className="journey-traveler" ref={travelerRef}>
            <circle className="journey-halo" r="16" />
            <path d="M0 -11 C 4.6 -11 8 -6.8 8 -2.6 C 8 3.2 0 12 0 12 C 0 12 -8 3.2 -8 -2.6 C -8 -6.8 -4.6 -11 0 -11 Z" />
            <circle className="journey-traveler-core" r="2.4" cy="-3.2" />
          </g>
        </svg>
        <ol className="journey-route">
          {journey.map((stop, index) => (
            <li
              key={stop.year}
              className={index % 2 === 0 ? 'journey-stop journey-stop--east' : 'journey-stop journey-stop--west'}
            >
              <div className="journey-cluster">
                <div className="journey-stop-head">
                  <span className="journey-pin" aria-hidden="true" />
                  <div className="journey-stop-label">
                    <p className="journey-index">
                      Stop {String(index + 1).padStart(2, '0')} / {total}
                    </p>
                    <h3 className="journey-year">{stop.year}</h3>
                  </div>
                </div>
                <div className="journey-card">
                  {stop.awards.map((award) => (
                    <article key={`${stop.year}-${award.title}`}>
                      <h4>{award.title}</h4>
                      <p>{award.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
