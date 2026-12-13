import slideRetail from './assets/slides/slide-retail.jpg'
import slideLegacy from './assets/slides/slide-legacy.jpg'
import slideService from './assets/slides/slide-service.jpg'
import audioBeyondLogo from './assets/logos/audio-and-beyond.png'
import bajajLogo from './assets/logos/bajaj-electronics.png'
import easyKitchensLogo from './assets/logos/easy-kitchens.png'
import emiLogo from './assets/logos/emi.png'
import kitchenStoriesLogo from './assets/logos/kitchen-stories.png'

export type MenuItem = {
  label: string
  href?: string
  current?: boolean
  children?: string[]
}

export type StripBrand = {
  name: string
  lines: string[]
}

export type FormatBrand = {
  name: string
  line: string
  mark: string
  lead?: boolean
}

export const brandLogos: Record<string, string> = {
  'Audio & Beyond': audioBeyondLogo,
  'Bajaj Electronics': bajajLogo,
  'Easy Kitchens': easyKitchensLogo,
  'Kitchen Stories': kitchenStoriesLogo,
}

export { emiLogo }

export const lightLogos = new Set(['Bajaj Electronics'])

export const platedLogos = new Set(['Easy Kitchens'])

export type ProductSpan = 'feature' | 'stack' | 'third' | 'half'

export type ProductGlyph =
  | 'tv'
  | 'fridge'
  | 'ac'
  | 'washer'
  | 'kitchen'
  | 'audio'
  | 'mobile'

export type Product = {
  name: string
  note: string
  span: ProductSpan
  glyph: ProductGlyph
}

export type Statistic = {
  value: string
  label: string
}

export const menu: MenuItem[] = [
  { label: 'Home', href: '#top', current: true },
  {
    label: 'About Us',
    children: [
      'About Us',
      'Our Business',
      'Bajaj Electronics',
      'Kitchen Stories',
      'Audio and Beyond',
      'Easy Kitchens',
    ],
  },
  { label: 'Presence' },
  {
    label: 'News',
    children: ['Press Release', 'Media', 'Awards'],
  },
  {
    label: 'Investors',
    children: [
      'Disclosures Under Regulation 46',
      'Corporate Governance',
      'Shareholding Pattern',
      'Circular',
      'Board of Directors',
      "Board's Committees",
      'Annual Report',
      'Events and Announcements',
      'Financials',
      'Policies and Code of Conduct',
      'SAST Regulations',
      'Insider Trading',
    ],
  },
  {
    label: 'Distribution',
    children: ['Gallo Acoustics', 'Alta Labs', 'VSSL', 'Lithe Audio', 'Support'],
  },
  { label: 'Careers' },
  { label: 'Contact Us' },
]

export const stripBrands: StripBrand[] = [
  { name: 'Kitchen Stories', lines: ['Kitchen', 'Stories'] },
  { name: 'The Charcoal Project', lines: ['The Charcoal', 'Project'] },
  { name: 'Audio & Beyond', lines: ['Audio', '& Beyond'] },
  { name: 'Bajaj Electronics', lines: ['Bajaj', 'Electronics'] },
  { name: 'Electronics Mart', lines: ['Electronics', 'Mart'] },
  { name: 'Easy Kitchens', lines: ['Easy', 'Kitchens'] },
]

export const formatBrands: FormatBrand[] = [
  {
    name: 'Bajaj Electronics',
    line: "South India's most trusted multi-brand electronics retailer.",
    mark: 'BE',
    lead: true,
  },
  {
    name: 'Electronics Mart',
    line: 'Delhi-NCR’s leading multi-brand electronics retail chain.',
    mark: 'EM',
    lead: true,
  },
  {
    name: 'Kitchen Stories',
    line: 'Luxury built-in kitchen appliances & modular kitchen experiential showroom.',
    mark: 'KS',
  },
  {
    name: 'Audio & Beyond',
    line: 'The best of home automation, entertainment & security, under one roof!',
    mark: 'A&B',
  },
  {
    name: 'Easy Kitchens',
    line: 'Affordable modular kitchens & built-in kitchen appliances.',
    mark: 'EK',
  },
  {
    name: 'The Charcoal Project',
    line: 'Luxury furniture, décor and bespoke interiors.',
    mark: 'TCP',
  },
]

export const products: Product[] = [
  { name: 'Televisions', note: 'Viewing', span: 'feature', glyph: 'tv' },
  { name: 'Refrigerators', note: 'Cooling', span: 'stack', glyph: 'fridge' },
  { name: 'Air Conditioners', note: 'Climate', span: 'third', glyph: 'ac' },
  { name: 'Washing Machines', note: 'Laundry', span: 'third', glyph: 'washer' },
  { name: 'Kitchen Appliances', note: 'Cooking', span: 'third', glyph: 'kitchen' },
  { name: 'Audio', note: 'Sound', span: 'half', glyph: 'audio' },
  { name: 'Mobiles', note: 'Personal tech', span: 'half', glyph: 'mobile' },
]

export type Slide = {
  image: string
  alt: string
  title: string
  text: string
  credit?: string
}

export const slides: Slide[] = [
  {
    image: slideRetail,
    alt: 'A wall of flat-screen televisions in an electronics department, including Samsung, Sharp, and Sony sets.',
    title: 'Largest electronics retailer in South India',
    text: 'Electronics Mart India sells consumer electronics and home appliances through multi-brand stores: Bajaj Electronics across the south, and Electronics Mart in Delhi-NCR. The network runs to 227 stores and more than 18.5 lakh square feet, with 100-plus brands on the floor. Televisions from Samsung, LG and other makers are shown side by side, so a customer can compare screen size, picture and price in one visit.',
    credit: 'Photo: Michael Steeber, CC BY-SA 2.0',
  },
  {
    image: slideLegacy,
    alt: 'A washing-machine aisle in an electronics store, with a shopper looking at the machines.',
    title: 'A legacy that’s iconic',
    text: 'Bajaj Electronics is the flagship, and the name most households in the south already know. Over four decades it became a trusted stop for home appliances as well as electronics, with more than 100 brands under one roof. The range runs from everyday kitchen appliances to larger durables, backed by competitive pricing and protection plans regular customers return for.',
  },
  {
    image: slideService,
    alt: 'Electronics store staff in blue shirts on the sales floor while customers browse.',
    title: 'A customer-centric approach',
    text: 'The stores are organised around the person in the aisle, not a catalogue on the wall. Advisors stay with shoppers while they choose a television, a refrigerator or a washing machine, and explain finance options, extended protection and what happens after the bill. Digital follow-up and after-sales support sit in the same promise, so the help does not end at the checkout.',
  },
]

export const statistics: Statistic[] = [
  { value: '18.5 Lakhs+', label: 'Retail area (sft)' },
  { value: '3,341', label: 'Employees' },
  { value: '100+', label: 'Brands' },
  { value: '227', label: 'Stores' },
  { value: '4', label: 'Decades' },
]

export const footer = {
  corporate: {
    title: 'Corporate Office',
    lines: [
      'M. No. 6-3-666/A1 To 7',
      '3rd & 4th floor, Opp. NIMS Hospital',
      'Punjagutta Main Road, Hyderabad',
      'Telangana - 500082',
    ],
  },
  registered: {
    title: 'Registered Office',
    lines: [
      'D. No.: 6-1-91/10, Ground Floor',
      'Next to Telephone Bhavan',
      'Secretariat Road, Saifabad',
      'Hyderabad, Telangana - 500004',
    ],
  },
  cin: 'L52605TG2018PLC126593',
  phone: '040 - 23230244',
  email: 'communications@bajajelectronics.in',
  customerCare: 'customercare@bajajelectronics.in',
  copyright: '© 2026 Electronics Mart India Limited | All Rights Reserved',
}

export type JourneyAward = {
  title: string
  text: string
}

export type JourneyStop = {
  year: string
  awards: JourneyAward[]
}

export const journey: JourneyStop[] = [
  {
    year: '2017',
    awards: [
      {
        title: 'Outstanding Performer (Air Coolers)',
        text: 'Awarded by Voltas.',
      },
    ],
  },
  {
    year: '2018',
    awards: [
      {
        title: 'Highest RA Sales (Regional Retail) Award',
        text: 'Hyderabad branch, awarded by Daikin at the Dealer Awards 2018.',
      },
    ],
  },
  {
    year: '2019',
    awards: [
      {
        title: 'Best Business Partner Excellence Award-2019',
        text: 'Awarded with Best Contribution-2019 by VIVO.',
      },
      {
        title: 'Highest Sales – Retail Chain',
        text: 'Hyderabad branch, awarded by Voltas at the Channel Partner’s Meet 2019.',
      },
      {
        title: 'Remarkable Contribution Award',
        text: 'Awarded by Oppo at the O-Partner’s Gratitude Meet 2019.',
      },
    ],
  },
  {
    year: '2020',
    awards: [
      {
        title: 'Most promising channel partner – Dispensers',
        text: 'Awarded by Voltas at the Channel Partner Meet 2020.',
      },
      {
        title: 'Highest Sales – Retail Chain',
        text: 'Hyderabad branch, awarded by Voltas at the Channel Partner Meet 2020.',
      },
      {
        title: 'Certificate of Appreciation',
        text: 'Awarded by Pine Labs.',
      },
      {
        title: 'Best Sales Performance across categories -2020',
        text: 'Awarded by Samsung.',
      },
    ],
  },
]
