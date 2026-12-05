import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { ReadingArticleQuestions } from '../components/ReadingArticleQuestions'
import { getTopicHubTitle, getTopicQuestionGroups } from '../data/topic-question-groups'

export function TopicHubQuestionsPage({ hubSlug }: { hubSlug: string }) {
  const title = getTopicHubTitle(hubSlug)
  const groups = getTopicQuestionGroups(hubSlug)
  const total = groups.reduce((sum, group) => sum + group.questions.length, 0)

  if (!title) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Topic not found</h1>
        <Link to="/topics" className="mt-4 inline-flex text-primary-600 hover:text-primary-700">
          Back to topics
        </Link>
      </div>
    )
  }

  if (total === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Questions not available</h1>
        <Link
          to={`/topics/${hubSlug}`}
          className="mt-4 inline-flex text-primary-600 hover:text-primary-700"
        >
          Back to {title}
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${hubSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {title}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Self-Assessment
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            Self-Assessment Questions
          </h1>
          <p className="mt-4 text-lg text-gray-600">{title}</p>
          <p className="mt-2 text-sm text-gray-500">
            {total} questions from this hub and its lessons
          </p>
        </header>

        {groups.map((group, index) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <div className="mt-12 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl font-semibold text-gray-900">{group.title}</h2>
              {group.id !== 'overview' && (
                <Link
                  to={`/topics/${hubSlug}/${group.id}`}
                  className="text-sm font-semibold text-primary-600 hover:text-primary-700"
                >
                  Open this lesson
                </Link>
              )}
            </div>
            <ReadingArticleQuestions questions={group.questions} showIntro={index === 0} />
          </section>
        ))}

        <div className="mt-12 border-t border-gray-100 pt-8">
          <Link
            to={`/topics/${hubSlug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to {title}
          </Link>
        </div>
      </div>
    </article>
  )
}
