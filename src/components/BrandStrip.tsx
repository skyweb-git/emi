import { brandLogos, emiLogo, lightLogos, stripBrands } from '../data.ts'

export function BrandStrip() {
  return (
    <ul className="brand-strip">
      <li className="brand-cell brand-cell--logo brand-cell--light">
        <h1 className="brand-mark">
          <img className="brand-logo brand-logo--emi" src={emiLogo} alt="EMI Electronics Mart India Limited" />
        </h1>
      </li>
      {stripBrands.map((brand) => {
        const logo = brandLogos[brand.name]
        const light = lightLogos.has(brand.name)
        return (
          <li
            className={
              logo
                ? `brand-cell brand-cell--logo${light ? ' brand-cell--light' : ''}`
                : 'brand-cell'
            }
            key={brand.name}
          >
            {logo ? (
              <img className="brand-logo" src={logo} alt={brand.name} />
            ) : (
              <span>
                {brand.lines.map((line) => (
                  <span className="brand-line" key={line}>
                    {line}
                  </span>
                ))}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
