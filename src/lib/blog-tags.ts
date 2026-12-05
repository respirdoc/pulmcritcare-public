export const suggestedBlogTags = [
  'Critical Care',
  'Pulmonology',
  'Mechanical Ventilation',
  'Sepsis',
  'POCUS',
  'Airway Management',
  'Hemodynamics',
  'Literature Review',
  'Practice Pearl',
  'Site Update',
] as const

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
      const normalized = normalizeTag(tag)
      if (normalized) tagSet.add(normalized)
    }
  }

  return [...tagSet].sort((a, b) => a.localeCompare(b))
}

export function postMatchesTopicFilter(
  post: { title: string; excerpt?: string | null; tags?: string[] | null },
  selectedTag: string | null,
  searchQuery: string,
): boolean {
  if (selectedTag) {
    const normalizedSelected = normalizeTag(selectedTag)
    const hasTag = (post.tags ?? []).some((tag) => normalizeTag(tag) === normalizedSelected)
    if (!hasTag) return false
  }

  const query = searchQuery.trim().toLowerCase()
  if (!query) return true

  const searchable = [
    post.title,
    post.excerpt ?? '',
    ...(post.tags ?? []),
  ]
    .join(' ')
    .toLowerCase()

  return searchable.includes(query)
}