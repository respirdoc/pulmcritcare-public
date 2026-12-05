export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          display_name: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          display_name?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          display_name?: string | null
          created_at?: string
        }
      }
      blog_posts: {
        Row: {
          id: string
          title: string
          slug: string
          excerpt: string | null
          content: string
          cover_image_url: string | null
          tags: string[]
          published: boolean
          author_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          excerpt?: string | null
          content: string
          cover_image_url?: string | null
          tags?: string[]
          published?: boolean
          author_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          excerpt?: string | null
          content?: string
          cover_image_url?: string | null
          tags?: string[]
          published?: boolean
          author_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      blog_attachments: {
        Row: {
          id: string
          post_id: string
          file_name: string
          file_url: string
          file_size: number | null
          mime_type: string | null
          created_at: string
        }
        Insert: {
          id?: string
          post_id: string
          file_name: string
          file_url: string
          file_size?: number | null
          mime_type?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          post_id?: string
          file_name?: string
          file_url?: string
          file_size?: number | null
          mime_type?: string | null
          created_at?: string
        }
      }
      contact_submissions: {
        Row: {
          id: string
          name: string
          email: string
          topic: string
          message: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          topic: string
          message: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          topic?: string
          message?: string
          created_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
  }
}

export type BlogPost = Database['public']['Tables']['blog_posts']['Row']
export type BlogAttachment = Database['public']['Tables']['blog_attachments']['Row']
export type ContactSubmission = Database['public']['Tables']['contact_submissions']['Row']
export type Profile = Database['public']['Tables']['profiles']['Row']

export type BlogPostWithAuthor = BlogPost & {
  profiles: Pick<Profile, 'display_name' | 'email'> | null
  blog_attachments: BlogAttachment[]
}