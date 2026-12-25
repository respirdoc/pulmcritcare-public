import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { ShockSubtopic } from '../data/shock-hemodynamics'
import { shockHemodynamicsTopicSlug } from '../data/shock-hemodynamics'

export function ShockSubtopicCard({ subtopic }: { subtopic: ShockSubtopic }) {
  return (
    <Link
      to={`/topics/${shockHemodynamicsTopicSlug}/${subtopic.slug}`}
      className={CLICKABLE_CARD_CLASS}
    >
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{subtopic.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{subtopic.description}</p>
    </Link>
  )
}
