import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { readingTime, type Article as ArticleData } from '@/content/design-patterns'
import { ActionBar } from './ActionBar'
import { AuthorAvatar } from './AuthorAvatar'
import { ArticleBody } from './ArticleBody'
import { AuthorBar } from './AuthorBar'

export function Article({ article }: { article: ArticleData }) {
  const [claps, setClaps] = useState(0)
  const clap = () => setClaps((c) => c + 1)

  return (
    <main className="mx-auto max-w-[728px] px-6 pt-10 pb-24 sm:pt-14">
      <article>
        <h1 className="text-[32px] leading-10 font-bold tracking-tight text-[#242424] sm:text-[42px] sm:leading-[52px]">
          {article.title}
        </h1>
        <AuthorBar
          author={article.author}
          avatar={article.avatar}
          date={article.date}
          minutes={readingTime(article)}
        />
        <ActionBar claps={claps} onClap={clap} className="mt-8 mb-10" />
        <ArticleBody blocks={article.blocks} />
        <ActionBar claps={claps} onClap={clap} className="mt-12" />
      </article>

      <section className="mt-12 flex items-end justify-between gap-4">
        <div>
          <AuthorAvatar
            author={article.author}
            src={article.avatar}
            className="size-16"
            fallbackClassName="text-2xl"
          />
          <h2 className="mt-4 text-2xl font-medium tracking-tight text-[#242424]">
            Written by {article.author}
          </h2>
        </div>
        <Button className="h-9 rounded-full bg-[#242424] px-4 text-white hover:bg-black">
          Follow
        </Button>
      </section>
    </main>
  )
}
