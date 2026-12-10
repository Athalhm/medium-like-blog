import { Bell, Search, SquarePen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AuthorAvatar } from './AuthorAvatar'

export function SiteHeader({ author, avatar }: { author: string; avatar: string }) {
  return (
    <header className="sticky top-0 z-10 border-b border-black/10 bg-white">
      <div className="flex h-14 items-center justify-between gap-4 px-6">
        <div className="flex min-w-0 items-center gap-4">
          <a
            href="/"
            className="font-serif text-2xl font-bold tracking-tight whitespace-nowrap text-[#242424]"
          >
            Design Pattern Blog
          </a>
          <label className="hidden h-10 items-center gap-2 rounded-full bg-[#F9F9F9] px-4 text-[#6B6B6B] md:flex">
            <Search className="size-5" aria-hidden />
            <input
              type="search"
              placeholder="Search"
              className="w-44 bg-transparent text-sm outline-none placeholder:text-[#6B6B6B]"
            />
          </label>
        </div>
        <div className="flex items-center gap-2 text-[#6B6B6B]">
          <Button
            variant="ghost"
            className="hidden gap-2 text-sm font-normal text-[#6B6B6B] hover:bg-transparent hover:text-[#242424] sm:inline-flex"
          >
            <SquarePen className="size-5" strokeWidth={1.5} />
            Write
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Notifications"
            className="text-[#6B6B6B] hover:bg-transparent hover:text-[#242424]"
          >
            <Bell className="size-5" strokeWidth={1.5} />
          </Button>
          <AuthorAvatar author={author} src={avatar} className="ml-2" />
        </div>
      </div>
    </header>
  )
}
