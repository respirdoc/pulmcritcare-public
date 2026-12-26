import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Hero } from '../components/Hero'
import { TopicCard } from '../components/TopicCard'
import { BlogCard } from '../components/BlogCard'
import { getTopicBySlug, type Topic } from '../data/content'
import { useEffect, useState } from 'react'
import { fetchPublishedPosts } from '../lib/blog'
import type { BlogPostWithAuthor } from '../types/database'

const rotationSteps = [
  {
    title: 'Before day one',
    body: 'Read ICU Fundamentals and Respiratory Failure. They frame almost every patient you will see.',
  },
  {
    title: 'On shift',
    body: 'Open the topic for the patient in front of you. Each guide begins with a map of first moves and escalation points.',
  },
  {
    title: 'After shift',
    body: 'Test yourself. Self-check answers stay hidden until you reveal them.',
  },
  {
    title: 'On lighter days',
    body: 'Work through the weekly reading list and run a simulator case.',
  },
]

const coreGuides: { slug: string; title?: string; description: string }[] = [
  {
    slug: 'icu-fundamentals',
    description:
      'How to think in the ICU: spot the sick patient, act in phases, reassess often, and de-escalate safely.',
  },
  {
    slug: 'acid-base-disorders',
    description:
      'A step-by-step approach to any blood gas, with compensation formulas and practice cases.',
  },
  {
    slug: 'airway-management',
    description:
      'Assess the airway, prepare for intubation, and plan for the difficult airway in a crashing patient.',
  },
  {
    slug: 'respiratory-failure',
    description:
      'Hypoxemia and hypercapnia, noninvasive support, ventilator management, ARDS, weaning, and rescue therapies. Some lessons are still being built.',
  },
  {
    slug: 'shock-hemodynamics',
    description:
      'Identify the type of shock at the bedside, choose your monitoring, and target support to the cause.',
  },
  {
    slug: 'fluid-resuscitation',
    title: 'Fluid Resuscitation',
    description:
      'When to give fluid, when to stop, and how to remove it — for patients who are dry, overloaded, or both.',
  },
  {
    slug: 'pocus',
    title: 'POCUS',
    description:
      'Five modules of adult point-of-care ultrasound, from basic views to advanced critical care echo, with lectures and self-assessment.',
  },
]

function coreTopic(slug: string, description: string, title?: string): Topic {
  const topic = getTopicBySlug(slug)
  if (!topic) {
    throw new Error(`Home page references unknown topic: ${slug}`)
  }
  return {
    ...topic,
    title: title ?? topic.title,
    description,
  }
}

export function HomePage() {
  const [posts, setPosts] = useState<BlogPostWithAuthor[]>([])
  const [loadingPosts, setLoadingPosts] = useState(true)

  useEffect(() => {
    fetchPublishedPosts()
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoadingPosts(false))
  }, [])

  return (
    <>
      <Hero />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              Welcome
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-gray-900">
              Your rotation, organized.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              The ICU asks residents to make decisions quickly, often at night, with incomplete
              information. PulmCritCare is built to help with exactly that. Each guide starts with
              who is sick and what you do in the first minutes, then walks through the workup, the
              treatment, and when to call for help.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Content is written by practicing pulmonary and critical care physicians and follows
              the way a real ICU day runs: recognize, resuscitate, support each failing organ, then
              sedate, prevent, feed, and talk with families.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              On rotation
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-gray-900">
              Four ways to use PulmCritCare
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {rotationSteps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-[0_1px_2px_rgb(15_23_42_/_0.04),0_8px_20px_rgb(29_68_84_/_0.05)]"
              >
                <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                  {index + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                Clinical Topics
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-gray-900">
                Start with the core guides
              </h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-600">
                Short, structured guides for the problems you will manage most often.
              </p>
            </div>
            <Link
              to="/topics"
              className="pressable hidden items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
            >
              See all topics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {coreGuides.map((guide) => (
              <TopicCard
                key={guide.slug}
                topic={coreTopic(guide.slug, guide.description, guide.title)}
              />
            ))}
          </div>
          <Link
            to="/topics"
            className="pressable mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:hidden"
          >
            See all topics
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
              Simulators
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-gray-900">
              Practice the hard cases before you see them
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Run a ventilator, ECMO circuit, Impella, or right-heart catheter case with live
              physiology. Make a change and watch the patient respond. Each case ends with an
              attending-style debrief on what mattered.
            </p>
            <Link
              to="/topics/simulators"
              className="pressable mt-8 inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-primary-700"
            >
              Open the simulators
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                Updates
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-gray-900">What’s new</h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-gray-600">
                New lessons, literature summaries, and site changes.
              </p>
            </div>
            <Link
              to="/blog"
              className="pressable hidden items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
            >
              View all updates
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loadingPosts ? (
            <p className="text-gray-500">Loading updates...</p>
          ) : posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.slice(0, 3).map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-primary-200 bg-primary-25/50 p-10 text-center">
              <p className="text-gray-700">
                Clinical updates will appear here once published through the admin dashboard.
              </p>
              <Link
                to="/blog"
                className="mt-4 inline-flex text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Visit the updates page
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="bg-gradient-to-r from-primary-700 to-primary-600 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-semibold">Start with the first day.</h2>
            <p className="mt-2 max-w-2xl text-primary-50">
              ICU Fundamentals frames the rest of the rotation: who is sick, what you do first, and
              when to call for help.
            </p>
          </div>
          <Link
            to="/topics/icu-fundamentals"
            className="pressable inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 hover:bg-primary-25"
          >
            Start here: ICU Fundamentals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
