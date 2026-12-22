import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { profile, siteUrl } from "@/content/portfolio";
import "./globals.css";

const mona = localFont({
  src: "../assets/fonts/mona-sans.woff2",
  variable: "--font-mona",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const title = "Ayush Vats, video editor and social media manager";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: "Video editor, graphic designer and social media manager in New Delhi. Three pages with 999K followers, one reel with 37.7M views.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: profile.name, title, description: "I turn raw stories into millions of views." },
  twitter: { card: "summary_large_image", title, description: "I turn raw stories into millions of views." },
};

export const viewport: Viewport = { themeColor: "#f2ae78" };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email.join("")}`,
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "B.A.G.S Media Company" },
  sameAs: [profile.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={mona.variable}>
      <body>
        {/* Everything stays readable when scripts are off */}
        <noscript>
          <style>{`[data-moves]{transform:none!important;opacity:1!important}[data-needs-js]{display:none!important}[data-rail]{overflow-x:auto!important}`}</style>
        </noscript>
        <a href="#main" className="absolute left-4 -top-24 z-50 rounded-control bg-ink px-5 py-3 text-milk focus:top-3">
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          {children}
        </Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
