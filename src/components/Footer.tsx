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
              Dedicated to critical care and pulmonary medicine education for healthcare
              professionals.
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
                <Link to="/resources" className="text-gray-600 hover:text-primary-600">
                  External Resources
                </Link>
              </li>
              <li>
                <Link to="/reading-list" className="text-gray-600 hover:text-primary-600">
                  Resident Reading List
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-600 hover:text-primary-600">
                  Updates &amp; Blog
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
              Questions, issues, or content suggestions? Use the contact form and we will get back
              to you.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex text-sm font-semibold text-primary-600 transition hover:text-primary-700"
            >
              Go to contact form
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-gray-200 pt-8 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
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