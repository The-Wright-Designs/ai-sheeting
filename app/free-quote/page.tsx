import Image from "next/image";
import { Metadata } from "next";

import ContactForm from "@/_components/contact/contact-form-component";
import PageWrapper from "@/_lib/utils/page-wrapper";

export const metadata: Metadata = {
  title: "Free Roof Inspection Quote - A&I Sheeting",
  openGraph: {
    title: "Free Roof Inspection Quote - A&I Sheeting",
    description:
      "First established in 1976, with a combined in-house experience of over 100 years,  A&I specialises in providing Industrial roofing solutions for Gauteng and beyond. We offer professional assistance in the refurbishment, replacement and redesign of roofing, insulation, cladding, gutters (Steel box gutters and eave gutters), downpipes, ventilation, asbestos removal, waterproofing and coating systems to suit the building as well as its user.",
    type: "website",
    locale: "en_ZA",
    siteName: "A&I Sheeting",
    url: "https://www.roofrefub.co.za/free-quote",
    images: [
      {
        url: "/images/projects/old-website/IMG_1151.jpg",
      },
    ],
  },
};

const FreeQuote = () => {
  return (
    <main>
      <PageWrapper cssClasses="grid gap-10 py-15 min-[1000px]:grid-cols-2">
        <div className="flex flex-col gap-10">
          <h1 className="text-left uppercase">Free Roof Inspection</h1>
          <div className="flex flex-col gap-5">
            <p className="text-justify">
              Please fill in the form below and we&apos;ll get back to you about
              your Free Roof Inspection...
            </p>
            <ContactForm freeQuote quoteForm />
          </div>
        </div>
        <div className="relative hidden overflow-hidden rounded-2xl min-[1000px]:block">
          <Image
            src="/images/projects/old-website/IMG_1151.jpg"
            alt="A&I Sheeting - Free Roof Inspection Quote"
            fill
            priority
            className="object-cover"
          />
        </div>
      </PageWrapper>
    </main>
  );
};

export default FreeQuote;
