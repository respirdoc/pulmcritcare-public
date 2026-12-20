import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { siteConfig } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-violet-25">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo size="lg" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
              {siteConfig.footerSummary}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/topics" className="text-gray-600 hover:text-primary-600">
                  Clinical Topics
                </Link>
              </li>
              <li>
                <Link to="/topics/simulators" className="text-gray-600 hover:text-primary-600">
                  Simulators
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-gray-600 hover:text-primary-600">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/reading-list" className="text-gray-600 hover:text-primary-600">
                  Reading List
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-600 hover:text-primary-600">
                  Updates
                </Link>
              </li>
              <li>
                <Link to="/topics/history-and-medicine" className="text-gray-600 hover:text-primary-600">
                  History
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-primary-600">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/site-map" className="text-gray-600 hover:text-primary-600">
                  Site Map
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Contact
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-gray-600">
              Spotted an error or want a topic covered? Use the contact form — resident feedback
              shapes what gets built next.
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <Link
                to="/contact"
                className="inline-flex text-sm font-semibold text-primary-600 transition hover:text-primary-700"
              >
                Go to contact form
              </Link>
              <a
                href="https://x.com/respirdoc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-primary-600"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                @respirdoc on X
              </a>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-gray-200 pt-8 text-sm leading-relaxed text-gray-500">
          {siteConfig.disclaimer}
        </p>
        <div className="mt-6 flex flex-col gap-3 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.copyright}</p>
          <Link
            to="/admin/login"
            className="text-gray-400 transition hover:text-primary-600"
          >
            Admin login
          </Link>
        </div>
      </div>
    </footer>
  )
}