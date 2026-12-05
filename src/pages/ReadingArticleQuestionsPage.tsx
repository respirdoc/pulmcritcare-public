import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ReadingArticleQuestions } from '../components/ReadingArticleQuestions'
import {
  additionalReading,
  getReadingArticleBySlug,
  getReadingWeekForArticle,
} from '../data/reading-list'
import { getQuestionsForArticle } from '../data/reading-list-questions'

export function ReadingArticleQuestionsPage() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getReadingArticleBySlug(slug) : undefined
  const week = slug ? getReadingWeekForArticle(slug) : undefined
  const isAdditional = article
    ? additionalReading.some((item) => item.slug === article.slug)
    : false
  const questions = article ? getQuestionsForArticle(article.slug) : []

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Article not found</h1>
        <Link
          to="/reading-list"
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to reading list
        </Link>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
        <Link
          to={`/reading-list/${article.slug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to article summary
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/reading-list/${article.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to article summary
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Self-Assessment
            {week ? ` · Week ${week.week}` : isAdditional ? ' · Additional Reading' : ''}
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            Self-Assessment Questions
          </h1>
          <p className="mt-4 text-lg text-gray-600">{article.title}</p>
          <p className="mt-2 text-sm text-gray-500">
            {article.authors} · <em>{article.journal}</em> ({article.year})
          </p>
        </header>

        <ReadingArticleQuestions questions={questions} />

        <div className="mt-12 border-t border-gray-100 pt-8">
          <Link
            to={`/reading-list/${article.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to article summary
          </Link>
        </div>
      </div>
    </article>
  )
}
