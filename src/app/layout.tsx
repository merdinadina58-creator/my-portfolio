import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Developer - Full-Stack Developer & Creator",
  description: "Personal portfolio of Alex Developer - Full-Stack Developer specializing in building modern web and mobile applications with React, Next.js, and TypeScript.",
  keywords: ["portfolio", "developer", "full-stack", "React", "Next.js", "TypeScript", "web development"],
  authors: [{ name: "Alex Developer" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Alex Developer - Full-Stack Developer & Creator",
    description: "Building digital experiences that make a difference",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Developer - Full-Stack Developer & Creator",
    description: "Building digital experiences that make a difference",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
