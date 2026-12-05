import { getStaticPostBySlug, getStaticPublishedPosts } from '../data/site-blog-posts'
import { aiPracticePosts, getAiPracticePostBySlug } from '../data/ai-practice-posts'
import { aiOversightPosts } from '../data/ai-oversight-posts'
import { aiPearlsPosts } from '../data/ai-pearls-posts'
import { supabase, isSupabaseConfigured } from './supabase'
import type {
  BlogAttachment,
  BlogPost,
  BlogPostWithAuthor,
  Database,
  Profile,
} from '../types/database'

function staticPosts(): BlogPostWithAuthor[] {
  return [
    ...getStaticPublishedPosts(),
    ...aiPracticePosts.filter((post) => post.published),
    ...aiOversightPosts.filter((post) => post.published),
    ...aiPearlsPosts.filter((post) => post.published),
  ]
}

function staticPostBySlug(slug: string): BlogPostWithAuthor | null {
  return (
    getStaticPostBySlug(slug) ??
    getAiPracticePostBySlug(slug) ??
    aiOversightPosts.find((post) => post.slug === slug && post.published) ??
    aiPearlsPosts.find((post) => post.slug === slug && post.published) ??
    null
  )
}

function mergePublishedPosts(cmsPosts: BlogPostWithAuthor[]): BlogPostWithAuthor[] {
  const bySlug = new Map<string, BlogPostWithAuthor>()

  // CMS posts win on slug collision so admin can replace a static announcement later.
  for (const post of staticPosts()) {
    bySlug.set(post.slug, post)
  }
  for (const post of cmsPosts) {
    bySlug.set(post.slug, post)
  }

  return [...bySlug.values()].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  )
}

type BlogPostInsert = Database['public']['Tables']['blog_posts']['Insert']
type BlogPostUpdate = Database['public']['Tables']['blog_posts']['Update']
type AttachmentInsert = Database['public']['Tables']['blog_attachments']['Insert']

const postSelect = '*, blog_attachments(*)'

type PostRow = BlogPost & { blog_attachments: BlogAttachment[] | null }

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function attachAuthors(posts: PostRow[]): Promise<BlogPostWithAuthor[]> {
  if (!supabase || posts.length === 0) {
    return posts.map((post) => ({
      ...post,
      profiles: null,
      blog_attachments: post.blog_attachments ?? [],
    }))
  }

  const authorIds = [...new Set(posts.map((post) => post.author_id))]
  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('id, display_name, email')
    .in('id', authorIds)

  if (error) throw error

  const profileMap = new Map(
    ((profiles ?? []) as Pick<Profile, 'id' | 'display_name' | 'email'>[]).map((profile) => [
      profile.id,
      profile,
    ]),
  )

  return posts.map((post) => ({
    ...post,
    profiles: profileMap.get(post.author_id) ?? null,
    blog_attachments: post.blog_attachments ?? [],
  }))
}

async function fetchPostRows(
  client: NonNullable<typeof supabase>,
  fetcher: (
    db: NonNullable<typeof supabase>,
  ) => Promise<{ data: PostRow[] | PostRow | null; error: Error | null }>,
): Promise<BlogPostWithAuthor | BlogPostWithAuthor[] | null> {
  const { data, error } = await fetcher(client)
  if (error) throw error

  if (!data) return null
  if (Array.isArray(data)) return attachAuthors(data)
  const [post] = await attachAuthors([data])
  return post
}

export async function ensureAuthorProfile(user: {
  id: string
  email?: string | null
}): Promise<void> {
  if (!supabase || !user.email) return

  const profile = {
    id: user.id,
    email: user.email,
    display_name: user.email.split('@')[0],
  }

  const { data: existing } = await supabase
    .from('profiles')
    .select('id')
    .eq('id', user.id)
    .maybeSingle()

  if (existing) {
    await supabase.from('profiles').update(profile as never).eq('id', user.id)
    return
  }

  const { error } = await supabase.from('profiles').insert(profile as never)
  if (error) {
    return
  }
}

export function getSupabaseErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'object' && error && 'message' in error) {
    const message = (error as { message?: unknown }).message
    if (typeof message === 'string' && message.length > 0) return message
  }
  return fallback
}

export async function fetchPublishedPosts(): Promise<BlogPostWithAuthor[]> {
  if (!isSupabaseConfigured || !supabase) {
    return mergePublishedPosts([])
  }

  try {
    const result = await fetchPostRows(supabase, async (db) => {
      const response = await db
        .from('blog_posts')
        .select(postSelect)
        .eq('published', true)
        .order('created_at', { ascending: false })

      return {
        data: (response.data ?? []) as PostRow[],
        error: response.error,
      }
    })

    return mergePublishedPosts((result ?? []) as BlogPostWithAuthor[])
  } catch {
    return mergePublishedPosts([])
  }
}

export async function fetchPostBySlug(slug: string): Promise<BlogPostWithAuthor | null> {
  const staticPost = staticPostBySlug(slug)

  if (!isSupabaseConfigured || !supabase) {
    return staticPost
  }

  try {
    const result = await fetchPostRows(supabase, async (db) => {
      const response = await db
        .from('blog_posts')
        .select(postSelect)
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle()

      return {
        data: response.data as PostRow | null,
        error: response.error,
      }
    })

    return (result as BlogPostWithAuthor | null) ?? staticPost
  } catch {
    return staticPost
  }
}

export async function fetchAllPostsForAdmin(): Promise<BlogPostWithAuthor[]> {
  if (!isSupabaseConfigured || !supabase) return []

  const result = await fetchPostRows(supabase, async (db) => {
    const response = await db
      .from('blog_posts')
      .select(postSelect)
      .order('updated_at', { ascending: false })

    return {
      data: (response.data ?? []) as PostRow[],
      error: response.error,
    }
  })

  return (result ?? []) as BlogPostWithAuthor[]
}

export async function fetchPostById(id: string): Promise<BlogPostWithAuthor | null> {
  if (!isSupabaseConfigured || !supabase) return null

  const result = await fetchPostRows(supabase, async (db) => {
    const response = await db
      .from('blog_posts')
      .select(postSelect)
      .eq('id', id)
      .maybeSingle()

    return {
      data: response.data as PostRow | null,
      error: response.error,
    }
  })

  return result as BlogPostWithAuthor | null
}

export interface PostInput {
  title: string
  slug?: string
  excerpt?: string
  content: string
  cover_image_url?: string
  tags: string[]
  published: boolean
}

export async function createPost(input: PostInput, authorId: string): Promise<BlogPost> {
  if (!supabase) throw new Error('Supabase is not configured')

  const slug = input.slug?.trim() || slugify(input.title)

  const payload: BlogPostInsert = {
    title: input.title,
    slug,
    excerpt: input.excerpt ?? null,
    content: input.content,
    cover_image_url: input.cover_image_url?.trim() || null,
    tags: input.tags,
    published: input.published,
    author_id: authorId,
  }

  const { data, error } = await supabase.from('blog_posts').insert(payload as never).select().single()

  if (error) throw error
  return data
}

export async function updatePost(id: string, input: PostInput): Promise<BlogPost> {
  if (!supabase) throw new Error('Supabase is not configured')

  const slug = input.slug?.trim() || slugify(input.title)

  const payload: BlogPostUpdate = {
    title: input.title,
    slug,
    excerpt: input.excerpt ?? null,
    content: input.content,
    cover_image_url: input.cover_image_url?.trim() || null,
    tags: input.tags,
    published: input.published,
    updated_at: new Date().toISOString(),
  }

  const { data, error } = await supabase.from('blog_posts').update(payload as never).eq('id', id).select().single()

  if (error) throw error
  return data
}

export async function deletePost(id: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured')

  const { error } = await supabase.from('blog_posts').delete().eq('id', id)
  if (error) throw error
}

async function uploadToBlogStorage(postId: string, file: File, prefix: string): Promise<string> {
  if (!supabase) throw new Error('Supabase is not configured')

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const path = `${postId}/${prefix}-${Date.now()}-${safeName}`

  const { error: uploadError } = await supabase.storage.from('blog-attachments').upload(path, file, { upsert: false })

  if (uploadError) throw uploadError

  const { data: { publicUrl } } = supabase.storage.from('blog-attachments').getPublicUrl(path)

  return publicUrl
}

export async function uploadCoverImage(postId: string, file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Cover images must be image files (JPG, PNG, GIF, or WebP).')
  }

  const publicUrl = await uploadToBlogStorage(postId, file, 'cover')

  const { error } = await supabase!.from('blog_posts').update({ cover_image_url: publicUrl } as never).eq('id', postId)

  if (error) throw error
  return publicUrl
}

export async function uploadAttachment(postId: string, file: File): Promise<{ file_url: string; file_name: string }> {
  if (!supabase) throw new Error('Supabase is not configured')

  const publicUrl = await uploadToBlogStorage(postId, file, 'attachment')

  const attachment: AttachmentInsert = {
    post_id: postId,
    file_name: file.name,
    file_url: publicUrl,
    file_size: file.size,
    mime_type: file.type,
  }

  const { error: dbError } = await supabase.from('blog_attachments').insert(attachment as never)

  if (dbError) throw dbError

  return { file_url: publicUrl, file_name: file.name }
}

export async function deleteAttachment(id: string, fileUrl: string): Promise<void> {
  if (!supabase) throw new Error('Supabase is not configured')

  const path = fileUrl.split('/blog-attachments/')[1]
  if (path) {
    await supabase.storage.from('blog-attachments').remove([path])
  }

  const { error } = await supabase.from('blog_attachments').delete().eq('id', id)
  if (error) throw error
}
