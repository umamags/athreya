# Aatreya Sounds — website concepts

React + Vite site for Athreya (Aatreya V), sound designer, Chennai.
Built 2026-12-24 from his live Wix site
(https://vaatreya.wixsite.com/sound-design-portfol) and the YouTube playlist
"My Sound Design Portfolio"
(https://www.youtube.com/playlist?list=PLdZdk7IrdJvOjiJ8oOJp1Z8-YsIFnXvjU).

## Run it

```bash
cd ~/workspace/athreya
npm install
npm run dev      # http://localhost:5177/athreya/
npm run build    # production build into dist/
```

Base path is `/athreya/` (same pattern as healthcare/religion, for a possible
ai-lab.in/athreya/ home). Change `base` in `vite.config.js` to `/` for its
own domain.

## Three design concepts (switcher bar at the top of the page)

- **A · Cinematic** — black + gold, uppercase display type, film-poster
  portfolio cards, animated waveform. Feels like a mixing theatre.
  Best if his target clients are filmmakers.
- **B · Editorial** — off-white + ink + teal, serif headlines, lots of air.
  Agency-clean. Best for ads/corporate and first-time clients booking online.
- **C · Creator** — navy + cyan/pink neon, rounded cards, glowing waveform.
  Social-first. Best if Instagram/YouTube discovery drives his work.

All three share the same content and sections: Service List, Portfolio,
Video Gallery (embedded playlist + Zen Sounds creations), Instagram, Blogs,
Book Online. The concept bar is for review only — remove it (and keep the
chosen `data-design` theme) before launch.

## What's real vs draft

Real, from the Wix site / playlist: brand, taglines ("Expressions Through
Sound", "Bringing Life to Visuals"), 12 portfolio projects + IRAA 2025
finalist, the 11 playlist videos, 8 YouTube Creations with thumbnails,
5 recent Instagram post titles, @sounds_by_aatreya, Chennai.

Draft placeholders (confirm with Athreya): the 6-item service list (inferred
from credits: Sound Design, SFX & Mixing, Sound Editing), all blog topics
(Wix Blogs is empty), typographic poster cards (no poster images yet),
Instagram cards linking out (no live feed), and the Book Online form
(captures nothing — needs email/WhatsApp/backend wiring). His street address
and phone from the Wix footer were deliberately left out pending his OK.

## Questions for Athreya

1. Which design direction — A, B or C — and anything to mix (e.g. A's hero
   with B's booking page)?
2. Brand name: "Aatreya Sounds", "Sounds by Aatreya", or "Zen Sounds" as the
   main brand? (All three appear across his site/YouTube/Instagram.)
3. Exact service list: does he offer Foley, mixing/mastering, trailers,
   ads, web series, games? Anything he does NOT want enquiries for?
4. Pricing: show starting prices / packages on the site, or quote-only?
5. Book Online: what should happen on submit — email to him, WhatsApp
   message, Google Form/Calendar, or a real booking with time slots?
   Does he want a deposit/payment step?
6. Portfolio: poster/still images for each project? Which 4–6 are the
   flagship works? Any testimonials or director quotes?
7. IRAA 2025 finalist — for which film/category? Other awards/nominations?
8. Instagram: live embedded feed, or curated cards? Both handles
   (@sounds_by_aatreya and @aatreya.v) or one?
9. Blogs: will he write them, or should we draft from his SFX breakdowns?
   How often?
10. About section: photo, bio, years of experience, studio/gear list,
    languages he works in (Tamil only, or others)?
11. Contact details to publish: phone/WhatsApp, email, studio address —
    or form + Instagram only?
12. Domain & hosting: own domain (e.g. aatreyasounds.com), ai-lab.in
    subfolder, or stay on Wix with a redesign? Who maintains it?
13. Target clients: short-film directors, feature films, ad agencies,
    YouTubers — and in which cities/languages?
14. Showreel: is there a single 60–90s showreel video for the hero,
    or should we cut one from the playlist?
