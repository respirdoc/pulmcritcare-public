import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Save, Upload } from 'lucide-react'
import {
  createPost,
  deleteAttachment,
  ensureAuthorProfile,
  fetchPostById,
  getSupabaseErrorMessage,
  updatePost,
  uploadAttachment,
  uploadCoverImage,
} from '../../lib/blog'
import {
  formatTagsForInput,
  parseTagsInput,
  suggestedBlogTags,
} from '../../lib/blog-tags'
import { useAuth } from '../../hooks/useAuth'
import type { BlogAttachment } from '../../types/database'

interface FormState {
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image_url: string
  tags: string
  published: boolean
}

const emptyForm: FormState = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  cover_image_url: '',
  tags: '',
  published: false,
}

export function AdminPostEditorPage() {
  const { id } = useParams<{ id: string }>()
  const isEditing = Boolean(id)
  const navigate = useNavigate()
  const { user } = useAuth()

  const [form, setForm] = useState<FormState>(emptyForm)
  const [attachments, setAttachments] = useState<BlogAttachment[]>([])
  const [loading, setLoading] = useState(isEditing)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadingCover, setUploadingCover] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return

    fetchPostById(id)
      .then((post) => {
        if (!post) {
          setError('Post not found')
          return
        }

        setForm({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt ?? '',
          content: post.content,
          cover_image_url: post.cover_image_url ?? '',
          tags: formatTagsForInput(post.tags),
          published: post.published,
        })
        setAttachments(post.blog_attachments ?? [])
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function addSuggestedTag(tag: string) {
    const currentTags = parseTagsInput(form.tags)
    if (currentTags.includes(tag)) return

    const nextTags = [...currentTags, tag]
    updateField('tags', formatTagsForInput(nextTags))
  }

  function buildPostInput() {
    const { tags, ...rest } = form
    return {
      ...rest,
      tags: parseTagsInput(tags),
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!user) return

    setSaving(true)
    setError(null)

    try {
      await ensureAuthorProfile(user)

      const postInput = buildPostInput()

      if (isEditing && id) {
        await updatePost(id, postInput)
        navigate('/admin')
      } else {
        const created = await createPost(postInput, user.id)
        navigate(`/admin/posts/${created.id}/edit`)
      }
    } catch (err) {
      setError(getSupabaseErrorMessage(err, 'Failed to save post'))
    } finally {
      setSaving(false)
    }
  }

  async function handleCoverUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file || !id) return

    setUploadingCover(true)
    setError(null)

    try {
      const publicUrl = await uploadCoverImage(id, file)
      updateField('cover_image_url', publicUrl)
    } catch (err) {
      setError(getSupabaseErrorMessage(err, 'Failed to upload cover image'))
    } finally {
      setUploadingCover(false)
      event.target.value = ''
    }
  }

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file || !id) return

    setUploading(true)
    setError(null)

    try {
      await uploadAttachment(id, file)
      const post = await fetchPostById(id)
      setAttachments(post?.blog_attachments ?? [])
    } catch (err) {
      setError(getSupabaseErrorMessage(err, 'Failed to upload file'))
    } finally {
      setUploading(false)
      event.target.value = ''
    }
  }

  async function handleDeleteAttachment(attachment: BlogAttachment) {
    if (!confirm(`Remove ${attachment.file_name}?`)) return

    try {
      await deleteAttachment(attachment.id, attachment.file_url)
      setAttachments((current) => current.filter((item) => item.id !== attachment.id))
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete attachment')
    }
  }

  if (loading) {
    return <div className="py-20 text-center text-gray-500">Loading editor...</div>
  }

  return (
    <section className="bg-surface py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/admin"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to dashboard
        </Link>

        <h1 className="mt-6 text-3xl font-semibold text-gray-900">
          {isEditing ? 'Edit Post' : 'Create Post'}
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Title</label>
            <input
              required
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Slug</label>
            <input
              value={form.slug}
              onChange={(e) => updateField('slug', e.target.value)}
              placeholder="auto-generated-from-title"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Tags (comma-separated)
            </label>
            <input
              value={form.tags}
              onChange={(e) => updateField('tags', e.target.value)}
              placeholder="Critical Care, Literature Review"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
            />
            <p className="mt-2 text-sm text-gray-500">
              The first tag appears next to the date on the blog listing and post page.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestedBlogTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => addSuggestedTag(tag)}
                  className="rounded-full border border-primary-200 bg-primary-25 px-3 py-1 text-xs font-semibold text-primary-700 transition hover:bg-primary-100"
                >
                  + {tag}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Excerpt</label>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={(e) => updateField('excerpt', e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Content (Markdown supported)
            </label>
            <textarea
              required
              rows={14}
              value={form.content}
              onChange={(e) => updateField('content', e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 font-mono text-sm outline-none ring-primary-200 focus:ring-2"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Cover image URL (optional)
            </label>
            <input
              value={form.cover_image_url}
              onChange={(e) => updateField('cover_image_url', e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none ring-primary-200 focus:ring-2"
            />
            {isEditing ? (
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-25">
                  <Upload className="h-4 w-4" />
                  {uploadingCover ? 'Uploading cover...' : 'Upload cover image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleCoverUpload}
                    disabled={uploadingCover}
                  />
                </label>
                {form.cover_image_url && (
                  <img
                    src={form.cover_image_url}
                    alt=""
                    className="h-16 w-28 rounded-lg border border-gray-200 object-cover"
                  />
                )}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-500">
                Save the post first, then you can upload a cover image on the edit screen.
              </p>
            )}
          </div>

          <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => updateField('published', e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-primary-600"
            />
            Publish immediately
          </label>

          {isEditing && (
            <div className="rounded-2xl border border-gray-100 bg-surface p-5">
              <h2 className="text-sm font-semibold text-gray-900">File attachments</h2>
              <p className="mt-1 text-sm text-gray-600">
                Upload PDFs, documents, or other files to attach to this post.
              </p>

              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-25">
                <Upload className="h-4 w-4" />
                {uploading ? 'Uploading...' : 'Upload file'}
                <input
                  type="file"
                  className="hidden"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt,image/*"
                />
              </label>

              {attachments.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {attachments.map((attachment) => (
                    <li
                      key={attachment.id}
                      className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3 text-sm"
                    >
                      <a
                        href={attachment.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700"
                      >
                        {attachment.file_name}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteAttachment(attachment)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {!isEditing && (
            <p className="rounded-xl bg-primary-25 px-4 py-3 text-sm text-primary-800">
              Save the post first, then you can upload PDF attachments on the edit screen.
            </p>
          )}

          {error && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : isEditing ? 'Save changes' : 'Create post'}
          </button>
        </form>
      </div>
    </section>
  )
}