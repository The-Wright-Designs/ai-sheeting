import { ReactNode } from "react";
import { Metadata } from "next";
import { Open_Sans } from "next/font/google";

import Header from "@/_components/navigation/header-component";

import "@/_styles/globals.css";
import Footer from "@/_components/navigation/footer-component";
import RecaptchaProvider from "@/_components/utils/recaptcha-provider";

const openSans = Open_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-open-sans",
});

interface Props {
  children: ReactNode;
}

export const metadata: Metadata = {
  metadataBase: new URL("https://www.roofrefurb.co.za"),
  title: {
    default: "A&I Sheeting | Industrial Roofing Solutions in Johannesburg",
    template: "%s | A&I Sheeting",
  },
  description:
    "Industrial roofing specialists in Johannesburg since 1976. Roof refurbishment, replacement, waterproofing, insulation, gutters and asbestos removal for warehouses and factories across Gauteng.",
  keywords:
    "A&I Sheeting, AI sheeting, roof refurbishers, Johannesburg, industrial roofing solutions, roof refurbishment, roof replacement, roof redesign, roofing, insulation, cladding, gutters, steel box gutters, eave gutters, downpipes, ventilation, asbestos removal, waterproofing, coating systems, free roof inspection, Gauteng, South Africa",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "A&I Sheeting",
    images: [
      {
        url: "/open-graph-image.webp",
        width: 1280,
        height: 720,
        alt: "A&I Sheeting - Industrial Roofing Solutions in Johannesburg",
      },
    ],
  },
};

export default function RootLayout({ children }: Props) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "A&I Sheeting",
    url: "https://www.roofrefurb.co.za",
  };
  return (
    <html lang="en" data-scroll-behavior="smooth" className={openSans.variable}>
      <body className="overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <RecaptchaProvider>{children}</RecaptchaProvider>
        <Footer />
      </body>
    </html>
  );
}
