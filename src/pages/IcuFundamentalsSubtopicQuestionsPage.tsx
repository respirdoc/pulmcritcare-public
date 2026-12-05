import { Link, Navigate, useParams } from 'react-router-dom'
import { getTopicBySlug } from '../data/content'
import {
  getIcuFundamentalsSubtopicBySlug,
  icuFundamentalsTopicSlug,
} from '../data/icu-fundamentals'
import { getQuestionsForIcuFundamentalsSubtopic } from '../data/icu-fundamentals-questions'

export function IcuFundamentalsSubtopicQuestionsPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug ? getIcuFundamentalsSubtopicBySlug(subtopicSlug) : undefined
  const topic = getTopicBySlug(icuFundamentalsTopicSlug)
  const questions = subtopic ? getQuestionsForIcuFundamentalsSubtopic(subtopic.slug) : []

  if (!subtopic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Guide not found</h1>
        <Link
          to={`/topics/${icuFundamentalsTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'ICU Fundamentals'}
        </Link>
      </div>
    )
  }

  if (questions.length > 0) {
    return (
      <Navigate
        to={`/topics/${icuFundamentalsTopicSlug}/${subtopic.slug}#self-assessment`}
        replace
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
      <Link
        to={`/topics/${icuFundamentalsTopicSlug}/${subtopic.slug}`}
        className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
      >
        Back to guide
      </Link>
    </div>
  )
}
