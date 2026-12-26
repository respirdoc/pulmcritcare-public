export const suggestedBlogTags = [
  'Site Updates',
  'Literature Review',
  'Practice Pearls',
  'Medical Education',
  'Mechanical Ventilation',
  'Hemodynamics',
  'Airway',
  'Acid-Base',
  'POCUS',
  'Pulmonology',
  'Reading List',
] as const

const filterOrder = [...suggestedBlogTags]

/** Duplicate and overlapping labels collapse to one filter. Critical Care is omitted because it applies to everything. */
const canonicalTagByKey: Record<string, string | null> = {
  'site update': 'Site Updates',
  'site updates': 'Site Updates',
  'literature review': 'Literature Review',
  'practice pearl': 'Practice Pearls',
  'practice pearls': 'Practice Pearls',
  'medical education': 'Medical Education',
  'mechanical ventilation': 'Mechanical Ventilation',
  ventilators: 'Mechanical Ventilation',
  hemodynamics: 'Hemodynamics',
  airway: 'Airway',
  'airway management': 'Airway',
  'acid-base': 'Acid-Base',
  'acid base': 'Acid-Base',
  pocus: 'POCUS',
  pulmonology: 'Pulmonology',
  'reading list': 'Reading List',
  'critical care': null,
}

export function canonicalTag(tag: string): string | null {
  const normalized = normalizeTag(tag)
  const key = normalized.toLowerCase()
  if (!Object.hasOwn(canonicalTagByKey, key)) return normalized
  return canonicalTagByKey[key]
}

/** Filter matching keeps a label even when it is omitted from the filter buttons. */
function tagForMatch(tag: string): string {
  return canonicalTag(tag) ?? normalizeTag(tag)
}

export function normalizeTag(tag: string): string {
  return tag.trim().replace(/\s+/g, ' ')
}

export function parseTagsInput(input: string): string[] {
  const tags = input
    .split(',')
    .map(normalizeTag)
    .filter(Boolean)

  return [...new Set(tags)]
}

export function formatTagsForInput(tags: string[] | null | undefined): string {
  return (tags ?? []).join(', ')
}

export function getPrimaryTag(tags: string[] | null | undefined): string | null {
  const first = tags?.[0]
  return first ? normalizeTag(first) : null
}

export function collectTagsFromPosts(posts: { tags?: string[] | null }[]): string[] {
  const tagSet = new Set<string>()

  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      const canonical = canonicalTag(tag)
      if (canonical) tagSet.add(canonical)
    }
  }

  return [...tagSet].sort((a, b) => {
    const aIndex = filterOrder.indexOf(a as (typeof filterOrder)[number])
    const bIndex = filterOrder.indexOf(b as (typeof filterOrder)[number])
    if (aIndex === -1 && bIndex === -1) return a.localeCompare(b)
    if (aIndex === -1) return 1
    if (bIndex === -1) return -1
    return aIndex - bIndex
  })
}

/** Fold case, accents, punctuation, and extra spaces so search stays forgiving. */
export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{M}+/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ')
}

export function postMatchesTopicFilter(
  post: { title: string; excerpt?: string | null; tags?: string[] | null },
  selectedTag: string | null,
  searchQuery: string,
): boolean {
  if (selectedTag) {
    const selected = tagForMatch(selectedTag)
    const hasTag = (post.tags ?? []).some((tag) => tagForMatch(tag) === selected)
    if (!hasTag) return false
  }

  const query = normalizeSearchText(searchQuery)
  if (!query) return true

  const searchable = normalizeSearchText(
    [post.title, post.excerpt ?? '', ...(post.tags ?? [])].join(' '),
  )

  return searchable.includes(query)
}