import type { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { splitTeachingSelfAssessment } from '../lib/teaching-self-assessment'
import { ReadingArticleQuestions } from './ReadingArticleQuestions'
import { ScrollFade } from './ScrollFade'

function getNodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getNodeText).join('')
  if (node && typeof node === 'object' && 'props' in node) {
    return getNodeText((node as { props: { children?: ReactNode } }).props.children)
  }
  return ''
}

function resolvePublicSrc(src: string | undefined): string | undefined {
  if (!src) return src
  // Absolute site paths need the Vite base (e.g. "/" or "/pulmcritcare/")
  if (src.startsWith('/') && !src.startsWith('//')) {
    const base = import.meta.env.BASE_URL || '/'
    const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base
    return `${normalizedBase}${src}`
  }
  return src
}

function MarkdownBody({ content }: { content: string }) {
  return (
    <div className="prose-medical">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: ({ src, alt }) => (
            <figure className="figure-block">
              <img
                src={resolvePublicSrc(src)}
                alt={alt ?? ''}
                loading="lazy"
                decoding="async"
              />
              {alt ? <figcaption className="image-caption">{alt}</figcaption> : null}
            </figure>
          ),
          table: ({ children }) => (
            <ScrollFade className="table-scroll">
              <table>{children}</table>
            </ScrollFade>
          ),
          p: ({ children }) => {
            const text = getNodeText(children).trim()
            if (text.startsWith('Source:')) {
              return <p className="figure-source">{children}</p>
            }
            return <p>{children}</p>
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export function MarkdownContent({
  content,
  omitSelfAssessment = false,
}: {
  content: string
  omitSelfAssessment?: boolean
}) {
  const selfAssessment = splitTeachingSelfAssessment(content)
  if (!selfAssessment) return <MarkdownBody content={content} />

  if (omitSelfAssessment) {
    const rest = [selfAssessment.before, selfAssessment.after].filter(Boolean).join('\n\n')
    return rest ? <MarkdownBody content={rest} /> : null
  }

  return (
    <>
      {selfAssessment.before ? <MarkdownBody content={selfAssessment.before} /> : null}
      <div className="prose-medical">
        <h2 id="self-assessment">Self-assessment</h2>
      </div>
      <ReadingArticleQuestions questions={selfAssessment.questions} />
      {selfAssessment.after ? <MarkdownBody content={selfAssessment.after} /> : null}
    </>
  )
}