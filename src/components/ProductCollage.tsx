import type { ProductGlyph } from '../data.ts'
import { products } from '../data.ts'

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function Glyph({ name }: { name: ProductGlyph }) {
  return (
    <svg className="glyph" viewBox="0 0 48 48" aria-hidden="true">
      {name === 'tv' && (
        <>
          <rect x="6" y="10" width="36" height="22" rx="1.5" {...stroke} />
          <path d="M18 38h12M24 32v6" {...stroke} />
          <path d="M12 21h10" stroke="var(--gold)" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {name === 'fridge' && (
        <>
          <rect x="14" y="6" width="20" height="36" rx="1.5" {...stroke} />
          <path d="M14 20h20" {...stroke} />
          <path d="M30 12v4M30 26v6" stroke="var(--gold)" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {name === 'ac' && (
        <>
          <rect x="6" y="10" width="36" height="14" rx="1.5" {...stroke} />
          <path d="M16 32c2 3 4 3 6 0s4-3 6 0" stroke="var(--gold)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M14 24v3M24 24v3M34 24v3" {...stroke} />
        </>
      )}
      {name === 'washer' && (
        <>
          <rect x="9" y="6" width="30" height="36" rx="2" {...stroke} />
          <circle cx="24" cy="27" r="8" {...stroke} />
          <circle cx="24" cy="27" r="3" stroke="var(--gold)" strokeWidth="1.4" fill="none" />
          <path d="M16 12h6" stroke="var(--gold)" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {name === 'kitchen' && (
        <>
          <rect x="8" y="16" width="32" height="18" rx="1.5" {...stroke} />
          <path d="M16 16v-5M24 16v-5M32 16v-5" {...stroke} />
          <path d="M14 34v4M34 34v4" {...stroke} />
          <path d="M16 25h16" stroke="var(--gold)" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {name === 'audio' && (
        <>
          <rect x="8" y="12" width="14" height="24" rx="2" {...stroke} />
          <rect x="26" y="12" width="14" height="24" rx="2" {...stroke} />
          <circle cx="15" cy="24" r="3" stroke="var(--gold)" strokeWidth="1.4" fill="none" />
          <circle cx="33" cy="24" r="3" {...stroke} />
        </>
      )}
      {name === 'mobile' && (
        <>
          <rect x="16" y="6" width="16" height="36" rx="2" {...stroke} />
          <path d="M21 10h6" stroke="var(--gold)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="24" cy="36" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  )
}

export function ProductCollage() {
  return (
    <section className="panel products" aria-labelledby="products-title">
      <h2 id="products-title" className="panel-title">
        Our Products
      </h2>
      <div className="product-grid">
        {products.map((product) => (
          <article className={`tile tile--${product.span}`} key={product.name}>
            <Glyph name={product.glyph} />
            <div>
              <h3>{product.name}</h3>
              <p>{product.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
