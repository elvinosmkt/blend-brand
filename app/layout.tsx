import type { Metadata } from 'next'
import { Syne, DM_Sans, DM_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar/Navbar'

const syne = Syne({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--bb-font-display' })
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '700'], variable: '--bb-font-body' })
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--bb-font-mono' })

export const metadata: Metadata = {
  title: 'Blend — Brandbook',
  description: 'Tecnologia que gera resultado. Visão de empresário. Execução de engenharia.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
