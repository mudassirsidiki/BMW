import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Anton } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const anton = Anton({ 
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton"
})

export const metadata: Metadata = {
  title: "BMW - The Ultimate Driving Machine",
  description: "Experience luxury and performance with BMW",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased bg-black text-white overflow-x-hidden ${anton.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
