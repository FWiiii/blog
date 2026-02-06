import Link from 'next/link'
import { BlogLayout } from '@/components/blog/blog-layout'
import { getAllPosts } from '@/lib/blog-data'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3)

  return (
    <BlogLayout>
      <main className="space-y-12">
        {/* Hero Section */}
        <section className="space-y-6">
          <h1 className="text-3xl lg:text-4xl font-serif font-semibold text-foreground leading-tight">
            林墨
          </h1>
          
          <div className="space-y-4 text-lg leading-relaxed text-foreground/90">
            <p>
              我是一名设计师和开发者。我的兴趣涵盖了很多领域，包括
              <span className="font-medium">用户体验设计</span>、
              <span className="font-medium">前端开发</span>、
              <span className="font-medium">创意写作</span>
              和<span className="font-medium">极简主义</span>。
            </p>
            
            <p>
              这里是我的个人空间，记录着我对设计、技术和生活的思考。
              我相信好的设计应该是无形的，好的代码应该是简洁的，
              好的生活应该是有意义的。
            </p>
            
            <p className="text-muted-foreground">
              你可以通过我的
              <Link href="/posts" className="underline underline-offset-4 hover:text-foreground transition-colors">文章</Link>
              了解更多，或者在
              <Link href="https://github.com" className="underline underline-offset-4 hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">GitHub</Link>
              、
              <Link href="https://twitter.com" className="underline underline-offset-4 hover:text-foreground transition-colors" target="_blank" rel="noopener noreferrer">Twitter</Link>
              上找到我。
            </p>
          </div>
        </section>

        {/* Recent Posts */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif font-medium text-foreground">最近的文章</h2>
            <Link 
              href="/posts" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
            >
              查看全部
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          
          <div className="space-y-6">
            {recentPosts.map((post) => (
              <Link 
                key={post.slug} 
                href={`/posts/${post.slug}`}
                className="block group"
              >
                <article className="flex flex-col gap-1">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </div>
                  <h3 className="text-lg font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                    {post.title}
                  </h3>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </BlogLayout>
  )
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}
