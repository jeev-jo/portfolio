import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Fraunces, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const shoulders = Big_Shoulders({ subsets: ["latin"], weight: ["800"], variable: "--font-display", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = "Ajay Jeevan Jose | AI / ML Engineer";
const description =
  "AI/ML engineer building multi-agent LLM pipelines, hybrid RAG, fine-tuned transformer models and LLM evaluation, currently in pharma and life sciences.";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Ajay Jeevan Jose" }],
  keywords: ["AI Engineer", "LLM", "RAG", "LangGraph", "MCP", "Multi-agent", "Pharma", "GxP", "Portfolio"],
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/og-orange.jpg", width: 1200, height: 630, alt: "Ajay Jeevan Jose, AI / ML Engineer" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-orange.jpg"] },
};

export const viewport: Viewport = { themeColor: "#E98A33" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${shoulders.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available before paint; scroll-reveal hiding only applies with it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
