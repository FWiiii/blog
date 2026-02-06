import { BlogLayout } from '@/components/blog/blog-layout'
import { PostCard } from '@/components/blog/post-card'
import { getAllPosts } from '@/lib/blog-data'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '文章 - 墨迹',
  description: '我的文章和随笔',
}

export default function PostsPage() {
  const posts = getAllPosts()

  return (
    <BlogLayout>
      <main className="space-y-10">
        <header className="space-y-3">
          <h1 className="text-3xl font-serif font-semibold text-foreground">
            文章
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            关于设计、技术和生活的思考与记录
          </p>
        </header>

        <div className="space-y-10">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </main>
    </BlogLayout>
  )
}
