import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { Manrope } from "next/font/google"
import { LanguageProvider } from "@/contexts/language-context"
import { ThemeProvider } from "@/contexts/theme-context"
import { NotificationsProvider } from "@/contexts/notifications-context"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "System Zarządzania Instalacjami",
  description: "Profesjonalny system zarządzania instalacjami z monitoringiem w czasie rzeczywistym i analityką",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pl" className={`${geist.variable} ${manrope.variable} antialiased`}>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <NotificationsProvider>{children}</NotificationsProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
