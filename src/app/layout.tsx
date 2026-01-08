// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Dylan Flaum – Portfolio',
  description: 'Continuous-scrolling portfolio with animations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen antialiased`}>
        {children}
        
        {/* Botpress Embed Code */}
        <script src="https://cdn.botpress.cloud/webchat/v3.5/inject.js"></script>
        <script src="https://files.bpcontent.cloud/2026/01/06/23/20260106230723-TAD4VZK3.js" defer></script>
      </body>
    </html>
  )
}
