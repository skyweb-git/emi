import { brandLogos, formatBrands, platedLogos } from '../data.ts'

export function BrandCollage() {
  return (
    <section className="panel brands" aria-labelledby="brands-title">
      <h2 id="brands-title" className="panel-title">
        Our Brands
      </h2>
      <div className="brand-grid">
        {formatBrands.map((brand) => {
          const logo = brandLogos[brand.name]
          return (
            <article className="brand-card" key={brand.name}>
              {logo ? (
                <img
                  className={
                    platedLogos.has(brand.name)
                      ? 'brand-card-logo brand-card-logo--plate'
                      : 'brand-card-logo'
                  }
                  src={logo}
                  alt=""
                />
              ) : (
                <p className="brand-mark">{brand.mark}</p>
              )}
              <h3>{brand.name}</h3>
              <p>{brand.line}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
