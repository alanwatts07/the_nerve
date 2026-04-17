# The Nerve — Website Plan

## Business

- **Name:** The Nerve
- **Location:** 101-103 Washington Street, Haverhill, MA
- **Type:** Bar (not a restaurant — drinks & entertainment focus)
- **Identity:** Downtown live music and entertainment venue

## Weekly Schedule (the hook)

- **Thursday** — Open Mic Night
- **Friday** — Live Bands
- **Saturday** — Karaoke

This is the core content — the website revolves around these three nights.

## Design Direction

- **Theme:** Sleek, dark, moody — stage-lighting energy
- **Palette:**
  - Base: deep black / charcoal
  - Accent: neon (red, purple, or electric blue — pick one and commit)
  - Text: off-white for readability
- **Typography:**
  - Headline: bold, condensed sans-serif (concert poster feel)
  - Body: clean sans-serif, high contrast
- **Imagery:** High-contrast stage shots, low-light crowd energy, hands on mics, guitars, dim bar scenes — NO bright stock photos
- **Motion:** Subtle — neon flicker on the logo, hover glow on CTAs, smooth scroll. Nothing distracting.
- **Vibe reference:** Think House of Blues, Bowery Ballroom, dive-bar-meets-design

## Page Structure (single page, scroll-based)

### 1. Hero
- Full-bleed dark background, stage photo or video loop
- Logo + tagline ("Downtown Haverhill's stage.")
- CTA: "See This Week's Lineup"

### 2. This Week
- Big 3-card layout for Thu / Fri / Sat
- Each card: night name, what's happening, time, and a "who's playing" slot
- Easy for the owner to update weekly

### 3. About The Nerve
- Short punchy copy — what they are, why they're on Washington Street
- Emphasize live music / local scene
- One or two photos of the space

### 4. Upcoming Shows / Calendar
- Scrollable list of confirmed upcoming acts
- Each entry: date, band/performer, ticket or cover info

### 5. For Performers
- "Want to play The Nerve?" section
- Contact form or email for booking inquiries
- Open mic signup info

### 6. Visit / Find Us
- Address + map embed
- Hours (bar hours, not kitchen — since no food)
- Phone (clickable)
- Socials (Instagram is the priority for a music venue)

### 7. Footer
- Logo, socials, address, copyright
- "Built by Matt Corwin / Void Technology" credit link

## Technical Approach

- Single-page marketing site, mobile-first
- Framework: Next.js (fast, SEO-friendly, deploys free on Vercel)
- Styling: Tailwind CSS
- Weekly lineup data in a simple editable config file (or CMS if they want self-serve updates later)
- Booking/contact via a simple form → email
- Deployed on Vercel with custom domain

## Priorities (The Killer 5 fixes baked in)

1. **Google Ghost** — Set up / claim Google Business profile alongside the site; add schema markup for events
2. **Mobile Disaster** — Mobile-first design, test on actual phones
3. **Time Capsule** — Modern design, current events always at the top
4. **Identity Crisis** — Dark/moody vibe matches what the bar actually is
5. **Dead End** — Clickable phone, directions one-tap, booking contact form, socials linked

## Content Needed from Owner

- [ ] Logo (or permission to design one)
- [ ] Photos of the space (interior, stage, bar)
- [ ] Upcoming show lineup (first 2-4 weeks)
- [ ] Exact bar hours
- [ ] Preferred contact email for booking inquiries
- [ ] Social media handles (IG, FB, TikTok)

## Launch Checklist

- [ ] Domain purchased and pointed to Vercel
- [ ] Google Business profile claimed and populated
- [ ] Instagram linked and pinned posts updated
- [ ] Schema markup for events verified
- [ ] Mobile tested on iOS + Android
- [ ] All Killer 5 criteria passing
