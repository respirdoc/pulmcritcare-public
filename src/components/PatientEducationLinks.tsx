import { Link } from 'react-router-dom'

/** Clinic Conversations cards, sized like one ICU simulator lab card. */
export function PatientEducationLinks() {
  return (
    <section aria-label="Clinic Conversations">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
          Clinic Conversations
        </h2>
        <Link
          to="/topics/simulators/patient-education"
          className="text-sm font-semibold text-primary-600 hover:text-primary-700"
        >
          Open hub
        </Link>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <li>
          <Link
            to="/topics/simulators/patient-education/pulmonary-hypertension"
            className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
              Bedside visual
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-gray-900 group-hover:text-primary-700 sm:text-2xl">
              Pulmonary Hypertension
            </h3>
            <p className="mt-2 text-sm font-medium text-gray-900">
              See the circuit. Name the pattern.
            </p>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600 sm:line-clamp-none">
              Pre-capillary, post-capillary, and combined PH on the full heart-lung-body circuit.
            </p>
            <span className="mt-4 text-sm font-semibold text-primary-600 sm:mt-6">
              See the circuit
            </span>
          </Link>
        </li>
        <li>
          <Link
            to="/topics/simulators/patient-education/dyspnea-hyperinflation"
            className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
              Bedside visual
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-gray-900 group-hover:text-primary-700 sm:text-2xl">
              Dyspnea & Hyperinflation
            </h3>
            <p className="mt-2 text-sm font-medium text-gray-900">
              Why trapped air makes exertion feel harder.
            </p>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600 sm:line-clamp-none">
              Watch air trapping, breath stacking, and shrinking breathing room as breathing speeds up.
            </p>
            <span className="mt-4 text-sm font-semibold text-primary-600 sm:mt-6">
              See air trapping
            </span>
          </Link>
        </li>
      </ul>
    </section>
  )
}
