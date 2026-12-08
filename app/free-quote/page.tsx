import Image from "next/image";
import { Metadata } from "next";

import ContactForm from "@/_components/contact/contact-form-component";
import PageWrapper from "@/_lib/utils/page-wrapper";

export const metadata: Metadata = {
  title: "Free Roof Inspection",
  description:
    "Book a free roof inspection with A&I Sheeting. Our Johannesburg team assesses leaks, damage and roof condition for industrial warehouses and factories across Gauteng.",
  alternates: { canonical: "/free-quote" },
  openGraph: {
    title: "Free Roof Inspection | A&I Sheeting",
    description:
      "Book a free roof inspection with A&I Sheeting. Our Johannesburg team assesses leaks, damage and roof condition for industrial warehouses and factories across Gauteng.",
    type: "website",
    locale: "en_ZA",
    siteName: "A&I Sheeting",
    url: "https://www.roofrefurb.co.za/free-quote",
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
            sizes="50vw"
            priority
            className="object-cover"
          />
        </div>
      </PageWrapper>
    </main>
  );
};

export default FreeQuote;
