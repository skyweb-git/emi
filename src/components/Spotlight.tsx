import { useEffect, useState } from 'react'
import { slides } from '../data.ts'

export function Spotlight() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, 18000)

    return () => window.clearInterval(id)
  }, [index])

  const show = (next: number) => {
    const count = slides.length
    setIndex((next + count) % count)
  }

  return (
    <section className="spotlight" aria-roledescription="carousel" aria-label="Store highlights">
      <div className="spotlight-copy">
        <div className="spotlight-copy-stack">
          {slides.map((item, itemIndex) => (
            <div
              key={item.title}
              className={itemIndex === index ? 'spotlight-slide is-active' : 'spotlight-slide'}
              aria-hidden={itemIndex !== index}
            >
              <h2>{item.title}</h2>
              <p className="spotlight-text">{item.text}</p>
              {item.credit ? <p className="spotlight-credit">{item.credit}</p> : null}
            </div>
          ))}
        </div>
        <div className="spotlight-controls">
          <button type="button" onClick={() => show(index - 1)} aria-label="Previous image">
            Prev
          </button>
          <span>
            {index + 1} / {slides.length}
          </span>
          <button type="button" onClick={() => show(index + 1)} aria-label="Next image">
            Next
          </button>
        </div>
      </div>
      <div className="spotlight-stage">
        {slides.map((item, itemIndex) => (
          <img
            key={item.title}
            src={item.image}
            alt={itemIndex === index ? item.alt : ''}
            className={itemIndex === index ? 'is-active' : ''}
            aria-hidden={itemIndex !== index}
          />
        ))}
      </div>
    </section>
  )
}
