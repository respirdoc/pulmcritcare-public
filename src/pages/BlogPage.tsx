import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { BlogCard } from '../components/BlogCard'
import { fetchPublishedPosts } from '../lib/blog'
import {
  canonicalTag,
  collectTagsFromPosts,
  postMatchesTopicFilter,
} from '../lib/blog-tags'
import type { BlogPostWithAuthor } from '../types/database'
import { isSupabaseConfigured } from '../lib/supabase'

export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [posts, setPosts] = useState<BlogPostWithAuthor[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const selectedTag = searchParams.get('tag')

  useEffect(() => {
    fetchPublishedPosts()
      .then(setPosts)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const availableTags = useMemo(() => collectTagsFromPosts(posts), [posts])

  const filteredPosts = useMemo(
    () => posts.filter((post) => postMatchesTopicFilter(post, selectedTag, searchQuery)),
    [posts, selectedTag, searchQuery],
  )

  function selectTag(tag: string | null) {
    if (tag) {
      setSearchParams({ tag })
    } else {
      setSearchParams({})
    }
  }

  return (
    <section className="bg-gradient-to-b from-primary-25 to-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Updates
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">Updates</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            New lessons, literature summaries, and site changes. Check back during your rotation —
            content is added regularly.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
            Supabase is not configured for CMS-managed posts. Static site-update posts still appear
            below. See the README for full blog/admin setup.
          </div>
        )}

        {posts.length > 0 && (
          <div className="mt-10 space-y-4">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by title, topic, or tag..."
                className="w-full rounded-2xl border border-gray-100 bg-white py-3 pl-11 pr-11 text-sm shadow-[0_1px_2px_rgb(15_23_42_/_0.04)] outline-none ring-primary-200 focus:ring-2"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="pressable absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {availableTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-gray-600">Filter:</span>
                <button
                  type="button"
                  onClick={() => selectTag(null)}
                  className={`pressable rounded-full px-3 py-1 text-sm font-semibold ${
                    !selectedTag
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-25'
                  }`}
                >
                  All
                </button>
                {availableTags.map((tag) => {
                  const isActive = canonicalTag(selectedTag ?? '') === tag

                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => selectTag(tag)}
                      className={`pressable rounded-full px-3 py-1 text-sm font-semibold ${
                        isActive
                          ? 'bg-primary-600 text-white'
                          : 'bg-white text-primary-700 ring-1 ring-primary-200 hover:bg-primary-25'
                      }`}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {loading && <p className="mt-10 text-gray-500">Loading posts...</p>}
        {error && (
          <p className="mt-10 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-primary-200 bg-white p-10 text-center">
            <p className="text-gray-600">No published posts yet. Check back soon.</p>
          </div>
        )}

        {!loading && !error && posts.length > 0 && filteredPosts.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-primary-200 bg-white p-10 text-center">
            <p className="text-gray-600">No posts match your search or topic filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                selectTag(null)
              }}
              className="pressable mt-4 text-sm font-semibold text-primary-600 hover:text-primary-700"
            >
              Clear filters
            </button>
          </div>
        )}

        {filteredPosts.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}