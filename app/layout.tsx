import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Footer, Header } from "@/components/Chrome";
import { site } from "@/lib/site";
import "./globals.css";

const switzer = localFont({
  src: "./fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  weight: "100 900",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  verification: {
    google: "_9knsxL2pOkLm4PIib7Wx8PCbMovdeEyBZ3DdD7jHjY",
  },
  openGraph: { title: site.title, description: site.description, type: "website", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/og.jpg"] },
};

/**
 * On an iPhone, Chrome resizes the page as its bars slide, and even svh follows.
 * Anything sized to the screen would then move under the reader's finger, so on
 * touch screens the size is fixed in pixels, and only turning the phone resets it.
 * --screen is one screen. --stage reaches behind the bars, so no gap can show.
 */
const lockScreen = `(function () {
  var root = document.documentElement, width = 0, timer;
  if (!matchMedia("(hover: none) and (pointer: coarse)").matches) return;
  function set() {
    var a = screen.width, b = screen.height, h = innerHeight;
    root.style.setProperty("--screen", h + "px");
    root.style.setProperty("--stage", Math.max(h, width < h ? Math.max(a, b) : Math.min(a, b)) + "px");
  }
  function check() {
    if (root.clientWidth === width) return;
    width = root.clientWidth;
    set();
    clearTimeout(timer);
    timer = setTimeout(set, 350);
  }
  check();
  clearTimeout(timer);
  addEventListener("resize", check);
})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={switzer.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href={site.videos} />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-K5DQEXMX86"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-K5DQEXMX86');
            `,
          }}
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Yadav Narayan",
              url: "https://www.yadavnarayan.in",
              image: "https://www.yadavnarayan.in/images/creator-portrait.jpg",
              // Every title he actually holds. prodbeast.in/founder describes
              // the same person, and two pages giving one person different job
              // titles is a weaker signal than two pages agreeing.
              jobTitle: [
                "Creative Production Lead, Happening Design Studio",
                "Founder, ProdBeast",
                "Video Editor & Motion Designer",
              ],
              description:
                "Creative production lead based in Hyderabad, India, working across video, motion, events and web. Founder of ProdBeast, a video review and publishing workspace for creators and editors.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Hyderabad",
                addressRegion: "Telangana",
                // ISO 3166-1 alpha-2, which is what schema.org expects here —
                // "India" is a country name, not a country code.
                addressCountry: "IN",
              },
              worksFor: {
                "@type": "Organization",
                name: "Happening Design Studio",
                legalName: "Happening Design Studio Pvt Ltd",
              },
              founderOf: {
                "@type": "Organization",
                name: "ProdBeast",
                url: "https://www.prodbeast.in",
              },
              sameAs: [
                "https://www.instagram.com/bhukamendak",
                "https://youtube.com/@bhukamendak",
                "https://www.linkedin.com/in/yadavnarayan",
                "https://x.com/bhukamendak",
                "https://www.facebook.com/yadav.narayan.18",
                // Reciprocal: that page lists this domain in its own sameAs.
                // Pointing both ways is what lets an engine treat the two
                // Person nodes as one verified identity rather than two
                // unrelated claims about a common name.
                "https://www.prodbeast.in/founder",
              ],
            }),
          }}
        />
      </head>
      <body>
        {/* First in the body, so the size is locked before anything is laid out. */}
        <script dangerouslySetInnerHTML={{ __html: lockScreen }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
