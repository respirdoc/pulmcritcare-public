import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ReadingArticleQuestions } from '../components/ReadingArticleQuestions'
import { getTopicBySlug } from '../data/content'
import { getPocusSubtopicBySlug, pocusTopicSlug } from '../data/pocus'
import { getQuestionsForPocusSubtopic } from '../data/pocus-questions'

export function PocusSubtopicQuestionsPage() {
  const { subtopicSlug } = useParams<{ subtopicSlug: string }>()
  const subtopic = subtopicSlug ? getPocusSubtopicBySlug(subtopicSlug) : undefined
  const topic = getTopicBySlug(pocusTopicSlug)
  const questions = subtopic ? getQuestionsForPocusSubtopic(subtopic.slug) : []

  if (!subtopic) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Lecture not found</h1>
        <Link
          to={`/topics/${pocusTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'POCUS'}
        </Link>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
        <Link
          to={`/topics/${pocusTopicSlug}/${subtopic.slug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to lecture
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${pocusTopicSlug}/${subtopic.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to lecture
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Self-Assessment · POCUS Mastery · Topic {subtopic.weight}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            Self-Assessment Questions
          </h1>
          <p className="mt-4 text-lg text-gray-600">{subtopic.shortTitle}</p>
          <p className="mt-2 text-sm text-gray-500">{subtopic.description}</p>
        </header>

        <ReadingArticleQuestions questions={questions} />

        <div className="mt-12 border-t border-gray-100 pt-8">
          <Link
            to={`/topics/${pocusTopicSlug}/${subtopic.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to lecture
          </Link>
        </div>
      </div>
    </article>
  )
}
