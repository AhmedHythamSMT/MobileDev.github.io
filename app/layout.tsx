import type { Metadata, Viewport } from "next"
import { Space_Grotesk, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Flutter & Mobile Developer | Cross-Platform Engineer",
  description:
    "Portfolio of a Flutter & Mobile Software Engineer crafting high-performance cross-platform mobile experiences with Dart, Firebase, and clean architecture.",
  keywords: ["Flutter", "Dart", "Mobile Developer", "Cross-Platform", "Firebase", "BLoC"],
  openGraph: {
    title: "Flutter & Mobile Developer",
    description: "Crafting high-performance cross-platform mobile experiences.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0e17",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
