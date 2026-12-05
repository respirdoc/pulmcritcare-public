import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { MarkdownContent } from '../components/MarkdownContent'
import {
  formatHistoryArticleDate,
  getHistoryArticleBySlug,
  historyTopicSlug,
} from '../data/history-of-medicine'
import { getTopicBySlug } from '../data/content'

export function HistoryArticlePage() {
  const { articleSlug } = useParams<{ articleSlug: string }>()
  const article = articleSlug ? getHistoryArticleBySlug(articleSlug) : undefined
  const topic = getTopicBySlug(historyTopicSlug)

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Article not found</h1>
        <Link
          to={`/topics/${historyTopicSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {topic?.title ?? 'History and Medicine'}
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${historyTopicSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          {topic?.title ?? 'History and Medicine'}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            History and Medicine
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">{article.title}</h1>
          <time
            dateTime={article.publishedAt}
            className="mt-4 block text-sm font-medium text-gray-500"
          >
            Published {formatHistoryArticleDate(article.publishedAt)}
          </time>
          <p className="mt-4 text-lg text-gray-600">{article.description}</p>
        </header>

        <div className="mt-10">
          <MarkdownContent content={article.content} />
        </div>
      </div>
    </article>
  )
}