import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import "./luxury.css";
import Footer from "@/src/components/footer";
import WhatsAppSupport from "./whatsapp-support";
import Navigation from "./navigation";
import HelpDeskWidget from "@/src/components/HelpDeskWidget";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://skillduckcourses.site";
const adsenseClient = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT || "";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${siteUrl}/#organization`,
      name: "SkillDuck Courses",
      alternateName: "SkillDuck",
      url: siteUrl,
      logo: `${siteUrl}/icon.png`,
      email: "support@skillduckcourses.site",
      contactPoint: {
        "@type": "ContactPoint",
        email: "support@skillduckcourses.site",
        contactType: "customer support",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "SkillDuck Courses",
      alternateName: ["SkillDuck", "skillduckcourses.site"],
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SkillDuck Courses: Online Tech Courses & Verifiable Certificates in Pakistan",
    template: "%s | SkillDuck",
  },
  description:
    "Learn practical technology and AI skills through structured online courses, clear study modules, assessments, and verifiable certificates.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.ico", type: "image/x-icon", sizes: "48x48" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "SkillDuck - Learn & Get Certified",
    description:
      "Access practical online courses, free skill-building content, and verified professional certificates designed to help you upskill faster.",
    url: siteUrl,
    siteName: "SkillDuck",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "SkillDuck learning platform preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillDuck - Learn & Get Certified",
    description:
      "Self-paced online learning with verified certification and practical skill development for modern career growth.",
    images: [
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07090e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <Navigation />
        {children}
        <Footer />
        <WhatsAppSupport />
        <HelpDeskWidget />
        {adsenseClient ? (
          <Script
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(adsenseClient)}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        ) : null}
      </body>
    </html>
  );
}