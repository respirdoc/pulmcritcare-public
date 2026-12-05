import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import { getTopicBySlug } from '../data/content'
import {
  getRespiratoryFailureSubtopicBySlug,
  respiratoryFailureTopicSlug,
} from '../data/respiratory-failure'
import { getQuestionsForRespiratoryFailureSubtopic } from '../data/respiratory-failure-questions'

export function RespiratoryFailureSubtopicPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug ? getRespiratoryFailureSubtopicBySlug(subtopicSlug) : undefined
  const topic = getTopicBySlug(respiratoryFailureTopicSlug)
  const questions = subtopic ? getQuestionsForRespiratoryFailureSubtopic(subtopic.slug) : []
  const hasQuestions = questions.length > 0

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

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${respiratoryFailureTopicSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {topic?.title ?? 'Respiratory Failure'}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              Respiratory Failure
            </p>
            {subtopic.underConstruction && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900">
                Under construction
              </span>
            )}
          </div>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">{subtopic.title}</h1>
          <p className="mt-4 text-lg text-gray-600">{subtopic.description}</p>
          {subtopic.underConstruction && (
            <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
              This lecture is a curriculum placeholder. Full teaching content, figures, and
              self-assessment will be added as the Respiratory Failure series expands.
            </p>
          )}
        </header>

        <div className="mt-10">
          <MarkdownContent content={subtopic.content} omitSelfAssessment={!hasQuestions} />
        </div>

        {subtopic.textbookReferences && (
          <div className="mt-14">
            <MarkdownContent content={subtopic.textbookReferences} />
          </div>
        )}
      </div>
    </article>
  )
}
