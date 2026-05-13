import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yuda Hasibuan — AI Engineer & Full Stack Developer",
  description:
    "Personal portfolio of Yuda Hasibuan. Informatika student, AI Engineer, and Full Stack Developer building intelligent digital experiences.",
  keywords: [
    "Yuda Hasibuan",
    "portfolio",
    "AI Engineer",
    "Full Stack Developer",
    "Informatika",
    "Next.js",
  ],
  authors: [{ name: "Yuda Hasibuan" }],
  openGraph: {
    title: "Yuda Hasibuan — AI Engineer & Full Stack Developer",
    description:
      "Personal portfolio of Yuda Hasibuan. Informatika student, AI Engineer, and Full Stack Developer.",
    type: "website",
  },
};

import AiChat from "@/components/AiChat";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col noise-overlay">
        {children}
        <AiChat />
      </body>
    </html>
  );
}
