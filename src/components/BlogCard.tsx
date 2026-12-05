import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { FileText } from 'lucide-react'
import { BlogTag } from './BlogTag'
import { getPrimaryTag } from '../lib/blog-tags'
import type { BlogPostWithAuthor } from '../types/database'

function resolvePublicSrc(src: string): string {
  if (src.startsWith('/') && !src.startsWith('//')) {
    const base = import.meta.env.BASE_URL || '/'
    const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base
    return `${normalizedBase}${src}`
  }
  return src
}

export function BlogCard({ post }: { post: BlogPostWithAuthor }) {
  const primaryTag = getPrimaryTag(post.tags)

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50"
    >
      {post.cover_image_url ? (
        <img
          src={resolvePublicSrc(post.cover_image_url)}
          alt=""
          className="aspect-[2/1] min-h-56 w-full object-cover"
        />
      ) : (
        <div className="flex min-h-56 items-center justify-center bg-gradient-to-br from-primary-25 to-violet-25">
          <FileText className="h-10 w-10 text-primary-300" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-primary-600">
          <span>{format(new Date(post.created_at), 'MMM d, yyyy')}</span>
          {primaryTag && (
            <>
              <span aria-hidden="true">·</span>
              <BlogTag tag={primaryTag} />
            </>
          )}
        </div>
        <h3 className="mt-3 text-xl font-semibold text-gray-900 group-hover:text-primary-700">
          {post.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
          {post.excerpt || 'Read the latest clinical update from PulmCritCare.'}
        </p>
        <span className="mt-5 text-sm font-semibold text-primary-600">Read article</span>
      </div>
    </Link>
  )
}