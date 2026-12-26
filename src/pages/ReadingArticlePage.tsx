import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { SelfAssessmentLink } from '../components/SelfAssessmentLink'
import {
  additionalReading,
  getReadingArticleBySlug,
  getReadingWeekForArticle,
} from '../data/reading-list'
import { getQuestionsForArticle } from '../data/reading-list-questions'

export function ReadingArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = slug ? getReadingArticleBySlug(slug) : undefined
  const week = slug ? getReadingWeekForArticle(slug) : undefined
  const isAdditional = article
    ? additionalReading.some((item) => item.slug === article.slug)
    : false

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

  const articleUrl = article.pubmedUrl || article.fullTextUrl
  const questions = getQuestionsForArticle(article.slug)
  const hasQuestions = questions.length > 0

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/reading-list"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Resident Reading List
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          {week && (
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              Week {week.week}: {week.title}
            </p>
          )}
          {isAdditional && (
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              Additional Reading
            </p>
          )}
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            {article.authors} · <em>{article.journal}</em> ({article.year})
          </p>
        </header>

        {hasQuestions && (
          <SelfAssessmentLink
            to={`/reading-list/${article.slug}/questions`}
            detail={`${questions.length} multiple-choice self-assessment questions for this article`}
          />
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">At a Glance</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">{article.overview}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">What This Covers</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-gray-700">
            {article.topicSummary.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-primary-100 bg-primary-25/40 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-gray-900">Why It Matters on Rotation</h2>
          <p className="mt-3 text-base leading-relaxed text-gray-700">{article.clinicalRelevance}</p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">Key Learning Points</h2>
          <ul className="mt-4 space-y-3">
            {article.keyPoints.map((point) => (
              <li
                key={point}
                className="flex gap-3 rounded-xl border border-gray-100 bg-surface px-4 py-3 text-gray-700"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-500" />
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 rounded-2xl border border-gray-100 bg-surface p-6">
          <h2 className="text-lg font-semibold text-gray-900">Full Citation</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">{article.citation}</p>
        </section>

        {articleUrl ? (
          <div className="mt-10">
            <a
              href={articleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700"
            >
              {article.pubmedUrl
                ? 'View on PubMed'
                : article.journal === 'Teaching Presentation'
                  ? 'View Presentation'
                  : 'Read Full Article'}
              <ExternalLink className="h-4 w-4" />
            </a>
            {article.pubmedUrl && article.fullTextUrl && (
              <a
                href={article.fullTextUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable ml-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Full text link
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        ) : null}

        <p className="mt-8 text-xs leading-relaxed text-gray-400">
          Summaries on this page are original educational overviews written for PulmCritCare
          residents and are not reproduced from the published article text.
        </p>
      </div>
    </article>
  )
}
