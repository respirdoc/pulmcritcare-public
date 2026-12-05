import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ClipboardList } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import { getTopicBySlug } from '../data/content'
import {
  getVentilatorSubtopicBySlug,
  ventilatorsTopicSlug,
} from '../data/ventilators'
import { getQuestionsForVentilatorSubtopic } from '../data/ventilators-questions'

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
                  <p className="mt-1 text-sm text-gray-600">
                    {questions.length} multiple-choice self-assessment questions for this guide
                  </p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-primary-600 transition group-hover:translate-x-0.5" />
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
