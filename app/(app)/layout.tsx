import "./globals.css";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { FloatingButton } from "@/components/FloatingButton";
import { PreloadProvider } from "@/components/Preload/PreloadProvider";
import { Preload } from "@/components/Preload";
import { PageTransitionProvider } from "@/components/PageTransition/PageTransitionProvider";
import { getSiteUrl } from "@/libs/site-url";
import { fontVariables } from "@/libs/fonts";
import { fontModeInitScript } from "@/libs/font-preference";
import { SiteAnalytics } from "@/components/Analytics/SiteAnalytics";

const title = "Prapat's Portfolio";
const description =
  "Prapat Prapatsornmanu, senior frontend developer. Projects, tech stack and work experience built with Next.js.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: title, template: `%s | ${title}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: title,
    images: [{ url: "/portrait.png", alt: "Prapat Prapatsornmanu" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/portrait.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the init script may add data-font before React hydrates
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: fontModeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-background">
        <PreloadProvider>
          <PageTransitionProvider>
            <Preload />
            <Header />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
            <FloatingButton />
          </PageTransitionProvider>
        </PreloadProvider>
        <SiteAnalytics />
      </body>
    </html>
  );
}
