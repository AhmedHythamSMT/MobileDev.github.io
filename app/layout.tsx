import type { Metadata, Viewport } from "next"
import { Archivo, Quicksand } from "next/font/google"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800", "900"],
  display: "swap",
})

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ahmed Hytham | Flutter Developer",
  description:
    "Portfolio of Ahmed Hytham, a Flutter developer with proven experience building scalable, cross-platform mobile applications with clean architecture.",
  keywords: ["Ahmed Hytham", "Flutter", "Dart", "Mobile Developer", "Cross-Platform", "Firebase", "BLoC"],
  openGraph: {
    title: "Ahmed Hytham | Flutter Developer",
    description: "Building scalable cross-platform mobile applications.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#262322",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${archivo.variable} ${quicksand.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
