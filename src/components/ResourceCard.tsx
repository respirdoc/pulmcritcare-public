import { ExternalLink } from 'lucide-react'
import type { Resource } from '../data/content'

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-50"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-gray-900">{resource.name}</h3>
        <ExternalLink className="h-4 w-4 shrink-0 text-gray-300 transition group-hover:text-primary-600" />
      </div>
      <p className="flex-1 text-sm leading-relaxed text-gray-600">{resource.description}</p>
      <span className="mt-4 text-sm font-medium text-primary-600">Visit resource</span>
    </a>
  )
}