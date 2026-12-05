import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Hero } from '../components/Hero'
import { TopicCard } from '../components/TopicCard'
import { BlogCard } from '../components/BlogCard'
import { topics } from '../data/content'
import { useEffect, useState } from 'react'
import { fetchPublishedPosts } from '../lib/blog'
import type { BlogPostWithAuthor } from '../types/database'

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
              Critical care education you can trust at the bedside.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Welcome to our website dedicated to critical care medicine. Here, you will find
              information and resources on the latest treatments, technologies, and research in
              the field of critical care. Our goal is to provide up-to-date and accurate
              information for healthcare professionals, patients, and their families.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              We cover a wide range of critical care topics, including sepsis, trauma,
              respiratory failure, and organ failure — with in-depth analysis from experienced
              clinicians.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
                Clinical Topics
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-gray-900">
                Structured guides for pulmonary &amp; critical care
              </h2>
            </div>
            <Link
              to="/topics"
              className="hidden items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
            >
              View all topics
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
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
              <h2 className="mt-2 text-3xl font-semibold text-gray-900">
                Latest clinical pearls &amp; literature summaries
              </h2>
            </div>
            <Link
              to="/blog"
              className="hidden items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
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
            <h2 className="text-2xl font-semibold">Ready to dive deeper?</h2>
            <p className="mt-2 max-w-2xl text-primary-50">
              Explore structured clinical topic guides for pulmonary and critical care at the bedside.
            </p>
          </div>
          <Link
            to="/topics"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary-700 transition hover:bg-primary-25"
          >
            Explore Topics
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}