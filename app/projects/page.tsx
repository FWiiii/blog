import Link from 'next/link'
import { BlogLayout } from '@/components/blog/blog-layout'
import { ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '项目 - 墨迹',
  description: '我参与的开源项目和作品',
}

interface Project {
  name: string
  description: string
  link: string
  tags: string[]
}

const projects: Project[] = [
  {
    name: 'UI Component Library',
    description: '一套简洁优雅的 React 组件库，专注于可访问性和开发体验。',
    link: 'https://github.com',
    tags: ['React', 'TypeScript', '开源']
  },
  {
    name: 'Design System',
    description: '为团队打造的设计系统，包含设计规范、组件和工具。',
    link: 'https://github.com',
    tags: ['设计', 'Figma', '文档']
  },
  {
    name: 'Blog Theme',
    description: '极简风格的博客主题，注重阅读体验和性能优化。',
    link: 'https://github.com',
    tags: ['Next.js', 'MDX', '主题']
  },
  {
    name: 'CLI Tool',
    description: '命令行工具，用于自动化日常开发工作流程。',
    link: 'https://github.com',
    tags: ['Node.js', 'CLI', '工具']
  },
]

export default function ProjectsPage() {
  return (
    <BlogLayout>
      <main className="space-y-10">
        <header className="space-y-3">
          <h1 className="text-3xl font-serif font-semibold text-foreground">
            项目
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            我参与的一些开源项目和作品
          </p>
        </header>

        <div className="space-y-8">
          {projects.map((project) => (
            <Link
              key={project.name}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <article className="space-y-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                    {project.name}
                  </h2>
                  <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="text-xs px-2 py-0.5 bg-secondary text-secondary-foreground rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </div>
      </main>
    </BlogLayout>
  )
}
