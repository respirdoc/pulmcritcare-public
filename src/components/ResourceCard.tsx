import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { Resource } from '../data/content'

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className={CLICKABLE_CARD_CLASS}
    >
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{resource.name}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{resource.description}</p>
    </a>
  )
}
