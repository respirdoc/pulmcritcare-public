import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { FluidResuscitationSubtopic } from '../data/fluid-resuscitation'
import { fluidResuscitationTopicSlug } from '../data/fluid-resuscitation'

export function FluidResuscitationSubtopicCard({
  subtopic,
}: {
  subtopic: FluidResuscitationSubtopic
}) {
  return (
    <Link
      to={`/topics/${fluidResuscitationTopicSlug}/${subtopic.slug}`}
      className={CLICKABLE_CARD_CLASS}
    >
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{subtopic.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{subtopic.description}</p>
    </Link>
  )
}
