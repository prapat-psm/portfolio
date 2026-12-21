import "./globals.css";
import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { FloatingButton } from "@/components/FloatingButton";
import { MAIN_ID, SkipLink } from "@/components/SkipLink";
import { PreloadProvider } from "@/components/Preload/PreloadProvider";
import { Preload } from "@/components/Preload";
import { PageTransitionProvider } from "@/components/PageTransition/PageTransitionProvider";
import { getSiteUrl } from "@/libs/site-url";
import { fontVariables } from "@/libs/fonts";
import { SiteAnalytics } from "@/components/Analytics/SiteAnalytics";
import { getProfile } from "@/libs/data";
import { getHeroContent } from "@/libs/profile";
import { buildPersonJsonLd, buildSiteMetadata, serializeJsonLd } from "@/libs/seo";

const siteName = "Prapat's Portfolio";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description } = buildSiteMetadata(getHeroContent(await getProfile()));

  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: title, template: `%s | ${siteName}` },
    description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      title,
      description,
      siteName,
      images: [{ url: "/portrait.png", alt: "Prapat Prapatsornmanu" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/portrait.png"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hero = getHeroContent(await getProfile());

  return (
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-surface text-on-background">
        <PreloadProvider>
          <PageTransitionProvider>
            <SkipLink />
            <Preload />
            <Header />
            {/* tabIndex -1: the skip link can move focus here; no ring on a whole-page box */}
            <main id={MAIN_ID} tabIndex={-1} className="flex-1 flex flex-col outline-none">{children}</main>
            <Footer />
            <FloatingButton />
          </PageTransitionProvider>
        </PreloadProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildPersonJsonLd(hero, getSiteUrl())) }}
        />
        <SiteAnalytics />
      </body>
    </html>
  );
}
