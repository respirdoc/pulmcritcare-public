import { ResourceCard } from '../components/ResourceCard'
import { learningToolGroups, resources } from '../data/content'

export function ResourcesPage() {
  return (
    <section className="bg-gradient-to-b from-violet-25 to-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Resources
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">Curated External Resources</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Trusted blogs, guidelines, textbooks, and reference tools to help you stay current in
            pulmonary and critical care practice. Further down are echo, ECG, and bedside teaching
            tools.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard key={resource.name} resource={resource} />
          ))}
        </div>

        {learningToolGroups.map((group) => (
          <div key={group.id} className="mt-16 border-t border-gray-200 pt-12">
            <h2 className="text-2xl font-semibold text-gray-900">{group.title}</h2>
            {group.note ? (
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-gray-600">{group.note}</p>
            ) : null}
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {group.tools.map((resource) => (
                <ResourceCard key={resource.url} resource={resource} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}