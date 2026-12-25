import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { PocusModule } from '../data/pocus'
import { getPocusSubtopicsByModule, pocusTopicSlug } from '../data/pocus'

export function PocusModuleCard({ module }: { module: PocusModule }) {
  const lectureCount = getPocusSubtopicsByModule(module.id).length

  return (
    <Link
      to={`/topics/${pocusTopicSlug}/modules/${module.id}`}
      className={CLICKABLE_CARD_CLASS}
    >
      <p className="text-sm text-gray-500">
        Module {module.id}, {module.level}
      </p>
      <h3 className={`mt-2 ${CLICKABLE_CARD_TITLE_CLASS}`}>{module.name}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{module.description}</p>
      <p className="mt-2 text-sm text-gray-500">
        {lectureCount} lecture{lectureCount === 1 ? '' : 's'}
      </p>
    </Link>
  )
}
