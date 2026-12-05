import { Link } from 'react-router-dom'

export function BlogTag({
  tag,
  linked = false,
}: {
  tag: string
  linked?: boolean
}) {
  const className =
    'inline-flex rounded-full bg-primary-25 px-2.5 py-0.5 text-xs font-semibold text-primary-700'

  if (linked) {
    return (
      <Link
        to={`/blog?tag=${encodeURIComponent(tag)}`}
        className={`${className} transition hover:bg-primary-100`}
      >
        {tag}
      </Link>
    )
  }

  return <span className={className}>{tag}</span>
}