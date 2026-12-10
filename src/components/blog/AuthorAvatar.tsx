import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

type Props = {
  author: string
  src: string
  className?: string
  fallbackClassName?: string
}

export function AuthorAvatar({ author, src, className, fallbackClassName }: Props) {
  return (
    <Avatar className={className}>
      <AvatarImage src={src} alt={author} className="object-[50%_35%]" />
      <AvatarFallback className={cn('bg-[#1A8917] text-white', fallbackClassName)}>
        {author.charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  )
}
