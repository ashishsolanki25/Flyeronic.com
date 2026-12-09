import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@/components/providers";
import { ScrollAnimation } from "@/components/scroll-animation";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { AnnouncementBar } from "@/components/ui/announcement-bar";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.flyeronic.com"),
  title: "Digital Marketing Company & Agency in Indore | Flyeronic",
  description:
    "Leading digital marketing agency in Indore offering SEO, social media marketing, website design & lead generation services for local businesses. Get a free strategy call today.",
  verification: { google: "Z8ZIkOozfMT-whF-_mcSXASLAF_QdgyQBJhJNGABWUk" },
  authors: [{ name: "Flyeronic", url: "https://www.flyeronic.com" }],
  creator: "Flyeronic",
  alternates: {
    canonical: "https://www.flyeronic.com",
  },
  openGraph: {
    title: "Digital Marketing Company & Agency in Indore | Flyeronic",
    images: [{ url: "/og-image.jpg", width: 600, height: 315, alt: "Flyeronic — Digital Marketing Agency in Indore" }],
    description:
      "Leading digital marketing agency in Indore offering SEO, social media marketing, website design & lead generation services for local businesses. Get a free strategy call today.",
    type: "website",
    url: "https://www.flyeronic.com",
    siteName: "Flyeronic",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
    title: "Digital Marketing Company & Agency in Indore | Flyeronic",
    description:
      "Leading digital marketing agency in Indore offering SEO, social media marketing, website design & lead generation services for local businesses. Get a free strategy call today.",
    creator: "@flyeronic",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon0.svg", type: "image/svg+xml" },
      { url: "/icon1.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.flyeronic.com/#organization",
  "description": "Digital marketing agency in Indore offering SEO, Google Ads, Meta Ads, social media marketing, website development, and marketing automation.",
  "logo": "https://www.flyeronic.com/flyeronic-logo.svg",
  "email": ["team@flyeronic.com", "flyeronic.info@gmail.com"],
  "hasMap": "https://www.google.com/maps?cid=13165389657053084181",
  "sameAs": [
    "https://www.instagram.com/flyeronic.co",
    "https://www.facebook.com/share/1MHTPVcQkZ/",
    "https://www.linkedin.com/company/flyeronic"
  ],
  "name": "Flyeronic",
  "image": "https://www.flyeronic.com/flyeronic-logo.svg",
  "url": "https://www.flyeronic.com",
  "telephone": "+919109176922",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2nd Floor, GRM Business Park, Chota Bangrada Square, Super Corridor",
    "addressLocality": "Indore",
    "addressRegion": "Madhya Pradesh",
    "postalCode": "453112",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 22.7533,
    "longitude": 75.8038
  },
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Indore" },
    { "@type": "AdministrativeArea", "name": "Ujjain" },
    { "@type": "AdministrativeArea", "name": "Dewas" },
    { "@type": "AdministrativeArea", "name": "Super Corridor" },
    { "@type": "AdministrativeArea", "name": "Vijay Nagar" },
    { "@type": "AdministrativeArea", "name": "Palasia" },
    { "@type": "AdministrativeArea", "name": "Bhawarkua" },
    { "@type": "AdministrativeArea", "name": "Rajwada" },
    { "@type": "AdministrativeArea", "name": "Bhopal" },
    { "@type": "AdministrativeArea", "name": "AB Road" }
  ],
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:30",
    "closes": "19:30"
  }
};

const META_PIXEL_ID = "1370310979501966";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <AnnouncementBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <ScrollAnimation />
        <Providers>{children}</Providers>
        <WhatsAppButton />
        <SpeedInsights />

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </body>
    </html>
  );
}
