import { Link, Navigate, useParams } from 'react-router-dom'
import { getTopicBySlug } from '../data/content'
import {
  getShockSubtopicBySlug,
  shockHemodynamicsTopicSlug,
} from '../data/shock-hemodynamics'
import { getQuestionsForShockSubtopic } from '../data/shock-hemodynamics-questions'

export function ShockSubtopicQuestionsPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug ? getShockSubtopicBySlug(subtopicSlug) : undefined
  const topic = getTopicBySlug(shockHemodynamicsTopicSlug)
  const questions = subtopic ? getQuestionsForShockSubtopic(subtopic.slug) : []

  if (!subtopic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Guide not found</h1>
        <Link
          to={`/topics/${shockHemodynamicsTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'Shock & Hemodynamics'}
        </Link>
      </div>
    )
  }

  if (questions.length > 0) {
    return (
      <Navigate
        to={`/topics/${shockHemodynamicsTopicSlug}/${subtopic.slug}#self-assessment`}
        replace
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
      <Link
        to={`/topics/${shockHemodynamicsTopicSlug}/${subtopic.slug}`}
        className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
      >
        Back to guide
      </Link>
    </div>
  )
}
