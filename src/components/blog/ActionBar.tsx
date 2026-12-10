import { useState } from 'react'
import { Bookmark, CirclePlay, HandHeart, MessageCircle, Share } from 'lucide-react'
import { cn } from '@/lib/utils'

const iconButton =
  'inline-flex items-center gap-1.5 text-[#6B6B6B] transition-colors hover:text-[#242424]'

type Props = {
  claps: number
  onClap: () => void
  className?: string
}

export function ActionBar({ claps, onClap, className }: Props) {
  const [saved, setSaved] = useState(false)

  return (
    <div
      className={cn(
        'flex items-center justify-between border-y border-black/10 px-2 py-3 text-sm',
        className,
      )}
    >
      <div className="flex items-center gap-6">
        <button type="button" onClick={onClap} className={iconButton} aria-label="Clap">
          <HandHeart className="size-5" strokeWidth={1.5} />
          {claps > 0 && <span>{claps}</span>}
        </button>
        <button type="button" className={iconButton} aria-label="Responses">
          <MessageCircle className="size-5" strokeWidth={1.5} />
        </button>
      </div>
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          className={iconButton}
          aria-label={saved ? 'Remove from saved' : 'Save'}
          aria-pressed={saved}
        >
          <Bookmark
            className={cn('size-5', saved && 'fill-[#242424] text-[#242424]')}
            strokeWidth={1.5}
          />
        </button>
        <button type="button" className={iconButton} aria-label="Listen">
          <CirclePlay className="size-5" strokeWidth={1.5} />
        </button>
        <button type="button" className={iconButton} aria-label="Share">
          <Share className="size-5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
