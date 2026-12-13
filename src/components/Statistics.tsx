import { statistics } from '../data.ts'

export function Statistics() {
  return (
    <section className="stats" aria-label="Statistics">
      <ul className="stat-row">
        {statistics.map((item) => (
          <li key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
