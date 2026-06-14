import type { Metadata } from 'next'
import DiamondHomeArrow from '@/components/layout/DiamondHomeArrow'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tempest - Digital Innovation Studio',
  description: 'Full-spectrum digital innovation studio. High-performance websites, intelligent software, and strategic digital marketing.',
  icons: { icon: '/assets/images/tempest_logo_uploaded.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <DiamondHomeArrow />
      </body>
    </html>
  )
}
