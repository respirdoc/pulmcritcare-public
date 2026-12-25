import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { BlogTag } from './BlogTag'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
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
    <Link to={`/blog/${post.slug}`} className={`${CLICKABLE_CARD_CLASS} overflow-hidden p-0`}>
      {post.cover_image_url ? (
        <img
          src={resolvePublicSrc(post.cover_image_url)}
          alt=""
          className="aspect-[2/1] w-full object-cover"
        />
      ) : null}

      <div className="flex flex-1 flex-col p-4">
        <p className="text-sm text-gray-500">
          {format(new Date(post.created_at), 'MMM d, yyyy')}
        </p>
        {primaryTag && (
          <div className="mt-2">
            <BlogTag tag={primaryTag} />
          </div>
        )}
        <h3 className={`mt-2 ${CLICKABLE_CARD_TITLE_CLASS}`}>{post.title}</h3>
        <p className={CLICKABLE_CARD_BODY_CLASS}>
          {post.excerpt || 'Read the latest clinical update from PulmCritCare.'}
        </p>
      </div>
    </Link>
  )
}
