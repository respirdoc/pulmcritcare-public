import { Link, Navigate, useParams } from 'react-router-dom'
import { getTopicBySlug } from '../data/content'
import {
  getRespiratoryFailureSubtopicBySlug,
  respiratoryFailureTopicSlug,
} from '../data/respiratory-failure'
import { getQuestionsForRespiratoryFailureSubtopic } from '../data/respiratory-failure-questions'

export function RespiratoryFailureSubtopicQuestionsPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug ? getRespiratoryFailureSubtopicBySlug(subtopicSlug) : undefined
  const topic = getTopicBySlug(respiratoryFailureTopicSlug)
  const questions = subtopic ? getQuestionsForRespiratoryFailureSubtopic(subtopic.slug) : []

  if (!subtopic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Guide not found</h1>
        <Link
          to={`/topics/${respiratoryFailureTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'Respiratory Failure'}
        </Link>
      </div>
    )
  }

  if (questions.length > 0) {
    return (
      <Navigate
        to={`/topics/${respiratoryFailureTopicSlug}/${subtopic.slug}#self-assessment`}
        replace
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
      <Link
        to={`/topics/${respiratoryFailureTopicSlug}/${subtopic.slug}`}
        className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
      >
        Back to guide
      </Link>
    </div>
  )
}
