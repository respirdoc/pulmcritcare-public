import { Link } from 'react-router-dom'
import {
  CLICKABLE_CARD_BODY_CLASS,
  CLICKABLE_CARD_CLASS,
  CLICKABLE_CARD_TITLE_CLASS,
} from '../lib/clickable-card'
import type { HistoryArticle } from '../data/history-of-medicine'
import {
  formatHistoryArticleDate,
  historyTopicSlug,
} from '../data/history-of-medicine'

export function HistoryArticleCard({ article }: { article: HistoryArticle }) {
  return (
    <Link
      to={`/topics/${historyTopicSlug}/${article.slug}`}
      className={CLICKABLE_CARD_CLASS}
    >
      <time dateTime={article.publishedAt} className="text-sm text-gray-500">
        {formatHistoryArticleDate(article.publishedAt)}
      </time>
      <h3 className={`mt-2 ${CLICKABLE_CARD_TITLE_CLASS}`}>{article.title}</h3>
      <p className={CLICKABLE_CARD_BODY_CLASS}>{article.description}</p>
    </Link>
  )
}
