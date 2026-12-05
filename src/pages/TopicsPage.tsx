import { TopicCard } from '../components/TopicCard'
import type { Topic } from '../data/content'
import { getTopicBySlug } from '../data/content'
import {
  curriculumTiers,
  historySection,
  historySlugs,
  indexCardDescriptions,
  indexCardTitles,
  skillsLabSection,
  skillsLabSlugs,
} from '../data/curriculum-index'
import { getCurriculumOutline } from '../data/curriculum-outlines'

function topicForSlug(slug: string): Topic {
  const existing = getTopicBySlug(slug)
  if (existing) return existing

  const outline = getCurriculumOutline(slug)
  if (!outline) {
    throw new Error(`Topics index references unknown slug: ${slug}`)
  }

  return {
    slug: outline.slug,
    title: outline.title,
    description: outline.description,
    weight: 0,
    content: '',
  }
}

function SectionIntro({ title, summary }: { title: string; summary: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
      <p className="mt-2 text-base leading-relaxed text-gray-600">{summary}</p>
    </div>
  )
}

function TopicGrid({ slugs, className = 'mt-6' }: { slugs: readonly string[]; className?: string }) {
  return (
    <div className={`grid gap-6 md:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {slugs.map((slug) => {
        const topic = topicForSlug(slug)
        const title = indexCardTitles[slug] ?? topic.title
        const description = indexCardDescriptions[slug] ?? topic.description
        const cardTopic =
          title === topic.title && description === topic.description
            ? topic
            : { ...topic, title, description }
        return <TopicCard key={slug} topic={cardTopic} />
      })}
    </div>
  )
}

export function TopicsPage() {
  return (
    <section className="bg-gradient-to-b from-primary-25 to-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Topics
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">Clinical Topic Guides</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            A basics curriculum for residents and new nurse practitioners.
          </p>
        </div>

        {curriculumTiers.map((tier) => (
          <section key={tier.id} className="mt-14">
            <SectionIntro title={tier.title} summary={tier.summary} />
            <TopicGrid slugs={tier.slugs} />
          </section>
        ))}

        <section className="mt-16 rounded-3xl border border-violet-100 bg-violet-25 px-6 py-8 sm:px-8">
          <SectionIntro title={skillsLabSection.title} summary={skillsLabSection.summary} />
          <TopicGrid slugs={skillsLabSlugs} />
        </section>

        <section className="mt-10 rounded-3xl border border-gray-200 bg-white px-6 py-8 sm:px-8">
          <SectionIntro title={historySection.title} summary={historySection.summary} />
          <TopicGrid slugs={historySlugs} />
        </section>
      </div>
    </section>
  )
}
