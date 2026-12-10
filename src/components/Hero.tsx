import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react'
import { Logo } from './Logo'
import { getQuestionCount, getTopicPageCount } from '../lib/site-stats'

export function Hero() {
  const stats = [
    { label: 'Topic pages', value: `${getTopicPageCount()}+` },
    { label: 'Self-check questions', value: `${getQuestionCount()}+` },
    { label: 'Simulation labs', value: '4' },
    { label: 'Reading list', value: '4-week' },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-25 via-white to-violet-25">
      <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-primary-100/40 blur-3xl" />
      <div className="absolute -left-10 bottom-0 h-64 w-64 rounded-full bg-violet-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-2 text-sm text-primary-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Built for ICU residents
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-gray-900 sm:text-5xl lg:text-[3.4rem]">
              Walk into the ICU knowing{' '}
              <span className="text-primary-600">what to do first.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
              Bedside guides, practice questions, and live simulators that turn critical care into
              clear next steps — organized in the order you will need them on your rotation.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/topics/icu-fundamentals"
                className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-primary-700"
              >
                Start here: ICU Fundamentals
                <BookOpen className="h-4 w-4" />
              </Link>
              <Link
                to="/topics"
                className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition hover:border-primary-300 hover:bg-primary-25"
              >
                Browse all topics
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-primary-100 bg-white p-8 shadow-xl shadow-primary-100/50">
              <div className="mb-6 flex justify-center sm:justify-start">
                <Logo size="hero" />
              </div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                On your rotation
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                A path through the ICU, not a library.
              </h2>
              <p className="mt-4 text-gray-600">
                Start with the core guides, then open the problem in front of you.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-primary-25 px-4 py-4 text-center"
                  >
                    <p className="text-2xl font-semibold text-primary-700">{stat.value}</p>
                    <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}