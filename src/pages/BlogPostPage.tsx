import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { format } from 'date-fns'
import { ArrowLeft, Download, FileText } from 'lucide-react'
import { BlogTag } from '../components/BlogTag'
import { MarkdownContent } from '../components/MarkdownContent'
import { fetchPostBySlug } from '../lib/blog'
import { normalizeTag } from '../lib/blog-tags'
import { applyPageMeta } from '../lib/page-meta'
import type { BlogPostWithAuthor } from '../types/database'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPostWithAuthor | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return

    fetchPostBySlug(slug)
      .then((data) => setPost(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [slug])

  useEffect(() => {
    if (!post) return
    return applyPageMeta({
      title: post.title,
      description: post.excerpt,
      image: post.cover_image_url,
      url: `/blog/${post.slug}`,
      type: 'article',
    })
  }, [post])

  if (loading) {
    return <div className="py-20 text-center text-gray-500">Loading article...</div>
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-gray-900">Article not found</h1>
        <Link to="/blog" className="mt-4 inline-flex text-primary-600 hover:text-primary-700">
          Back to updates
        </Link>
      </div>
    )
  }

  const tags = (post.tags ?? []).map(normalizeTag).filter(Boolean)

  const coverSrc = post.cover_image_url
    ? post.cover_image_url.startsWith('/') && !post.cover_image_url.startsWith('//')
      ? `${(import.meta.env.BASE_URL || '/').replace(/\/$/, '')}${post.cover_image_url}`
      : post.cover_image_url
    : null

  return (
    <article className="bg-white py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          All updates
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary-600">
            <span>{format(new Date(post.created_at), 'MMMM d, yyyy')}</span>
            {tags.length > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <div className="flex flex-wrap items-center gap-2">
                  {tags.map((tag) => (
                    <BlogTag key={tag} tag={tag} linked />
                  ))}
                </div>
              </>
            )}
          </div>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900 sm:text-5xl">{post.title}</h1>
          {post.excerpt && (
            <p className="mt-4 text-xl leading-relaxed text-gray-600">{post.excerpt}</p>
          )}
        </header>

        {coverSrc && (
          <figure className="mt-6">
            <img
              src={coverSrc}
              alt=""
              className="aspect-[2/1] min-h-80 w-full rounded-2xl object-cover shadow-md"
            />
          </figure>
        )}

        <div className="mt-8">
          <MarkdownContent content={post.content} />
        </div>

        {post.blog_attachments?.length > 0 && (
          <section className="mt-12 rounded-2xl border border-gray-100 bg-surface p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
              <FileText className="h-5 w-5 text-primary-600" />
              Attachments
            </h2>
            <ul className="mt-4 space-y-3">
              {post.blog_attachments.map((attachment) => (
                <li key={attachment.id}>
                  <a
                    href={attachment.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700"
                  >
                    <Download className="h-4 w-4" />
                    {attachment.file_name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  )
}
