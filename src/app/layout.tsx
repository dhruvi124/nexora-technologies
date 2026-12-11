import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: {
    default: "NEXORA TECHNOLOGIES | Building Tomorrow. Engineering Possibilities.",
    template: "%s | NEXORA TECHNOLOGIES",
  },
  description:
    "NEXORA TECHNOLOGIES is a futuristic digital product engineering agency specializing in web platforms, mobile apps, software systems, applied AI, cloud computing, and cybersecurity.",
  keywords: [
    "NEXORA TECHNOLOGIES",
    "Next.js agency",
    "WebGL 3D web design",
    "Software development",
    "Applied AI engineering",
    "Cloud computing",
    "UI/UX design",
  ],
  openGraph: {
    title: "NEXORA TECHNOLOGIES | We Engineer The Digital Future",
    description:
      "Transforming ambitious ideas into powerful digital experiences through innovation, technology and creative engineering.",
    type: "website",
    siteName: "NEXORA TECHNOLOGIES",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXORA TECHNOLOGIES | Building Tomorrow. Engineering Possibilities.",
    description:
      "Futuristic software engineering, 3D web experiences, cloud architecture, and applied AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#040407] text-[#f4f4f8] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Skip to main content
        </a>
        <CustomCursor />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
