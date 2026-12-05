import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import ClientLayout from "./ClientLayout"
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Banknote Collection Manager",
  description: "Manage your banknote collection with ease",
  applicationName: "Banknote Collection Manager",
  appleWebApp: { capable: true, title: "Banknote Manager", statusBarStyle: "default" },
  icons: { apple: "/icons/mca-apple-touch.png" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f172a",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.webmanifest" crossOrigin="use-credentials" />
      </head>
      <body className={inter.className}>
        <ServiceWorkerRegistration />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
