import localFont from "next/font/local";
import "./legacy-pages.css";
import "./agency-motion.css";
import "./reference-blend.css";
import "./globals.css";
import { Header } from "@/app/components/Header";
import { Footer } from "@/app/sections/Footer";
import { PageTransitions } from "@/app/components/PageTransitions";
import { site } from "@/app/data/site";
import { siteUrl } from "@/app/lib/site-url";

const geistSans = localFont({
  src: "../public/fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "../public/fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

const title = `${site.name} | Custom Web Development & 3D Configurators`;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.shortDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.shortDescription,
  },
  icons: {
    icon: [{ url: "/favicon-rounded.svg?v=3", type: "image/svg+xml", sizes: "any" }],
    shortcut: [{ url: "/favicon-rounded.svg?v=3", type: "image/svg+xml" }],
    apple: [{ url: "/Grid%20%26%20Logic%20(LOGO).png", type: "image/png" }],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070b",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-dvh antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to content
        </a>
        <Header />
        <PageTransitions />
        {children}
        <Footer />
      </body>
    </html>
  );
}
