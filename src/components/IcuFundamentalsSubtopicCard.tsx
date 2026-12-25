import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { IcuFundamentalsSubtopic } from '../data/icu-fundamentals'
import { icuFundamentalsTopicSlug } from '../data/icu-fundamentals'

export function IcuFundamentalsSubtopicCard({
  subtopic,
}: {
  subtopic: IcuFundamentalsSubtopic
}) {
  return (
    <Link
      to={`/topics/${icuFundamentalsTopicSlug}/${subtopic.slug}`}
      className={CLICKABLE_CARD_CLASS}
    >
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{subtopic.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{subtopic.description}</p>
    </Link>
  )
}
