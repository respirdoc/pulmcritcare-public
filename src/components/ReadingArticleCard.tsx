import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { ReadingArticle } from '../data/reading-list'

export function ReadingArticleCard({ article }: { article: ReadingArticle }) {
  return (
    <Link to={`/reading-list/${article.slug}`} className={CLICKABLE_CARD_CLASS}>
      <h3 className={CLICKABLE_CARD_TITLE_CLASS}>{article.title}</h3>
      <p className="mt-2 text-sm text-gray-500">
        {article.authors}, {article.journal} ({article.year})
      </p>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{article.overview}</p>
    </Link>
  )
}
