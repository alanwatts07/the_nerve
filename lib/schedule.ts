export type WeeklyNight = {
  day: "Thursday" | "Friday" | "Saturday";
  title: string;
  blurb: string;
  time: string;
  feature: string;
};

export const venue = {
  name: "The Nerve",
  tagline: "Downtown Haverhill's stage.",
  address: "101-103 Washington Street, Haverhill, MA 01832",
  shortAddress: "101-103 Washington St, Haverhill, MA",
  phone: "(978) 555-0199",
  phoneHref: "tel:+19785550199",
  email: "booking@thenervehaverhill.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=101-103+Washington+Street+Haverhill+MA",
  instagram: "https://instagram.com/thenervehaverhill",
  facebook: "https://facebook.com/thenervehaverhill",
  tiktok: "https://tiktok.com/@thenervehaverhill",
  hours: [
    { day: "Mon – Tue", time: "Closed" },
    { day: "Wednesday", time: "5 PM – 12 AM", note: "Bar only — no show" },
    { day: "Thursday", time: "7 PM – 1 AM", note: "Open Mic" },
    { day: "Friday", time: "6 PM – 2 AM", note: "Live Bands" },
    { day: "Saturday", time: "6 PM – 2 AM", note: "Karaoke" },
    { day: "Sunday", time: "Closed" },
  ] as Array<{ day: string; time: string; note?: string }>,
};

export const thisWeek: WeeklyNight[] = [
  {
    day: "Thursday",
    title: "Open Mic Night",
    blurb:
      "Grab the mic. Songs, stand-up, spoken word — whatever hits. Sign-ups at 7.",
    time: "Sign-ups 7 PM · Starts 8 PM",
    feature: "Hosted by the house band",
  },
  {
    day: "Friday",
    title: "Live Bands",
    blurb:
      "Rotating lineup of local and touring acts. Loud, late, and packed.",
    time: "Doors 8 PM · Music 9 PM",
    feature: "This week: TBA — check the calendar",
  },
  {
    day: "Saturday",
    title: "Karaoke",
    blurb:
      "No shame, no judgment. Thousands of songs, cold drinks, full room.",
    time: "9 PM – Close",
    feature: "Hosted by DJ Switch",
  },
];

export type Show = {
  date: string;
  dateLabel: string;
  act: string;
  type: "Live Band" | "Open Mic" | "Karaoke" | "Special";
  cover: string;
};

export const upcomingShows: Show[] = [
  {
    date: "2026-04-17",
    dateLabel: "Fri · Apr 17",
    act: "Saints of the Strip",
    type: "Live Band",
    cover: "$10 at the door",
  },
  {
    date: "2026-04-18",
    dateLabel: "Sat · Apr 18",
    act: "Karaoke w/ DJ Switch",
    type: "Karaoke",
    cover: "No cover",
  },
  {
    date: "2026-04-23",
    dateLabel: "Thu · Apr 23",
    act: "Open Mic Night",
    type: "Open Mic",
    cover: "No cover",
  },
  {
    date: "2026-04-24",
    dateLabel: "Fri · Apr 24",
    act: "Blackout Radio + The Westbound",
    type: "Live Band",
    cover: "$12 at the door",
  },
  {
    date: "2026-04-25",
    dateLabel: "Sat · Apr 25",
    act: "Karaoke w/ DJ Switch",
    type: "Karaoke",
    cover: "No cover",
  },
  {
    date: "2026-05-01",
    dateLabel: "Fri · May 1",
    act: "Hollow Coast",
    type: "Live Band",
    cover: "$10 at the door",
  },
  {
    date: "2026-05-08",
    dateLabel: "Fri · May 8",
    act: "Ghost Signal + support",
    type: "Live Band",
    cover: "$15 · tickets online",
  },
];
