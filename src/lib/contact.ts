import { isSupabaseConfigured, supabase } from './supabase'
import type { Database } from '../types/database'

type ContactSubmissionInsert =
  Database['public']['Tables']['contact_submissions']['Insert']

export type ContactTopic = 'question' | 'issue' | 'content-suggestion'

export interface ContactFormData {
  name: string
  email: string
  topic: ContactTopic
  message: string
}

const topicLabels: Record<ContactTopic, string> = {
  question: 'Question',
  issue: 'Issue',
  'content-suggestion': 'Content suggestion',
}

export function getContactTopicLabel(topic: ContactTopic): string {
  return topicLabels[topic]
}

export function isContactFormAvailable(): boolean {
  return isSupabaseConfigured
}

export async function submitContactForm(data: ContactFormData): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('The contact form is not configured yet. Please try again later.')
  }

  const payload: ContactSubmissionInsert = {
    name: data.name.trim(),
    email: data.email.trim(),
    topic: getContactTopicLabel(data.topic),
    message: data.message.trim(),
  }

  const { error } = await supabase
    .from('contact_submissions')
    .insert(payload as never)

  if (error) {
    throw new Error('Unable to send your message right now. Please try again later.')
  }
}