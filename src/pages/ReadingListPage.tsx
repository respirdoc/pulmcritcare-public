import { additionalReading, readingListTitle, readingWeeks } from '../data/reading-list'
import { ReadingArticleCard } from '../components/ReadingArticleCard'

export function ReadingListPage() {
  return (
    <section className="bg-gradient-to-b from-primary-25 to-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Resident Reading List
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">{readingListTitle}</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            A four-week curriculum for internal medicine residents on ICU rotation. Each article
            includes a focused overview, five self-assessment questions, and a direct
            link to the journal source.
          </p>
        </div>

        <div className="mt-14 space-y-16">
          {readingWeeks.map((week) => (
            <div key={week.week}>
              <div className="mb-8 rounded-2xl border border-primary-100 bg-white p-6 shadow-sm sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                  Week {week.week}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-gray-900">{week.title}</h2>
                <div className="mt-4 rounded-xl bg-primary-25/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-700">
                    Discussion Topics
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{week.lectureIdeas}</p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {week.articles.map((article) => (
                  <ReadingArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>
          ))}

          <div>
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                Additional Reading
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-gray-900">Highly Recommended</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {additionalReading.map((article) => (
                <ReadingArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}