import type { Metadata } from "next"
import { Bitter, Libre_Franklin, Noto_Sans_Bengali } from "next/font/google"

import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import Link from "next/link"

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
  display: "swap",
})

const libreFranklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-libre-franklin",
  display: "swap",
})

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-noto-sans-bengali",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Bangladesh Railway — Book intercity train tickets",
  description:
    "Book intercity train tickets for journeys across Bangladesh, from the capital to the coast, the tea gardens, and the north.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        bitter.variable,
        libreFranklin.variable,
        notoSansBengali.variable
      )}
    >
      <body>
        <ThemeProvider>
          <Link
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:inline-flex focus:h-11 focus:items-center focus:rounded-md focus:bg-rail-forest focus:px-4 focus:font-ui focus:text-sm focus:font-medium focus:text-rail-cream focus:outline-2 focus:outline-offset-2 focus:outline-rail-cream"
          >
            Skip to content
          </Link>
          <SiteHeader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
