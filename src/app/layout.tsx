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
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-tea-green/70 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <a href="#home" className="text-sm font-semibold tracking-tight text-baltic">
              david.su
            </a>
            <nav className="flex items-center gap-6 text-sm text-baltic/70">
              <a href="#projects" className="hover:text-baltic transition-colors">
                Projects
              </a>
              <a href="#about" className="hover:text-baltic transition-colors">
                About
              </a>
              <a href="#contact" className="hover:text-baltic transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-tea-green/70 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-xs text-baltic/70">
            <span>© {new Date().getFullYear()} David Su</span>
            <span>Built with Next.js & Framer Motion</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
