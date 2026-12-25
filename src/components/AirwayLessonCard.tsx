import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { AirwayLesson } from '../data/airway-management'
import { airwayTopicSlug } from '../data/airway-management'

export function AirwayLessonCard({ lesson }: { lesson: AirwayLesson }) {
  return (
    <Link to={`/topics/${airwayTopicSlug}/${lesson.slug}`} className={CLICKABLE_CARD_CLASS}>
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{lesson.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{lesson.description}</p>
    </Link>
  )
}
