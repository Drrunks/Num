import type React from "react"
import type { Metadata } from "next"
import { Anton, Poppins } from "next/font/google"
import "./globals.css"

const anton = Anton({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
  weight: "400",
})

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "FVB – La créativité sans limite | Graphisme, Vidéo, Web",
  description:
    "Graphisme, vidéo, web et communication digitale : nous transformons vos idées en succès. Découvrez les services créatifs de FVB.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${anton.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
