import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { RespiratoryFailureSubtopic } from '../data/respiratory-failure'
import { respiratoryFailureTopicSlug } from '../data/respiratory-failure'

export function RespiratoryFailureSubtopicCard({
  subtopic,
}: {
  subtopic: RespiratoryFailureSubtopic
}) {
  return (
    <Link
      to={`/topics/${respiratoryFailureTopicSlug}/${subtopic.slug}`}
      className={CLICKABLE_CARD_CLASS}
    >
      {subtopic.underConstruction && (
        <p className="mb-2 text-xs font-medium text-amber-900">Under construction</p>
      )}
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{subtopic.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{subtopic.description}</p>
    </Link>
  )
}
