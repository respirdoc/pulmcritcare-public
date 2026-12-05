import { useState, type FormEvent } from 'react'
import { CheckCircle2, MessageSquare } from 'lucide-react'
import {
  getContactTopicLabel,
  isContactFormAvailable,
  submitContactForm,
  type ContactTopic,
} from '../lib/contact'

const topicOptions: { value: ContactTopic; label: string; description: string }[] = [
  {
    value: 'question',
    label: 'Question',
    description: 'Ask about a topic, resource, or how to use the site.',
  },
  {
    value: 'issue',
    label: 'Issue',
    description: 'Report a broken link, typo, or technical problem.',
  },
  {
    value: 'content-suggestion',
    label: 'Content suggestion',
    description: 'Recommend a new article, topic, or reading list addition.',
  },
]

const emptyForm = {
  name: '',
  email: '',
  topic: 'question' as ContactTopic,
  message: '',
}

export function ContactPage() {
  const [form, setForm] = useState(emptyForm)
  const [honeypot, setHoneypot] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [submittedTopic, setSubmittedTopic] = useState<ContactTopic>('question')
  const configured = isContactFormAvailable()

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (honeypot) {
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      await submitContactForm(form)
      setSubmittedTopic(form.topic)
      setSubmitted(true)
      setForm(emptyForm)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send your message.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="bg-gradient-to-b from-violet-25 to-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary-600">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-gray-900">Get in touch</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            Have a question, found an issue, or want to suggest new content? Send a message and
            it will go straight to the PulmCritCare team.
          </p>
        </div>

        {!configured && (
          <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            The contact form is temporarily unavailable. Please check back soon.
          </div>
        )}

        {submitted ? (
          <div className="mt-10 rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-semibold text-gray-900">Message sent</h2>
            <p className="mt-3 text-gray-600">
              Thanks for reaching out. Your {getContactTopicLabel(submittedTopic).toLowerCase()} has
              been received and we will get back to you as soon as we can.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary-700 ring-1 ring-primary-200 transition hover:bg-primary-25"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
          >
            <div className="flex items-start gap-4 rounded-2xl bg-primary-25/70 p-4">
              <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
              <p className="text-sm leading-relaxed text-gray-600">
                Use this form for questions about the site, reporting issues, or suggesting new
                clinical topics and reading list material.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm((current) => ({ ...current, name: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((current) => ({ ...current, email: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
                />
              </div>
            </div>

            <fieldset>
              <legend className="mb-3 text-sm font-medium text-gray-700">What is this about?</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {topicOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-2xl border p-4 transition ${
                      form.topic === option.value
                        ? 'border-primary-300 bg-primary-25 ring-2 ring-primary-200'
                        : 'border-gray-200 hover:border-primary-200 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="topic"
                      value={option.value}
                      checked={form.topic === option.value}
                      onChange={() => setForm((current) => ({ ...current, topic: option.value }))}
                      className="sr-only"
                    />
                    <span className="block text-sm font-semibold text-gray-900">{option.label}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-gray-600">
                      {option.description}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm((current) => ({ ...current, message: e.target.value }))}
                placeholder="Tell us what you need help with or what you would like to see added."
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
              />
            </div>

            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              autoComplete="off"
              tabIndex={-1}
              aria-hidden="true"
              className="hidden"
            />

            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || !configured}
              className="w-full rounded-full bg-primary-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {submitting ? 'Sending...' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}