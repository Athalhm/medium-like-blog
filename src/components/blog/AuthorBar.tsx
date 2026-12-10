import { AuthorAvatar } from './AuthorAvatar'

type Props = {
  author: string
  avatar: string
  date: string
  minutes: number
}

export function AuthorBar({ author, avatar, date, minutes }: Props) {
  return (
    <div className="mt-8 flex items-center gap-3 text-sm">
      <AuthorAvatar author={author} src={avatar} className="size-11" fallbackClassName="text-base" />
      <div>
        <div className="flex items-center gap-2">
          <span className="font-medium text-[#242424]">{author}</span>
          <span className="text-[#6B6B6B]">·</span>
          <button type="button" className="font-medium text-[#1A8917] hover:text-[#0F730C]">
            Follow
          </button>
        </div>
        <div className="mt-0.5 text-[#6B6B6B]">
          {minutes} min read · {date}
        </div>
      </div>
    </div>
  )
}
