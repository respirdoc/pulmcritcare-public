import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { historyTopicSlug } from '../data/history-of-medicine'
import { Logo } from './Logo'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/topics', label: 'Topics', end: true },
  { to: '/topics/simulators', label: 'Simulators', end: false },
  { to: '/reading-list', label: 'Reading List', end: true },
  { to: '/resources', label: 'Resources', end: true },
  { to: '/blog', label: 'Updates', end: true },
  {
    to: `/topics/${historyTopicSlug}`,
    label: 'History',
    end: false,
  },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)
  const lockedScrollY = useRef(0)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    if (open) return
    const menu = menuRef.current
    if (menu?.contains(document.activeElement)) {
      toggleRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (media.matches) setOpen(false)
    }

    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open) return

    const html = document.documentElement
    const { body } = document
    const scrollbarGap = window.innerWidth - html.clientWidth
    lockedScrollY.current = window.scrollY

    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
    }

    body.style.position = 'fixed'
    body.style.top = `-${lockedScrollY.current}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    if (scrollbarGap > 0) {
      body.style.paddingRight = `${scrollbarGap}px`
    }

    return () => {
      body.style.position = previous.position
      body.style.top = previous.top
      body.style.left = previous.left
      body.style.right = previous.right
      body.style.width = previous.width
      body.style.paddingRight = previous.paddingRight
      const previousScrollBehavior = html.style.scrollBehavior
      html.style.scrollBehavior = 'auto'
      window.scrollTo(0, lockedScrollY.current)
      html.style.scrollBehavior = previousScrollBehavior
    }
  }, [open])

  return (
    <>
      <div
        className={`mobile-nav-backdrop md:hidden ${open ? 'is-open' : ''}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

      <header className="sticky top-0 z-50 border-b border-primary-100/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="group transition-opacity hover:opacity-90">
            <Logo size="md" showText />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `pressable rounded-full px-4 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-primary-25 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-primary-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={`mobile-nav-toggle pressable rounded-lg p-2 text-gray-600 hover:bg-gray-50 md:hidden ${
              open ? 'is-open' : ''
            }`}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={menuId}
          >
            <span className="mobile-nav-toggle-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        <nav
          ref={menuRef}
          id={menuId}
          className={`mobile-nav md:hidden ${open ? 'is-open' : ''}`}
          aria-hidden={!open}
          inert={!open}
        >
          <div className="flex flex-col gap-1 border-t border-gray-100 bg-white px-4 py-4">
            {navItems.map((item, index) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `mobile-nav-link pressable rounded-lg px-4 py-3 text-sm font-medium ${
                    isActive ? 'bg-primary-25 text-primary-700' : 'text-gray-700'
                  }`
                }
                style={{ '--nav-i': index } as CSSProperties}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
    </>
  )
}
