import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { ThisWeek } from "./components/ThisWeek";
import { About } from "./components/About";
import { Upcoming } from "./components/Upcoming";
import { Performers } from "./components/Performers";
import { Visit } from "./components/Visit";
import { Footer } from "./components/Footer";
import { venue } from "@/lib/schedule";

const venueJsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: venue.name,
  url: "https://thenervehaverhill.com",
  telephone: venue.phone,
  email: venue.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "101-103 Washington Street",
    addressLocality: "Haverhill",
    addressRegion: "MA",
    postalCode: "01832",
    addressCountry: "US",
  },
  servesCuisine: [],
  priceRange: "$$",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "17:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "19:00", closes: "01:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "18:00", closes: "02:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "18:00", closes: "02:00" },
  ],
  sameAs: [venue.instagram, venue.facebook, venue.tiktok],
};

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ThisWeek />
        <About />
        <Upcoming />
        <Performers />
        <Visit />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueJsonLd) }}
      />
    </>
  );
}
