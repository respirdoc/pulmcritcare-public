import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AcidBasePracticeSection } from '../components/AcidBasePracticeSection'
import { getTopicBySlug } from '../data/content'

const acidBaseTopicSlug = 'acid-base-disorders'

export function AcidBasePracticePage() {
  const topic = getTopicBySlug(acidBaseTopicSlug)

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={`/topics/${acidBaseTopicSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {topic?.title ?? 'Acid-Base Disorders'}
        </Link>

        <header className="mt-8 rounded-3xl bg-gradient-to-br from-primary-25 to-violet-25 p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Self-Assessment · Clinical Topic
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-gray-900 sm:text-4xl">
            Acid-Base Practice Cases
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Mixed acid-base disorders and clinical vignettes with worked answers. Interpret the
            labs first, then reveal the diagnosis and calculation.
          </p>
        </header>

        <AcidBasePracticeSection />

        <div className="mt-12 border-t border-gray-100 pt-8">
          <Link
            to={`/topics/${acidBaseTopicSlug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Return to topic guide
          </Link>
        </div>
      </div>
    </article>
  )
}
