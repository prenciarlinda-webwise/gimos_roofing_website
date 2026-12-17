import { ReactNode } from 'react'

// Answer-first copy and prices for the 12 service-area pages. The replacement ranges
// match the cost FAQ on each page, so change both together.

export interface City {
  /** Name used in sentences */
  name: string
  type: 'City' | 'Place'
  county: string
  h1: string
  title: string
  meta: string
  /** 45 to 55 words, shown right under the H1 */
  lead: string
  /** Replacement rows: [roof, price, what it covers]. Repair, tarping, and inspection rows are added for you. */
  replacement?: [string, string, string][]
  /** Full table, used instead of `replacement` when a city has its own pricing */
  table?: { columns: string[]; rows: [string, string, string, string][] }
  /** City questions shown first on the page and in its FAQPage schema */
  faqs?: { question: string; answer: string }[]
  permitHeading: string
  permits: ReactNode
}

export const cities: Record<string, City> = {
  'orange-park': {
    name: 'Orange Park', type: 'City', county: 'Clay',
    h1: 'Roofing Contractor in Orange Park FL',
    title: "Roofing Contractor Orange Park FL - Gimo's Roofing",
    meta: "5-star roofing contractor in Orange Park FL for roof replacement, storm leak repair, and free inspections. Licensed FL CCC1332453. Call (904) 606-5313.",
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Orange Park, Oakleaf Plantation, Lakeside, and Clay County since 2001. Our in-house crew delivers residential roof replacement from $7,900, targeted leak repair from $500, and fast storm tarping, backed by a 5.0-star rating across 121 Google reviews and 500+ completed roofs.",
    table: {
      columns: ["Orange Park Roofing Service (Gimo's Roofing)", "Typical Local Price Range", "Average Turnaround", "Clay County and Local Fit (FL CCC1332453)"],
      rows: [
        ["Architectural Shingle Replacement", "$8,500 to $19,500 (from $7,900)", "1 day (standard home)", "130+ mph wind-rated, Clay County permit included"],
        ["Standing Seam Metal Roofing", "$15,000 to $38,000", "2 to 3 days", "Ideal for heavy rain runoff and oak-canopy durability"],
        ["Targeted Roof Leak Repair", "$500 to $1,800", "1 to 2 business days", "Oak limb punctures, valley clogs, pipe boots, flashing"],
        ["Emergency Storm Tarping", "$350 to $900", "Same-day priority dispatch", "Active rain intrusion and adjuster photo documentation"],
      ],
    },
    faqs: [
      { question: "How much does a roof replacement cost in Orange Park FL?", answer: "Most single-family architectural shingle roof replacements in Orange Park cost $8,500 to $19,500 depending on roof square footage, pitch, and decking condition. Gimo's Roofing starts shingle installations at $7,900, standing seam metal at $15,000, and offers financing on approved credit." },
      { question: "Do I need a Clay County permit to replace my roof in Orange Park?", answer: "Yes. All full re-roofs in Orange Park and unincorporated Clay County require a building permit and dry-in inspection. Gimo's Roofing pulls every Clay County permit, coordinates inspections, and provides wind-mitigation photos for Florida insurance discounts." },
      { question: "Will you repair an oak limb leak in Orange Park without forcing a full replacement?", answer: "Yes. Mature oak canopies along Kingsley Ave and Doctors Lake often cause localized shingle tears, clogged valleys, or flashing leaks. If your roof still has useful lifespan, Gimo's Roofing performs permanent targeted repairs starting at $500." },
      { question: "How long does it take to install a new roof in Orange Park FL?", answer: "Most standard shingle roof replacements in Orange Park under 2,000 square feet finish in one day, including full tear-off, rotted plywood replacement, and magnetic nail cleanup. Larger two-story homes and metal installations typically take two to three days." },
    ],
    permitHeading: 'Orange Park Roof Permits',
    permits: <>Your address decides who issues the permit. Homes inside the Town of Orange Park go through the town, while homes in Lakeside, Fleming Island, and the rest of unincorporated Clay County go through the county building department. We check the address, pull the permit, and meet the dry-in inspector. Along Kingsley Avenue, Doctors Lake, and in Bellair-Meadowbrook, we also clear valleys and check for limb damage under the oak canopy. We cover ZIP codes 32073, 32065, and 32003.</>,
  },
  'jacksonville-beach': {
    name: 'Jacksonville Beach', type: 'City', county: 'Duval',
    h1: 'Roofing Contractor in Jacksonville Beach FL',
    title: "Roofing Contractor Jacksonville Beach FL - Gimo's Roofing",
    meta: "Coastal roofing contractor in Jacksonville Beach FL for salt-air resistant shingle, metal, and tile roofs. Licensed FL CCC1332453. Call (904) 606-5313.",
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Jacksonville Beach, South Jax Beach, and 32250 with wind-rated coastal roofing systems. Our in-house crew installs hurricane-grade architectural shingles from $7,900, standing seam metal from $15,000, and fast leak repairs from $500, backed by 121 five-star Google reviews.",
    table: {
      columns: ["Jacksonville Beach Roofing Service (Gimo's Roofing)", "Typical 32250 Price Range", "Average Turnaround", "Coastal Protection Spec (FL CCC1332453)"],
      rows: [
        ["Hurricane-Rated Shingle Replacement", "$9,000 to $21,500", "1 to 2 days", "6-nail high-wind pattern, peel-and-stick underlayment"],
        ["Coastal Standing Seam Metal", "$16,500 to $42,000", "2 to 4 days", "Salt-spray resistant aluminum or Kynar panels, 40+ yr life"],
        ["Townhome and Low-Slope Flat Roofs", "$7 to $13 per sq ft", "1 to 3 days", "Heat-welded TPO, EPDM, and waterproof deck coatings"],
        ["Wind and Salt-Air Leak Repair", "$500 to $1,900", "1 to 2 business days", "Blown-off tabs, rusted gooseneck vents, flashing seals"],
      ],
    },
    faqs: [
      { question: "How much does a coastal roof replacement cost in Jacksonville Beach FL?", answer: "Single-family shingle roof replacements in Jacksonville Beach typically cost $9,000 to $21,500, while standing seam metal roofs engineered for coastal wind and salt spray range from $16,500 to $42,000. Gimo's Roofing provides free written quotes and financing on approved credit." },
      { question: "Why do roofs wear out faster near the ocean in Jacksonville Beach?", answer: "Salt spray accelerates fastener and flashing rust, while intense UV exposure and coastal wind gusts lift unsealed shingle tabs faster than inland Jacksonville homes. Using stainless fasteners, peel-and-stick secondary water barriers, and high-wind 6-nail patterns extends roof life." },
      { question: "Can you repair wind-lifted shingles or flat deck leaks in 32250?", answer: "Yes. Gimo's Roofing fixes blown-off shingles, corroded roof vents, chimney flashing, and coastal low-slope TPO or modified bitumen leaks starting at $500. For active storm leaks, our emergency crew provides priority tarping and leak containment." },
      { question: "Do you handle City of Jacksonville Beach roofing permits and inspections?", answer: "Yes. Gimo's Roofing pulls all required City of Jacksonville Beach re-roof permits, schedules mandatory municipal inspections, and delivers complete photo documentation so homeowners can claim Florida wind-mitigation insurance credits." },
    ],
    permitHeading: 'Jacksonville Beach Roof Permits',
    permits: <>Jacksonville Beach runs its own building department, so a permit here does not come from the City of Jacksonville. We file with the beach city, schedule the inspections, and use fasteners and underlayment suited to coastal wind and salt exposure. In ZIP code 32250, that covers oceanfront homes near 3rd Street (A1A), older houses around Penman Road and Beach Boulevard, and the flat roof decks on newer townhomes in South Jax Beach.</>,
  },
  'atlantic-beach': {
    name: 'Atlantic Beach', type: 'City', county: 'Duval',
    h1: 'Roofing Contractor in Atlantic Beach FL',
    title: "Roofing Contractor Atlantic Beach FL - Gimo's Roofing",
    meta: "Licensed roofer in Atlantic Beach FL specializing in coastal wind-rated roof replacement, repair, and commercial roofs. FL CCC1332453. (904) 606-5313.",
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) delivering coastal-grade residential and commercial roofing across Atlantic Beach, Selva Marina, and 32233. Proven locally on the Hotel Palms roof replacement on Sherry Drive, our in-house crew installs salt-air resistant shingles, standing seam metal, and flat TPO roofs backed by 121 five-star reviews.",
    table: {
      columns: ["Atlantic Beach Roofing Service (Gimo's Roofing)", "Typical Coastal Price Range", "Average Turnaround", "Salt-Air and Wind Spec (FL CCC1332453)"],
      rows: [
        ["Coastal Architectural Shingles", "$9,000 to $21,000", "1 to 2 days", "Stainless fasteners, peel-and-stick barrier, 130+ mph rating"],
        ["Standing Seam Aluminum or Kynar Metal", "$16,500 to $40,000", "2 to 4 days", "Concealed clips, salt-corrosion finish, 140 to 160+ mph wind"],
        ["Commercial Flat Roof TPO", "$7 to $13 per sq ft", "Phased around guests and tenants", "Heat-welded membrane for low-slope commercial roofs"],
        ["Coastal Flashing and Leak Repair", "$500 to $1,900", "1 to 2 business days", "Corroded pipe boots, chimney flashing, wind-lifted shingles"],
      ],
    },
    faqs: [
      { question: "What roofing materials hold up best against Atlantic Beach salt air?", answer: "Standing seam aluminum or marine-grade Kynar-coated metal roofs and algae-resistant architectural shingles installed with stainless steel or hot-dipped galvanized fasteners resist Atlantic Beach salt corrosion best. Gimo's Roofing upgrades underlayment and coastal flashing on every 32233 installation." },
      { question: "How much does a new roof cost in Atlantic Beach FL?", answer: "Architectural shingle roof replacements in Atlantic Beach typically run $9,000 to $21,000, while coastal standing seam metal roofs generally range from $16,500 to $40,000 depending on home size and corrosion upgrades. Free itemized written quotes are available from Gimo's Roofing." },
      { question: "Does Gimo's Roofing handle City of Atlantic Beach roofing permits?", answer: "Yes. The City of Atlantic Beach enforces strict coastal wind-uplift standards and municipal permitting separate from inland Duval County. Gimo's Roofing manages all permit filings, dry-in checks, and final wind-mitigation documentation for local homeowners and businesses." },
      { question: "Do you service commercial buildings and boutique hotels in Atlantic Beach?", answer: "Yes. Gimo's Roofing handles commercial roof replacements, TPO and EPDM flat roof waterproofing, and preventive leak maintenance in Atlantic Beach, including our completed commercial roof replacement at Hotel Palms." },
    ],
    permitHeading: 'Atlantic Beach Roof Permits',
    permits: <>The City of Atlantic Beach has its own building department and issues its own roofing permits, separate from Jacksonville. That applies to homes and businesses along Atlantic Boulevard and Mayport Road. Homes in Selva Marina and Atlantic Beach Country Club may also need HOA approval of the shingle and color. We handle the permit and give you the product details for the HOA.</>,
  },
  'neptune-beach': {
    name: 'Neptune Beach', type: 'City', county: 'Duval',
    h1: 'Roofing Contractor in Neptune Beach FL',
    title: "Roofing Contractor Neptune Beach FL - Gimo's Roofing",
    meta: 'Licensed roofing contractor in Neptune Beach FL. Roof replacement, repairs, and inspections for homes near the dunes. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Neptune Beach, FL. A shingle roof west of 3rd Street runs $12,500 to $18,000. Homes closer to the dunes run $15,000 to $23,000 with salt-grade hardware. Repairs start at $500, and 121 Google reviews rate us 5.0 stars.",
    replacement: [
      ['Shingle roof, 1,600 to 2,200 sq ft', '$12,500 to $18,000', 'Forest Avenue, Florida Boulevard, and Cherry Street'],
      ['Shingle roof with salt-grade hardware', '$15,000 to $23,000', 'Homes between 3rd Street and 1st Street'],
    ],
    permitHeading: 'Neptune Beach Roof Permits',
    permits: <>Neptune Beach reviews and issues its own building permits, so a Jacksonville permit does not cover a roof here. We file the application with the city, post the permit at your home, and schedule each required inspection.</>,
  },
  'ponte-vedra-beach': {
    name: 'Ponte Vedra Beach', type: 'City', county: 'St. Johns',
    h1: 'Roofing Contractor in Ponte Vedra Beach FL',
    title: "Roofing Contractor Ponte Vedra Beach FL - Gimo's Roofing",
    meta: "Tile, standing seam metal, and architectural shingle roofing in Ponte Vedra Beach FL built for coastal wind. Licensed FL CCC1332453. (904) 606-5313.",
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Ponte Vedra Beach, Sawgrass, Marsh Landing, and 32082. Our in-house crews specialize in clay and concrete barrel tile, coastal standing seam metal, and luxury architectural shingle replacements with full St. Johns County permitting and HOA architectural packet support.",
    table: {
      columns: ["Ponte Vedra Beach Roofing Service (Gimo's Roofing)", "Typical 32082 Price Range", "Average Turnaround", "Coastal and HOA Spec (FL CCC1332453)"],
      rows: [
        ["Clay or Concrete Barrel Tile Roof", "$22,000 to $65,000+", "4 to 7 days", "150+ mph wind rating, high-temp tile underlayment, ARB packets"],
        ["Standing Seam Coastal Metal", "$18,000 to $48,000", "3 to 5 days", "Marine-grade Kynar finish, concealed fasteners, salt-air rated"],
        ["Luxury Architectural Shingles", "$10,500 to $26,000", "1 to 2 days", "Impact and algae resistant, St. Johns County permit included"],
        ["Tile Lift-and-Relay and Leak Repair", "$600 to $2,500", "1 to 2 business days", "Cracked barrel tiles, valley flashing, underlayment patching"],
      ],
    },
    faqs: [
      { question: "How much does a tile or metal roof replacement cost in Ponte Vedra Beach FL?", answer: "Architectural shingle replacements in Ponte Vedra Beach typically range from $10,500 to $26,000, standing seam metal systems run $18,000 to $48,000, and clay or concrete barrel tile replacements generally range from $22,000 to $65,000+ depending on roof complexity and coastal upgrades." },
      { question: "Does Gimo's Roofing help with Ponte Vedra HOA architectural approvals?", answer: "Yes. Communities like Sawgrass, Marsh Landing, and The Plantation require exact shingle color samples, tile profiles, and license certificates before work begins. Gimo's Roofing supplies complete ARB and HOA submittal packets at no extra charge." },
      { question: "Can you repair cracked barrel tiles and underlayment leaks without a full tear-off?", answer: "Yes. If your concrete or clay tiles are intact but localized underlayment, valley flashing, or cracked tiles are leaking, Gimo's Roofing performs targeted lift-and-relay tile repairs starting at $600 to extend your existing roof lifespan." },
      { question: "Do you pull St. Johns County roofing permits and wind-mitigation documentation?", answer: "Yes. As a state-certified Florida roofing contractor (CCC1332453), Gimo's Roofing pulls all St. Johns County building permits, follows Florida Building Code coastal uplift specs, and provides photo verification for homeowner wind-mitigation credits." },
    ],
    permitHeading: 'Ponte Vedra Beach Permits and HOA Approval',
    permits: <>Ponte Vedra Beach is unincorporated, so roofing permits come from St. Johns County. Most gated communities also need architectural review before work starts, covering material, profile, and color. We submit the county permit and give your review board the product sheets and samples it asks for. Homes in Palm Valley and along Ponte Vedra Boulevard (A1A) need salt-rated flashing too.</>,
  },
  'fernandina-beach': {
    name: 'Fernandina Beach', type: 'City', county: 'Nassau',
    h1: 'Roofing Contractor in Fernandina Beach FL',
    title: "Roofing Contractor Fernandina Beach FL - Gimo's Roofing",
    meta: 'Licensed roofing contractor in Fernandina Beach FL and Amelia Island. Roof replacement, repairs, and historic homes. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Fernandina Beach, FL and Amelia Island. A standard shingle roof near Sadler Road runs $13,000 to $19,000, and repairs start at $500. We work on resort homes and historic downtown houses, with 5.0 stars across 121 Google reviews.",
    replacement: [
      ['Shingle roof, 1,800 to 2,400 sq ft', '$13,000 to $19,000', 'Subdivisions off Sadler Road and Bailey Road'],
      ['Premium shingle roof with salt-grade hardware', '$18,000 to $28,000', 'Amelia Island Plantation and Summer Beach'],
    ],
    permitHeading: 'Fernandina Beach Permits and Historic Review',
    permits: <>Homes inside Fernandina Beach are permitted by the city. Homes elsewhere on Amelia Island and the mainland go through Nassau County. In the downtown historic district, visible roof changes may also need approval from the Historic District Council, so we confirm that before ordering materials.</>,
  },
  'st-augustine': {
    name: 'St. Augustine', type: 'City', county: 'St. Johns',
    h1: 'Roofing Contractor in St. Augustine FL',
    title: "Roofing Contractor St. Augustine FL - Gimo's Roofing",
    meta: 'Licensed roofing contractor in St. Augustine FL for historic, island, and newer homes. Shingle, tile, and metal roofs. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving St. Augustine, FL. A standard shingle roof in Palencia or World Golf Village runs $11,000 to $19,000, and repairs start at $500. We work on historic, island, and newer homes, and hold 5.0 stars across 121 Google reviews.",
    replacement: [
      ['Shingle roof, 1,800 to 2,400 sq ft', '$11,000 to $19,000', 'Palencia, World Golf Village, and Crescent Beach'],
      ['Shingle roof with salt-grade hardware', '$15,000 to $26,000', 'Anastasia Island and St. Augustine Beach'],
      ['Concrete S-tile roof', '$32,000 to $58,000', 'Palencia and Davis Shores'],
    ],
    permitHeading: 'St. Augustine Permits and Historic Review',
    permits: <>The City of St. Augustine permits roofs inside city limits, and St. Johns County covers most homes outside them. Visible roof work in the historic districts can also need Historic Architectural Review Board (HARB) approval. We check which rules apply before we price your roof.</>,
  },
  'nocatee': {
    name: 'Nocatee', type: 'Place', county: 'St. Johns',
    h1: 'Roofing Contractors in Nocatee FL',
    title: "Roofing Contractors in Nocatee FL - Gimo's Roofing",
    meta: 'Licensed roofing contractors in Nocatee FL. HOA-ready roof replacement, repairs, and builder warranty inspections. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Nocatee, FL. Most shingle replacements in Twenty Mile, Liberty Cove, and Coastal Oaks run $15,000 to $19,000, and repairs start at $500. We prepare the HOA color and material paperwork, and 121 Google reviews rate us 5.0 stars.",
    replacement: [
      ['Shingle roof, 2,200 to 3,200 sq ft', '$15,000 to $19,000', 'Twenty Mile, Liberty Cove, and Coastal Oaks'],
      ['Upgraded HOA-approved shingles', 'Adds $1,500 to $2,500', 'CertainTeed Landmark Pro or GAF Timberline UHDZ'],
    ],
    permitHeading: 'Nocatee Permits and HOA Approval',
    permits: <>Most of Nocatee sits in St. Johns County, which issues the roofing permit, and a small part falls in Duval County. Nocatee communities also review roof color and material before work starts. We confirm the county for your address and prepare the HOA submission with you.</>,
  },
  'riverside': {
    name: 'Riverside', type: 'Place', county: 'Duval',
    h1: 'Roofing Contractor in Riverside Jacksonville',
    title: "Roofing Contractor Riverside Jacksonville - Gimo's Roofing",
    meta: 'Licensed roofing contractor in Riverside Jacksonville and Avondale. Roof replacement and repairs for historic bungalows. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Riverside and Avondale in Jacksonville, FL. Most craftsman bungalows here need $14,000 to $22,000 for an architectural shingle roof, and repairs start at $500. We know the historic district rules, and hold 5.0 stars across 121 Google reviews.",
    replacement: [
      ['Shingle roof, 1,600 to 2,400 sq ft', '$14,000 to $22,000', 'Bungalows on Post, Margaret, Oak, and Lomax Streets'],
      ['Shingle roof on larger historic homes', '$22,000 to $38,000', 'Steep Tudor and prairie-style roofs near Memorial Park'],
    ],
    permitHeading: 'Riverside and Avondale Historic Approval',
    permits: <>Riverside and Avondale form a local historic district. Along with the City of Jacksonville permit, exterior work can need a Certificate of Appropriateness, reviewed by city staff or the Jacksonville Historic Preservation Commission. Matching the existing material is usually the simplest path. We prepare the details before work starts.</>,
  },
  'san-marco': {
    name: 'San Marco', type: 'Place', county: 'Duval',
    h1: 'Roofing Contractor in San Marco Jacksonville',
    title: "Roofing Contractor San Marco Jacksonville - Gimo's Roofing",
    meta: 'Licensed roofing contractor in San Marco Jacksonville for barrel tile, shingle, and flat roof sections. Free estimates. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving San Marco in Jacksonville, FL. A barrel tile roof on a typical 1920s or 1930s home here runs $32,000 to $48,000, and repairs start at $500. We replace and repair tile, shingle, and flat roofs, with 5.0 stars on Google.",
    replacement: [
      ['Barrel tile roof, 2,200 to 3,400 sq ft', '$32,000 to $48,000', 'Homes near San Marco Square, Largo Park, and Hendricks Avenue'],
      ['Tile roof on a riverfront estate', '$55,000 to $90,000', 'Complex roofs along River Road and Belote Place'],
    ],
    permitHeading: 'San Marco Roof Permits',
    permits: <>San Marco roofs are permitted by the City of Jacksonville. Tile is heavy, so changing from shingle to tile means checking that the framing can carry the load. We inspect the framing and decking first, then include the permit and inspections in your written estimate.</>,
  },
  'mandarin': {
    name: 'Mandarin', type: 'Place', county: 'Duval',
    h1: 'Roofing Contractor in Mandarin Jacksonville',
    title: "Roofing Contractor Mandarin Jacksonville - Gimo's Roofing",
    meta: 'Licensed roofing contractor in Mandarin Jacksonville. Roof replacement, tree damage repairs, and free inspections. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Mandarin in Jacksonville, FL. Roof replacements start at $7,900 and repairs start at $500. Mature oaks here drop limbs and trap moisture, so we check valleys, decking, and algae growth on every free inspection. Google reviewers rate us 5.0 stars.",
    replacement: [
      ['Architectural shingle roof', 'Starting at $7,900', 'Aging roofs on 1980s to 2000s homes'],
      ['Metal roof', 'Starting at $15,000', 'Long-term option for homes under heavy tree cover'],
    ],
    permitHeading: 'Mandarin Roof Permits',
    permits: <>Mandarin is part of the City of Jacksonville, so the city issues your roofing permit. Many subdivisions also have an HOA that approves shingle color. We pull the permit, schedule the inspections, and give you the product details your HOA needs.</>,
  },
  'southside-jax': {
    name: 'Southside Jacksonville', type: 'Place', county: 'Duval',
    h1: 'Roofing Contractor in Southside Jacksonville',
    title: "Roofing Contractor Southside Jacksonville - Gimo's Roofing",
    meta: 'Licensed roofing contractor in Southside Jacksonville for homes and commercial buildings. Replacement and repairs. Call (904) 606-5313.',
    lead: "Gimo's Roofing is a licensed Florida roofing contractor (CCC1332453) serving Southside Jacksonville, FL homes and businesses. Most shingle roofs in Baymeadows and Sans Souci run $11,000 to $17,000, and Deerwood homes run $15,000 to $26,000. Repairs start at $500. We hold 5.0 stars across 121 Google reviews.",
    replacement: [
      ['Shingle roof, 1,800 to 2,400 sq ft', '$11,000 to $17,000', 'Baymeadows, Sans Souci, and Tinseltown'],
      ['Shingle roof, 2,500 to 3,500 sq ft', '$15,000 to $26,000', 'Deerwood and the Hodges Boulevard subdivisions'],
    ],
    permitHeading: 'Southside Roof Permits',
    permits: <>The City of Jacksonville permits roofs across the Southside. Gated communities such as Deerwood usually need HOA approval too, and commercial buildings need their work planned around tenants. We pull the permit and agree on access and scheduling before the crew arrives.</>,
  },
}

/** One linked @graph per city page. FAQs must be the same list the page renders. */
export function cityGraph(slug: string, faqs: { question: string; answer: string }[]) {
  const c = cities[slug]
  const url = `https://www.gimosroofing.com/roofing-${slug}-fl`
  const label = c.type === 'City' || slug === 'nocatee' ? `${c.name} FL` : c.name
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}/#webpage`,
        url,
        name: c.title,
        isPartOf: { '@id': 'https://www.gimosroofing.com/#website' },
        about: { '@id': `${url}/#service` },
        description: c.meta,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}/#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.gimosroofing.com/' },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: 'https://www.gimosroofing.com/service-areas' },
          { '@type': 'ListItem', position: 3, name: `Roofing ${label}`, item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}/#service`,
        name: `Roofing Contractor Services in ${label}`,
        serviceType: 'Roofing Contractor',
        provider: { '@id': 'https://www.gimosroofing.com/#business' },
        areaServed: {
          '@type': c.type,
          name: c.name,
          containedInPlace: { '@type': 'AdministrativeArea', name: `${c.county} County, FL` },
        },
        description: c.meta,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}/#faq`,
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
      },
    ],
  }
}
