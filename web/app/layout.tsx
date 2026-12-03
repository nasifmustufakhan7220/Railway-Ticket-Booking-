import type { Metadata } from "next"
import { Bitter, Libre_Franklin, Noto_Sans_Bengali } from "next/font/google"

import "./globals.css"
import { SiteFooter } from "@/components/site/footer/site-footer"
import { SiteHeader } from "@/components/site/header/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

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
          <SiteHeader />
          {children}
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
