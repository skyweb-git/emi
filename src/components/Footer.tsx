import { emiLogo, footer } from '../data.ts'

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="foot-grid">
        <div className="foot-brand">
          <img src={emiLogo} alt="EMI Electronics Mart India Limited" />
        </div>
        <div>
          <h2>{footer.corporate.title}</h2>
          {footer.corporate.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div>
          <h2>{footer.registered.title}</h2>
          {footer.registered.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p className="foot-meta">CIN: {footer.cin}</p>
        </div>
        <div>
          <h2>Contact</h2>
          <p>
            Ph.:{' '}
            <a href={`tel:+914023230244`}>{footer.phone}</a>
          </p>
          <p>
            Email:{' '}
            <a href={`mailto:${footer.email}`}>{footer.email}</a>
          </p>
          <p>
            Customer Care:{' '}
            <a href={`mailto:${footer.customerCare}`}>{footer.customerCare}</a>
          </p>
        </div>
      </div>
      <p className="foot-copy">{footer.copyright}</p>
    </footer>
  )
}
