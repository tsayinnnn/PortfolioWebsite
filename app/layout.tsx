import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Charlene Fernandez',
  description: 'Forward Deployed Engineer & Full-Stack Dev',
  icons: {
    icon: '/logo.jpg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
