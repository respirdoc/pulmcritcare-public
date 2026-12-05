import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList } from 'lucide-react'
import { topicQuestionCount, topicQuestionsPath } from '../data/topic-question-groups'

/** Same card the resident reading list uses to open its question page. */
export function SelfAssessmentLink({ to, detail }: { to: string; detail: string }) {
  return (
    <div className="mt-8">
      <Link
        to={to}
        className="group flex items-center justify-between gap-4 rounded-2xl border border-primary-100 bg-white px-5 py-4 shadow-sm transition hover:border-primary-200 hover:shadow-md"
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-xl bg-primary-25 p-2 text-primary-700">
            <ClipboardList className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-gray-900 group-hover:text-primary-700">
              Self-assessment questions
            </p>
            <p className="mt-1 text-sm text-gray-600">{detail}</p>
          </div>
        </div>
        <ArrowRight className="h-5 w-5 shrink-0 text-primary-600 transition group-hover:translate-x-0.5" />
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
