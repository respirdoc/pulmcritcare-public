import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { Topic } from '../data/content'

export function TopicCard({ topic }: { topic: Topic }) {
  const underConstruction = Boolean(topic.underConstruction)

  return (
    <Link to={`/topics/${topic.slug}`} className={CLICKABLE_CARD_CLASS}>
      {underConstruction && (
        <p className="mb-2 text-xs font-medium text-amber-900">Under construction</p>
      )}
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{topic.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{topic.description}</p>
    </Link>
  )
}
