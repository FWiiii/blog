import Link from 'next/link'
import type { BlogPost } from '@/lib/blog-data'

interface PostCardProps {
  post: BlogPost
}

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="text-border">·</span>
            <span>{post.readTime}</span>
          </div>
          
          <h2 className="text-xl font-serif font-medium text-foreground group-hover:text-muted-foreground transition-colors leading-snug">
            {post.title}
          </h2>
          
          <p className="text-muted-foreground leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
          
          <div className="flex gap-2 mt-1">
            {post.tags.map((tag) => (
              <span 
                key={tag} 
                className="text-xs text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </article>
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
