import type { Metadata } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { StudyProgressProvider } from "@/components/StudyProgressProvider";
import { ThemeProvider, THEME_INIT_SCRIPT } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Linear-quette — Visual Study Guide for Taller 3 (Dec 10)",
  description:
    "Interactive 6-day (~1h/day) visual study guide for Vector Spaces and Linear Transformations (Linear Algebra, UIB).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-[var(--background)] text-[var(--color-ink)] selection:bg-[var(--primary)] selection:text-[var(--primary-foreground)]">
        <ThemeProvider>
          <StudyProgressProvider>{children}</StudyProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
