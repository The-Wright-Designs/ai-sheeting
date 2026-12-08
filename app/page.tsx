import AboutComponent from "@/_components/pages/home-page/about-component";
import ContactComponent from "@/_components/pages/home-page/contact-component";
import HeroComponent from "@/_components/pages/home-page/hero-component";
import PortfolioComponent from "@/_components/pages/home-page/portfolio-component";
import ServicesComponent from "@/_components/pages/home-page/services-component";
import PageWrapper from "@/_lib/utils/page-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "A&I Sheeting | Industrial Roofing Solutions in Johannesburg",
  },
  description:
    "Industrial roofing specialists in Johannesburg since 1976. Roof refurbishment, replacement, waterproofing, insulation, gutters and asbestos removal for warehouses and factories across Gauteng.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "A&I Sheeting | Industrial Roofing Solutions in Johannesburg",
    description:
      "Industrial roofing specialists in Johannesburg since 1976. Roof refurbishment, replacement, waterproofing, insulation, gutters and asbestos removal for warehouses and factories across Gauteng.",
    type: "website",
    locale: "en_ZA",
    siteName: "A&I Sheeting",
    url: "https://www.roofrefurb.co.za",
    images: [
      {
        url: "/images/projects/avenge-2/DJI_0684.jpg",
      },
      {
        url: "/images/projects/diesel-road/DJI_0636.jpg",
      },
      {
        url: "/images/projects/jt-pics/DJI_0645.jpg",
      },
    ],
  },
};

export default function Home() {
  return (
    <div>
      <HeroComponent />
      <PageWrapper>
        <ServicesComponent />
        <AboutComponent />
        <PortfolioComponent />
      </PageWrapper>
      <ContactComponent />
    </div>
  );
}
