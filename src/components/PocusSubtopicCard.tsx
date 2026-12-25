import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { PocusSubtopic } from '../data/pocus'
import { pocusTopicSlug } from '../data/pocus'

export function PocusSubtopicCard({ subtopic }: { subtopic: PocusSubtopic }) {
  return (
    <Link
      to={`/topics/${pocusTopicSlug}/${subtopic.slug}`}
      className={CLICKABLE_CARD_CLASS}
    >
      <p className="text-sm text-gray-500">Topic {subtopic.weight}</p>
      <h3 className={`mt-2 ${CLICKABLE_CARD_TITLE_CLASS}`}>{subtopic.shortTitle}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{subtopic.description}</p>
    </Link>
  )
}
