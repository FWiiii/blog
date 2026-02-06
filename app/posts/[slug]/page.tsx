import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BlogLayout } from '@/components/blog/blog-layout'
import { getAllPosts, getPostBySlug } from '@/lib/blog-data'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  
  if (!post) {
    return { title: '文章未找到' }
  }

  return {
    title: `${post.title} - 墨迹`,
    description: post.excerpt,
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return (
    <BlogLayout>
      <article className="space-y-8">
        <header className="space-y-4">
          <Link 
            href="/posts"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            返回文章
          </Link>
          
          <div className="space-y-3">
            <h1 className="text-3xl lg:text-4xl font-serif font-semibold text-foreground leading-tight">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="text-border">·</span>
              <span>{post.readTime}</span>
            </div>

            <div className="flex gap-2">
              {post.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="text-sm text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <div className="prose prose-gray max-w-none">
          <div className="text-foreground/90 leading-relaxed space-y-6">
            {post.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-xl font-serif font-semibold text-foreground mt-10 mb-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                )
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-lg font-medium text-foreground mt-8 mb-3">
                    {paragraph.replace('### ', '')}
                  </h3>
                )
              }
              if (paragraph.startsWith('> ')) {
                return (
                  <blockquote key={index} className="border-l-2 border-border pl-4 italic text-muted-foreground my-6">
                    {paragraph.split('\n').map((line, i) => (
                      <p key={i}>{line.replace('> ', '')}</p>
                    ))}
                  </blockquote>
                )
              }
              if (paragraph.startsWith('**') && paragraph.includes('**')) {
                return (
                  <p key={index} className="font-medium text-foreground">
                    {paragraph.replace(/\*\*/g, '')}
                  </p>
                )
              }
              if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                const isOrdered = paragraph.startsWith('1. ')
                const items = paragraph.split('\n').map(item => 
                  item.replace(/^\d+\.\s|^-\s/, '').replace(/\*\*/g, '')
                )
                return isOrdered ? (
                  <ol key={index} className="list-decimal list-inside space-y-2 text-foreground/90">
                    {items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <ul key={index} className="list-disc list-inside space-y-2 text-foreground/90">
                    {items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )
              }
              return (
                <p key={index} className="text-foreground/90">
                  {paragraph}
                </p>
              )
            })}
          </div>
        </div>
      </article>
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
