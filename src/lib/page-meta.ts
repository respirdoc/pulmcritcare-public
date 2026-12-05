const SITE = 'https://www.pulmcritcare.com'

function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  return `${SITE}${path}`
}

function upsertMeta(attr: 'name' | 'property', key: string, value: string): HTMLMetaElement {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
  return el
}

export function applyPageMeta(input: {
  title: string
  description?: string | null
  image?: string | null
  url?: string | null
  type?: 'article' | 'website'
}): () => void {
  const prevTitle = document.title
  document.title = `${input.title} — PulmCritCare`

  const description =
    input.description?.trim() ||
    'PulmCritCare — pulmonary and critical care education for medical residents and new nurse practitioners.'
  const image = absoluteUrl(input.image || '/logo-square.png')
  const url = input.url ? absoluteUrl(input.url) : `${SITE}${window.location.pathname}`
  const type = input.type ?? 'website'

  upsertMeta('name', 'description', description)
  upsertMeta('property', 'og:type', type)
  upsertMeta('property', 'og:title', input.title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:image', image)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:site_name', 'PulmCritCare')
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', input.title)
  upsertMeta('name', 'twitter:description', description)
  upsertMeta('name', 'twitter:image', image)

  return () => {
    document.title = prevTitle
  }
}
