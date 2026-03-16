import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "David Su – Portfolio",
  description:
    "Personal portfolio for David Su – projects, experience, and contact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-zinc-800/60 bg-black/60 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
              <a href="/" className="text-sm font-semibold tracking-tight">
                david.su
              </a>
              <nav className="flex items-center gap-6 text-sm text-zinc-400">
                <a href="/projects" className="hover:text-white transition-colors">
                  Projects
                </a>
                <a href="/about" className="hover:text-white transition-colors">
                  About
                </a>
                <a href="/contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </nav>
            </div>
          </header>
          <main className="mx-auto flex w-full max-w-5xl flex-1 px-6 py-10">
            {children}
          </main>
          <footer className="border-t border-zinc-800/60 bg-black/60">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-xs text-zinc-500">
              <span>© {new Date().getFullYear()} David Su</span>
              <span>Built with Next.js, R3F & Framer Motion</span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
