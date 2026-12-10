import type { Block, ListItem } from '@/content/design-patterns'
import { cn } from '@/lib/utils'

function OrderedList({
  items,
  start,
  nested = false,
}: {
  items: ListItem[]
  start?: number
  nested?: boolean
}) {
  return (
    <ol
      start={start}
      className={cn(
        'pl-8',
        nested ? 'mt-3.5 list-[lower-alpha]' : 'mt-8 list-decimal',
      )}
    >
      {items.map((item) => (
        <li key={item.text} className="mt-3.5 pl-1 first:mt-0">
          {item.text}
          {item.children && <OrderedList items={item.children} nested />}
        </li>
      ))}
    </ol>
  )
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="font-serif text-lg leading-8 text-[#242424] sm:text-xl">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2
                key={i}
                className="mt-12 font-sans text-2xl leading-8 font-bold tracking-tight"
              >
                {block.text}
              </h2>
            )
          case 'paragraph':
            return (
              <p key={i} className={i === 0 ? undefined : 'mt-8'}>
                {block.text}
              </p>
            )
          case 'ordered-list':
            return <OrderedList key={i} items={block.items} start={block.start} />
          case 'source':
            return (
              <p key={i} className="mt-8">
                {block.label}
                <a
                  href={block.href}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all underline underline-offset-4"
                >
                  {block.href}
                </a>
              </p>
            )
        }
      })}
    </div>
  )
}
