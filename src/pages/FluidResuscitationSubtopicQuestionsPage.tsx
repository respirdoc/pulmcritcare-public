import { Link, Navigate, useParams } from 'react-router-dom'
import { getTopicBySlug } from '../data/content'
import {
  fluidResuscitationTopicSlug,
  getFluidResuscitationSubtopicBySlug,
} from '../data/fluid-resuscitation'
import { getQuestionsForFluidResuscitationSubtopic } from '../data/fluid-resuscitation-questions'

export function FluidResuscitationSubtopicQuestionsPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug
    ? getFluidResuscitationSubtopicBySlug(subtopicSlug)
    : undefined
  const topic = getTopicBySlug(fluidResuscitationTopicSlug)
  const questions = subtopic
    ? getQuestionsForFluidResuscitationSubtopic(subtopic.slug)
    : []

  if (!subtopic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Guide not found</h1>
        <Link
          to={`/topics/${fluidResuscitationTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'Fluid Resuscitation / Volume Management'}
        </Link>
      </div>
    )
  }

  if (questions.length > 0) {
    return (
      <Navigate
        to={`/topics/${fluidResuscitationTopicSlug}/${subtopic.slug}#self-assessment`}
        replace
      />
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center">
      <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
      <Link
        to={`/topics/${fluidResuscitationTopicSlug}/${subtopic.slug}`}
        className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
      >
        Back to guide
      </Link>
    </div>
  )
}
