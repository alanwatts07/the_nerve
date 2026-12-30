import { Nav } from "./components/Nav";
import { getUpcomingShows } from "@/lib/schedule";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { OnStage } from "./components/OnStage";
import { TheRoom } from "./components/TheRoom";
import { Schedule } from "./components/Schedule";
import { StickyActions } from "./components/StickyActions";
import { Visit } from "./components/Visit";
import { Performers } from "./components/Performers";
import { PrivateEvents } from "./components/PrivateEvents";
import { Footer } from "./components/Footer";
import { venue, specialHours } from "@/lib/schedule";

const venueJsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  url: "https://thenervehaverhill.com",
  name: venue.name,
  // No telephone or email here: venue.phone and venue.email are still placeholders (555 number). Add them back
  // once the real ones are confirmed, so Google doesn't show a fake number.
  address: {
    "@type": "PostalAddress",
    streetAddress: "103 Washington Street",
    addressLocality: "Haverhill",
    addressRegion: "MA",
    postalCode: "01832",
    addressCountry: "US",
  },
  servesCuisine: [],
  priceRange: "$$",
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "18:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "18:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "18:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "18:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "18:00", closes: "02:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "18:00", closes: "01:00" },
  ],
  specialOpeningHoursSpecification: specialHours.map((x) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: x.date,
    validThrough: x.date,
    opens: x.opens,
    closes: x.closes,
  })),
  sameAs: [venue.instagram],
};

// Re-render every 15 minutes so past events (and last night's late show) drop off without a redeploy.
export const revalidate = 900;

export default async function Page() {
  // Last night's late show (while it's still on), today's and tomorrow's shows feed the "Happening now" pill (it checks the clock in the browser).
  const upcoming = await getUpcomingShows();
  const live = upcoming.slice(0, 4).map(({ act, date, cover }) => ({ act, date, cover }));
  // The "Next up" glass box on the hero.
  const nextUp = upcoming.slice(0, 6).map(({ act, date, dateLabel, cover, type, logo }) => ({ act, date, dateLabel, cover, type, logo }));
  return (
    <>
      <Nav live={live} />
      <main>
        <Hero shows={nextUp} />
        <OnStage />
        <Schedule />
        <About />
        <TheRoom />
        <PrivateEvents />
        <Performers />
        <Visit />
      </main>
      <Footer />
      <StickyActions />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(venueJsonLd) }}
      />
    </>
  );
}
