import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DelqoExpress - Premium Delivery Service',
  description: 'World-class delivery service provider supplying professional riders to businesses. Fast, reliable, and trusted by industry leaders.',
  keywords: 'delivery, riders, logistics, fleet management, courier service',
  openGraph: {
    title: 'DelqoExpress - Premium Delivery Service',
    description: 'Professional delivery solutions for businesses',
    url: 'https://delqoexpress.com',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-foreground">
        {children}
      </body>
    </html>
  )
}
