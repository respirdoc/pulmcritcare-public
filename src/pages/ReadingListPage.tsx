import { Link } from 'react-router-dom'
import { additionalReading, readingListTitle, readingWeeks } from '../data/reading-list'
import { ReadingArticleCard } from '../components/ReadingArticleCard'

const howToUse = [
  'Read the week that matches your rotation week; jump ahead if your patients call for it.',
  'Use lighter days in your schedule for reading.',
  'Pair each week with the matching Clinical Topics guides on this site.',
  'Journal articles are available through the IU medical library.',
]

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
            Four weeks, four themes. Each week pairs a short set of high-yield articles with the
            topics your attendings will teach on rounds. Residents rotate through the ICU in each
            year of training, so use the list longitudinally: start with the core articles as an
            intern and return for depth as a senior.
          </p>
          <ol className="mt-8 space-y-3">
            {howToUse.map((step, index) => (
              <li key={step} className="flex gap-3 text-base leading-relaxed text-gray-700">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-25 text-xs font-semibold text-primary-700">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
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
                    Focus
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">{week.lectureIdeas}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary-700">
                    Related guides
                  </p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                    {week.relatedGuides.map((guide) => (
                      <Link key={guide.to} to={guide.to} className="text-primary-700 hover:text-primary-800">
                        {guide.label}
                      </Link>
                    ))}
                  </p>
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
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">
                ICU nutrition and end-of-life care in the ICU. Read these in any week.
              </p>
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