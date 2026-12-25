import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import { getTopicBySlug } from '../data/content'
import {
  getVentilatorSubtopicBySlug,
  ventilatorsTopicSlug,
} from '../data/ventilators'
import { getQuestionsForVentilatorSubtopic } from '../data/ventilators-questions'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'

export function VentilatorSubtopicPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug ? getVentilatorSubtopicBySlug(subtopicSlug) : undefined
  const topic = getTopicBySlug(ventilatorsTopicSlug)
  const questions = subtopic ? getQuestionsForVentilatorSubtopic(subtopic.slug) : []
  const hasQuestions = questions.length > 0

  if (!subtopic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Guide not found</h1>
        <Link
          to={`/topics/${ventilatorsTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'Ventilators'}
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${ventilatorsTopicSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {topic?.title ?? 'Ventilators'}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Ventilators
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">{subtopic.title}</h1>
          <p className="mt-4 text-lg text-gray-600">{subtopic.description}</p>
        </header>

        {hasQuestions && (
          <div className="mt-8">
            <Link
              to={`/topics/${ventilatorsTopicSlug}/${subtopic.slug}/questions`}
              className={CLICKABLE_CARD_CLASS}
            >
              <p className={CLICKABLE_CARD_TITLE_CLASS}>Self-assessment questions</p>
              <p className={CLICKABLE_CARD_BODY_CLASS}>
                {questions.length} multiple-choice self-assessment questions for this guide
              </p>
            </Link>
          </div>
        )}

        <div className="mt-10">
          <MarkdownContent content={subtopic.content} />
        </div>
      </div>
    </article>
  )
}
