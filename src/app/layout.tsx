import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Arslan — Full-Stack Web & AI Integration Developer",
  description:
    "Freelance Full-Stack Web Developer and AI Integration Developer building modern business websites, scalable React & Next.js web applications, and practical AI automation solutions.",
  keywords: [
    "Muhammad Arslan",
    "Freelance Full-Stack Web Developer",
    "AI Integration Developer",
    "Next.js Developer",
    "React Developer",
    "n8n Automation",
    "Lahore Pakistan",
  ],
  authors: [{ name: "Muhammad Arslan", url: "https://github.com/arslan243" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Muhammad Arslan — Full-Stack Web & AI Integration Developer",
    description:
      "Modern business websites, scalable web applications, and practical AI integration built with React, Next.js, Node.js, and automation workflows.",
    siteName: "ARSLAN.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Arslan — Full-Stack Web & AI Integration Developer",
    description:
      "Modern business websites, scalable web applications, and practical AI integration for international clients and growing businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#09090B] text-[#F4F4F5] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
