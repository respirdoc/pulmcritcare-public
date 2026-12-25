import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import { topicQuestionCount, topicQuestionsPath } from '../data/topic-question-groups'

/** Same card the resident reading list uses to open its question page. */
export function SelfAssessmentLink({ to, detail }: { to: string; detail: string }) {
  return (
    <div className="mt-8">
      <Link to={to} className={CLICKABLE_CARD_CLASS}>
        <p className={CLICKABLE_CARD_TITLE_CLASS}>Self-assessment questions</p>
        <p className={CLICKABLE_CARD_BODY_CLASS}>{detail}</p>
      </Link>
    </div>
  )
}

/** Link that replaces an inline teaching-page question block. */
export function TopicSelfAssessmentLink({
  hubSlug,
  groupId,
}: {
  hubSlug: string
  groupId?: string
}) {
  const count = topicQuestionCount(hubSlug, groupId)
  if (count === 0) return null

  const detail = groupId
    ? `${count} multiple-choice questions for this lesson`
    : `${count} multiple-choice questions for this hub and its lessons`

  return <SelfAssessmentLink to={topicQuestionsPath(hubSlug, groupId)} detail={detail} />
}
