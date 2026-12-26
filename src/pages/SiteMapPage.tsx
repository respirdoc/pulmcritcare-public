import { createContext, useContext, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Map, Network } from 'lucide-react'
import { CLICKABLE_CARD_CLASS } from '../lib/clickable-card'
import {
  countSiteMapNodes,
  getSiteMapTree,
  type SiteMapNode,
} from '../data/sitemap'

const ExpandCtx = createContext(false)

function PathBadge({ path }: { path: string }) {
  return (
    <code className="rounded bg-gray-100 px-1.5 py-0.5 text-[11px] font-medium text-gray-600">
      {path}
    </code>
  )
}

function SiteMapTreeNode({
  node,
  depth = 0,
}: {
  node: SiteMapNode
  depth?: number
}) {
  const expandAll = useContext(ExpandCtx)
  const hasChildren = Boolean(node.children?.length)
  const [openLocal, setOpenLocal] = useState(depth < 2)
  const open = expandAll || openLocal

  return (
    <li className="relative">
      <div
        className={`group flex flex-wrap items-start gap-2 rounded-xl border border-transparent px-2 py-2 transition hover:border-primary-100 hover:bg-primary-25/40 ${
          depth === 0 ? 'border-gray-100 bg-white shadow-sm' : ''
        }`}
      >
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setOpenLocal((v) => !v)}
            className="pressable mt-0.5 rounded-md p-0.5 text-gray-400 hover:bg-white hover:text-primary-600"
            aria-expanded={open}
            aria-label={open ? 'Collapse section' : 'Expand section'}
          >
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? 'rotate-90' : ''
              }`}
            />
          </button>
        ) : (
          <span className="ml-1 mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-200" />
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={node.path}
              className={`font-semibold text-gray-900 hover:text-primary-700 ${
                depth === 0 ? 'text-base sm:text-lg' : 'text-sm'
              }`}
            >
              {node.title}
            </Link>
            {node.badge && (
              <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900">
                {node.badge}
              </span>
            )}
            {hasChildren && (
              <span className="text-[11px] text-gray-400">{node.children!.length} nested</span>
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
            <PathBadge path={node.path} />
            {node.description && (
              <p className="line-clamp-2 max-w-3xl text-xs leading-relaxed text-gray-500">
                {node.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {hasChildren && open && (
        <ul
          className={`mt-1 space-y-0.5 border-l-2 border-primary-100 ${
            depth === 0 ? 'ml-4 pl-3 sm:ml-6 sm:pl-4' : 'ml-3 pl-3 sm:ml-5'
          }`}
        >
          {node.children!.map((child) => (
            <SiteMapTreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  )
}

export function SiteMapPage() {
  const tree = useMemo(() => getSiteMapTree(), [])
  const total = useMemo(() => countSiteMapNodes(tree), [tree])
  const [expandAll, setExpandAll] = useState(false)

  return (
    <section className="bg-gradient-to-b from-primary-25 to-white py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-700 shadow-sm">
            <Map className="h-3.5 w-3.5" />
            Site organization
          </div>
          <h1 className="mt-4 text-3xl font-semibold text-gray-900 sm:text-4xl">Site Map</h1>
          <p className="mt-3 text-lg leading-relaxed text-gray-600">
            A hierarchical view of PulmCritCare — main sections, topic collections, and nested
            lectures and guides. Use it to see how content is organized and jump anywhere on the
            site.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 shadow-sm">
              <Network className="h-4 w-4 text-primary-600" />
              <strong className="text-gray-900">{total}</strong> linked pages
            </span>
            <button
              type="button"
              onClick={() => setExpandAll((v) => !v)}
              className="pressable rounded-lg border border-gray-100 bg-white px-3 py-1.5 font-medium text-primary-700 shadow-[0_1px_2px_rgb(15_23_42_/_0.04)] hover:border-primary-200"
            >
              {expandAll ? 'Use compact tree' : 'Expand all branches'}
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500">
            Click a title to open that page. Use chevrons (or Expand all) to reveal nested content.
          </p>
        </header>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tree.map((node) => (
            <Link
              key={`glance-${node.id}`}
              to={node.path}
              className={CLICKABLE_CARD_CLASS}
            >
              <p className="text-sm font-semibold text-gray-900">{node.title}</p>
              <p className="mt-2 text-xs leading-snug text-gray-500">
                {node.description ?? node.path}
              </p>
              {node.children?.length ? (
                <p className="mt-2 text-[11px] font-medium text-primary-600">
                  {node.children.length} sections
                </p>
              ) : (
                <p className="mt-2 text-[11px] text-gray-400">{node.path}</p>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-lg font-semibold text-gray-900">Full hierarchy</h2>
          <p className="mt-1 text-sm text-gray-600">
            Topics appear in curriculum order. Nested items show child guides and modules with
            their real URLs.
          </p>
          <ExpandCtx.Provider value={expandAll}>
            <ul className="mt-6 space-y-3">
              {tree.map((node) => (
                <SiteMapTreeNode key={node.id} node={node} depth={0} />
              ))}
            </ul>
          </ExpandCtx.Provider>
        </div>

        <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white/70 p-5 text-sm text-gray-600">
          <p className="font-semibold text-gray-900">How to read this map</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Clinical Topics</strong> is the main curriculum tree (ICU fundamentals through
              history).
            </li>
            <li>
              Gray monospace labels are live paths (e.g.{' '}
              <code className="text-xs">/topics/pocus/modules/1</code>).
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
