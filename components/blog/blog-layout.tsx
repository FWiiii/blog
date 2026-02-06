import React from "react"
import { Sidebar } from './sidebar'

interface BlogLayoutProps {
  children: React.ReactNode
}

export function BlogLayout({ children }: BlogLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <Sidebar />
          
          <div className="flex-1 lg:border-l lg:border-border lg:pl-16">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
