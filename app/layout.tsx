import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Luxe Beauty | Professional Beauty Services",
  description:
    "Premium beauty salon and parlour services. Experience luxury beauty treatments with our expert professionals. Book your appointment today.",
  keywords: "beauty salon, hair salon, spa, beauty services, skincare",
  generator: "it sanjaal",
  openGraph: {
    title: "Luxe Beauty | Professional Beauty Services",
    description: "Premium beauty salon services. Transform your look with our expert beauty professionals.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxe Beauty | Professional Beauty Services",
    description: "Premium beauty salon services",
  },
  icons: {
    icon: [
      {
        url: "",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/favicon.ico",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#c09a8f",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#c09a8f" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#8b5a6b" media="(prefers-color-scheme: dark)" />
      </head>
      <body className={`font-sans antialiased pattern-diagonal`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
