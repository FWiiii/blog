import 'server-only'
import fs from 'node:fs'
import path from 'node:path'

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  tags: string[]
}

const postsDirectory = path.join(process.cwd(), 'content', 'posts')
const supportedExtensions = ['.md', '.mdx']

interface FrontmatterResult {
  data: Record<string, string>
  content: string
}

function normalizeNewlines(value: string): string {
  return value.replace(/\r\n/g, '\n')
}

function parseFrontmatter(raw: string): FrontmatterResult {
  const normalized = normalizeNewlines(raw)
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?/)

  if (!match) {
    return { data: {}, content: normalized.trim() }
  }

  const data: Record<string, string> = {}
  const frontmatter = match[1]

  frontmatter.split('\n').forEach((line) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) {
      return
    }

    const separatorIndex = trimmed.indexOf(':')
    if (separatorIndex === -1) {
      return
    }

    const key = trimmed.slice(0, separatorIndex).trim()
    let value = trimmed.slice(separatorIndex + 1).trim()
    value = value.replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1')
    data[key] = value
  })

  const content = normalized.slice(match[0].length).trim()
  return { data, content }
}

function parseTags(value?: string): string[] {
  if (!value) {
    return []
  }

  let normalized = value.trim()
  if (normalized.startsWith('[') && normalized.endsWith(']')) {
    normalized = normalized.slice(1, -1)
  }

  return normalized
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
    .map((tag) => tag.replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1'))
}

function createExcerpt(content: string): string {
  const paragraphs = content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  const firstParagraph = paragraphs[0] ?? ''
  const cleaned = firstParagraph
    .replace(/^#{1,6}\s+/, '')
    .replace(/^>\s+/, '')
    .replace(/\*\*/g, '')
    .trim()

  return cleaned.length > 140 ? `${cleaned.slice(0, 140)}…` : cleaned
}

function estimateReadTime(content: string): string {
  const plain = content.replace(/\s+/g, '')
  const charCount = plain.length
  const minutes = Math.max(1, Math.round(charCount / 500))
  return `${minutes} 分钟`
}

function getPostFilePath(slug: string): string | null {
  for (const extension of supportedExtensions) {
    const fullPath = path.join(postsDirectory, `${slug}${extension}`)
    if (fs.existsSync(fullPath)) {
      return fullPath
    }
  }
  return null
}

function toSafeTime(value: string): number {
  const time = new Date(value).getTime()
  return Number.isNaN(time) ? 0 : time
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return []
  }

  const files = fs.readdirSync(postsDirectory)
  const posts = files
    .filter((file) =>
      supportedExtensions.includes(path.extname(file).toLowerCase())
    )
    .map((file) => path.basename(file, path.extname(file)))
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is BlogPost => Boolean(post))

  return posts.sort((a, b) => toSafeTime(b.date) - toSafeTime(a.date))
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const filePath = getPostFilePath(slug)
  if (!filePath) {
    return undefined
  }

  const fileContents = fs.readFileSync(filePath, 'utf8')
  const { data, content } = parseFrontmatter(fileContents)

  const title = data.title ?? slug
  const date = data.date ?? ''
  const readTime = data.readTime ?? estimateReadTime(content)
  const tags = parseTags(data.tags)
  const excerpt = data.excerpt ?? createExcerpt(content)

  return {
    slug,
    title,
    excerpt,
    content,
    date,
    readTime,
    tags,
  }
}

export function getAllTags(): string[] {
  const tags = new Set<string>()
  getAllPosts().forEach((post) => post.tags.forEach((tag) => tags.add(tag)))
  return Array.from(tags)
}
