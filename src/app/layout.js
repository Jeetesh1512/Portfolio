import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Jeetesh Abrol',
  description: 'Portfolio of Jeetesh Abrol - Full Stack Developer specializing in React, Next.js, Node.js, Express.js, and PostgreSQL',
  keywords: 'Jeetesh Abrol, Full Stack Developer, React, Next.js, Node.js, Express.js, PostgreSQL, Portfolio',
  author: 'Jeetesh Abrol',
  icons: {
    icon: '/batman.webp'
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}