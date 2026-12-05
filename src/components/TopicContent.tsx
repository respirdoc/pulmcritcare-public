import { MarkdownContent } from './MarkdownContent'
import type { Topic } from '../data/content'

export function TopicContent({ topic }: { topic: Topic }) {
  return <MarkdownContent content={topic.content} omitSelfAssessment />
}