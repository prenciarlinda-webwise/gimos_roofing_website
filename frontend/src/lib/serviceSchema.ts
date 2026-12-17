const SITE = 'https://www.gimosroofing.com'

/** WebPage, BreadcrumbList, Service, and FAQPage for one service page, linked to the business entity in layout.tsx. */
export function serviceGraph({ path, name, title, description, faqs }: { path: string; name: string; title: string; description: string; faqs: { question: string; answer: string }[] }) {
  const url = `${SITE}${path}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${url}#service` } },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services` },
          { '@type': 'ListItem', position: 3, name, item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${name} in Jacksonville FL`,
        serviceType: name,
        description,
        url,
        provider: { '@id': `${SITE}/#business` },
        areaServed: ['Duval', 'St. Johns', 'Clay', 'Nassau'].map((c) => ({ '@type': 'AdministrativeArea', name: `${c} County, FL` })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        isPartOf: { '@id': `${url}#webpage` },
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
      },
    ],
  }
}
