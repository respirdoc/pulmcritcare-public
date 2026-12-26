import { useEffect, useRef, useState, type ReactNode } from 'react'

type FadeEdges = {
  left: boolean
  right: boolean
}

function readEdges(element: HTMLElement): FadeEdges {
  const maxScroll = element.scrollWidth - element.clientWidth
  if (maxScroll <= 2) return { left: false, right: false }

  return {
    left: element.scrollLeft > 2,
    right: element.scrollLeft < maxScroll - 2,
  }
}

export function ScrollFade({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState<FadeEdges>({ left: false, right: false })

  useEffect(() => {
    const element = scrollerRef.current
    if (!element) return

    const update = () => setEdges(readEdges(element))
    update()

    element.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(element)
    if (element.firstElementChild) observer.observe(element.firstElementChild)

    return () => {
      element.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="scroll-fade-wrap">
      <div
        ref={scrollerRef}
        className={`scroll-fade ${className}`.trim()}
        data-fade-left={edges.left ? 'true' : 'false'}
        data-fade-right={edges.right ? 'true' : 'false'}
      >
        {children}
      </div>
      {edges.left ? <div className="scroll-fade-edge scroll-fade-edge-left" aria-hidden="true" /> : null}
      {edges.right ? (
        <div className="scroll-fade-edge scroll-fade-edge-right" aria-hidden="true" />
      ) : null}
    </div>
  )
}
