import { X } from 'lucide-react'
import { useEffect } from 'react'
import { type Lang, type PostItem, siteData } from '../data/siteData'

interface ArticleModalProps {
  post: PostItem | null
  lang: Lang
  onClose: () => void
}

export function ArticleModal({ post, lang, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!post) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [post, onClose])

  if (!post) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-article-title"
      onClick={onClose}
    >
      <article className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="post-meta-line">
              <span className="post-date">{post.date}</span>
              <span className="post-kind">{siteData.ui.kindLabel[post.kind][lang]}</span>
              <span className="post-readtime">{post.readingTime[lang]}</span>
            </div>
            <h3 id="modal-article-title" className="modal-title">
              {post.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={siteData.ui.close[lang]}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {post.body[lang].map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  )
}
