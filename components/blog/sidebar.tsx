'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navigation = [
  { name: '关于', href: '/' },
  { name: '文章', href: '/posts' },
  { name: '项目', href: '/projects' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-full lg:w-48 lg:flex-shrink-0">
      <nav className="flex lg:flex-col gap-6 lg:gap-4 lg:sticky lg:top-12">
        {navigation.map((item) => {
          const isActive = 
            item.href === '/' 
              ? pathname === '/'
              : pathname.startsWith(item.href)
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'text-base lg:text-lg transition-colors',
                isActive 
                  ? 'text-foreground font-medium' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {item.name}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
