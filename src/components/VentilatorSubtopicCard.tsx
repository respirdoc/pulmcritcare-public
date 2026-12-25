import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { VentilatorSubtopic } from '../data/ventilators'
import { ventilatorsTopicSlug } from '../data/ventilators'

export function VentilatorSubtopicCard({ subtopic }: { subtopic: VentilatorSubtopic }) {
  return (
    <Link
      to={`/topics/${ventilatorsTopicSlug}/${subtopic.slug}`}
      className={CLICKABLE_CARD_CLASS}
    >
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{subtopic.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{subtopic.description}</p>
    </Link>
  )
}
