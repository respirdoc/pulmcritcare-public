import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { historyTopicSlug } from '../data/history-of-medicine'
import { Logo } from './Logo'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/topics', label: 'Topics', end: true },
  { to: '/topics/simulators', label: 'Simulators', end: false },
  {
    to: `/topics/${historyTopicSlug}`,
    label: 'History and Medicine',
    end: false,
  },
  { to: '/reading-list', label: 'Reading List', end: true },
  { to: '/resources', label: 'Resources', end: true },
  { to: '/blog', label: 'Updates', end: true },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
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
                `rounded-full px-4 py-2 text-sm font-medium transition ${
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
          type="button"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-50 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-gray-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-medium ${
                    isActive ? 'bg-primary-25 text-primary-700' : 'text-gray-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}