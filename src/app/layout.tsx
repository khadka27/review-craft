import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import { cookies } from "next/headers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ToastProvider } from "@/components/ui/Toast";
import { AuthProvider } from "@/components/auth/AuthProvider";
import AdsterraScript from "@/components/auth/AdsterraScript";
import ConsentBanner from "@/components/ConsentBanner";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/auth";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#6366f1",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.fakereviewgenerator.com"),
  title: {
    default: "Review Mockup & Social Proof UI Prototype Generator | ReviewCraft",
    template: "%s | ReviewCraft",
  },
  description:
    "Design realistic review interface mockups, social proof prototypes, and feedback component visuals for UI/UX testing, client presentations, product demos, and educational projects.",
  keywords: [
    "review UI mockup generator",
    "Google review mockup generator",
    "review card generator",
    "testimonial card generator",
    "customer review UI generator",
    "star rating component generator",
    "review UI testing",
    "review design system",
    "UI UX prototyping tool",
    "product review mockup",
    "amazon review mockup",
    "trustpilot review card mockup",
    "review screenshot mockup maker",
    "accessible review card UI",
    "ethical social proof design",
  ],
  authors: [{ name: "ReviewCraft Team" }],
  creator: "ReviewCraft",
  publisher: "ReviewCraft",
  manifest: "/site.webmanifest",
  category: "Design tool",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Review Mockup & Social Proof UI Prototype Generator | ReviewCraft",
    description:
      "Design realistic review interface mockups, social proof prototypes, and feedback component visuals for UI/UX testing, client presentations, and product demos.",
    type: "website",
    url: "https://www.fakereviewgenerator.com",
    siteName: "ReviewCraft",
    images: [
      {
        url: "/logo/logo.png",
        width: 100,
        height: 100,
        alt: "ReviewCraft - Review & Social Proof UI Mockup Generator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Review Mockup & Social Proof UI Prototype Generator | ReviewCraft",
    description:
      "Design realistic review interface mockups and social proof prototypes for UI design, client presentations, and educational projects.",
    images: ["/logo/logo.png"],
  },
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-JF87FG7JXT";
  const popunderSrc =
    process.env.NEXT_PUBLIC_ADSTERRA_POPUNDER_SRC ||
    "https://abscloud.org/1/c0ba800ff5ac25e684fb042595b19e27";

  // Check personal admin authentication status from session cookie on the server
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const { valid, username } = verifySessionToken(sessionCookie);
  const isAuthenticated = Boolean(valid && username);

  return (
    <html
      lang="en"
      data-ad-free={isAuthenticated ? "true" : undefined}
      className={isAuthenticated ? "ad-free-mode" : ""}
    >
      <head>
        <meta name="msapplication-TileColor" content="#6366f1" />
        <meta name="application-name" content="ReviewCraft" />
        <meta name="apple-mobile-web-app-title" content="ReviewCraft" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />

        {/* Speculation Rules */}
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prerender: [
                {
                  source: "document",
                  where: { and: [{ href_matches: "/*" }] },
                  eagerness: "moderate",
                },
              ],
            }),
          }}
        />

        {/* Adsterra Popunder (right before </head>, suppressed in Personal Ad-Free Mode) */}
        {!isAuthenticated && popunderSrc && (
          <script
            async
            data-cfasync="false"
            src={popunderSrc}
          />
        )}
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <AuthProvider
          initialIsAuthenticated={isAuthenticated}
          initialUsername={username || null}
        >
          <ToastProvider>
            <Navbar />
            <div className="flex-1">{children}</div>

            <Footer />

            {/* Lazy-loaded Google Analytics to ensure 0 main-thread blocking during initial paint */}
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="lazyOnload"
              id="ga-script"
            />
            <Script
              id="ga-init"
              strategy="lazyOnload"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('consent', 'default', {
                    'analytics_storage': 'granted',
                    'ad_storage': 'denied',
                    'ad_user_data': 'denied',
                    'ad_personalization': 'denied'
                  });
                  gtag('js', new Date());
                  gtag('config', '${gaId}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />

            {/* US Consent Banner / Consent Mode v2 */}
            <ConsentBanner />

            {/* Adsterra Social Bar right above closing </body> (suppressed in Personal Ad-Free Mode) */}
            <AdsterraScript />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

