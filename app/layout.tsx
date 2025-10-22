import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Content Curator - Swipe to Discover',
  description: 'AI-powered content discovery with Tinder-style swiping',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
