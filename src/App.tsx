import { Article } from '@/components/blog/Article'
import { SiteHeader } from '@/components/blog/SiteHeader'
import { article } from '@/content/design-patterns'

function App() {
  return (
    <div className="min-h-svh bg-white">
      <SiteHeader author={article.author} avatar={article.avatar} />
      <Article article={article} />
    </div>
  )
}

export default App
