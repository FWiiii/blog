import React from "react"
import type { Metadata } from 'next'
import { Source_Serif_4, Inter } from 'next/font/google'

import './globals.css'

const sourceSerif = Source_Serif_4({ 
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '墨迹 - 个人博客',
  description: '记录生活、分享思考、探索技术的个人空间',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className={`${sourceSerif.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">{children}</body>
    </html>
  )
}
