import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Aeroknots - Power Beyond Imagination | Drone Manufacturer',
  description: 'India\'s Fastest Growing Drone & Anti Drone Manufacturer company of Advanced Unmanned Aerial Vehicles (UAVs) & Anti-UAVs.',
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
