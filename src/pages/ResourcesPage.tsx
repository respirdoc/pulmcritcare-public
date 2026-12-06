import { ResourceCard } from '../components/ResourceCard'
import {
  guidelineResources,
  learningToolGroups,
  quickReviewResources,
  textbookResources,
  type Resource,
} from '../data/content'

const leadSections: { title: string; tools: Resource[] }[] = [
  { title: 'Quick review and FOAMed', tools: quickReviewResources },
  { title: 'Guidelines and protocols', tools: guidelineResources },
  { title: 'Textbooks', tools: textbookResources },
]

export function ResourcesPage() {
  return (
    <section className="bg-gradient-to-b from-violet-25 to-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Resources
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">Trusted Outside Resources</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            The blogs, guidelines, references, and teaching tools we recommend to residents. Use
            them to go deeper on a topic, check a guideline, or practice a skill. Grouped by what
            you are trying to do.
          </p>
        </div>

        {leadSections.map((section, index) => (
          <div
            key={section.title}
            className={index === 0 ? 'mt-12' : 'mt-16 border-t border-gray-200 pt-12'}
          >
            <h2 className="text-2xl font-semibold text-gray-900">{section.title}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {section.tools.map((resource) => (
                <ResourceCard key={resource.url} resource={resource} />
              ))}
            </div>
          </div>
        ))}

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
