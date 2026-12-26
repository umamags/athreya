// Content gathered 2026-12-24 from the live Wix site
// (vaatreya.wixsite.com/sound-design-portfol) and the YouTube playlist
// "My Sound Design Portfolio". Items marked DRAFT are placeholders inferred
// from credits / typical services — confirm with Athreya before publishing.

export const artist = {
  brand: 'Aatreya Sounds',
  name: 'Aatreya V',
  tagline: 'Expressions Through Sound',
  subTagline: 'Bringing Life to Visuals',
  line: 'I design & edit sound that makes stories breathe.',
  city: 'Chennai, Tamil Nadu',
  instagram: 'sounds_by_aatreya',
  instagramUrl: 'https://www.instagram.com/sounds_by_aatreya/',
  personalInstagram: 'aatreya.v',
  youtubePlaylistId: 'PLdZdk7IrdJvOjiJ8oOJp1Z8-YsIFnXvjU',
  youtubePlaylistUrl:
    'https://www.youtube.com/playlist?list=PLdZdk7IrdJvOjiJ8oOJp1Z8-YsIFnXvjU',
  wixUrl: 'https://vaatreya.wixsite.com/sound-design-portfol',
}

// DRAFT service list — inferred from on-screen credits (Sound Design,
// SFX & Mixing, Sound Editing). Prices, durations and exact scope TBD.
export const services = [
  {
    id: 'sound-design',
    icon: '◉',
    title: 'Sound Design for Film',
    blurb:
      'A complete sonic world for your story — ambience, effects and emotion designed scene by scene.',
    deliverables: ['Short films & features', 'Scene-by-scene design', 'SFX timeline breakdowns'],
    draft: true,
  },
  {
    id: 'sfx-editing',
    icon: '≋',
    title: 'SFX & Sound Editing',
    blurb:
      'Precise effects editing that sells every cut — impacts, whooshes, textures and transitions.',
    deliverables: ['Effects editing', 'Trailer & teaser SFX', 'Re-design of existing scenes'],
    draft: true,
  },
  {
    id: 'foley',
    icon: '♩',
    title: 'Foley',
    blurb:
      'Performed, recorded detail — footsteps, cloth, props — so the picture feels physically real.',
    deliverables: ['Foley recording', 'Sync to picture', 'Layered with production sound'],
    draft: true,
  },
  {
    id: 'mixing',
    icon: '♬',
    title: 'Mixing & Mastering',
    blurb:
      'Dialogue, music and effects balanced into one clear, powerful mix, ready for theatre or phone.',
    deliverables: ['Stereo mixes', 'Loudness for OTT / YouTube', 'Final master delivery'],
    draft: true,
  },
  {
    id: 'trailers',
    icon: '▶',
    title: 'Trailers & Promos',
    blurb:
      'High-energy sound for trailers, teasers and promos that makes people stop scrolling.',
    deliverables: ['Trailer sound design', 'Promo & ad spots', 'Social cut-downs'],
    draft: true,
  },
  {
    id: 'mashups',
    icon: '✦',
    title: 'Music Mashups & Covers',
    blurb:
      'The Zen Sounds side — BGM mashups and cover re-imaginations, from Anirudh to Ilaiyaraaja.',
    deliverables: ['BGM mashups', 'Cover arrangements', 'YouTube creations'],
    draft: true,
  },
]

// Real projects from the Wix "Portfolio & Nominations" section + playlist.
export const portfolio = [
  { title: 'Nizhalilirundhu Velicham', role: 'SFX', note: 'Dir. Manoj Sivakumar · 2026', tag: 'Short film' },
  { title: 'IRAA 2025 Finalist', role: 'Nomination', note: 'Portfolio & nominations', tag: 'Recognition' },
  { title: 'Phantom', role: 'SFX & Mixing', note: 'Dir. Surendher · Raging Bull Film Festival', tag: 'Short film' },
  { title: 'Theanmittai — தேன்மிட்டாய்', role: 'Sound Design', note: 'Dir. Naveen K J · VND Productions', tag: 'Short film' },
  { title: 'The George Town 2 — FIND', role: 'Sound Design', note: 'King Bell Films · 1828 Pictures', tag: 'Short film' },
  { title: 'Naalaya Iyakkunar', role: 'Sound Design', note: 'King Bell Films · 1828 Pictures', tag: 'Short film' },
  { title: "A Prequel of 'The George Town'", role: 'Sound Design', note: 'King Bell Films · 1828 Pictures', tag: 'Short film' },
  { title: "Rajathe — A Daughter's Dream", role: 'Sound Design', note: 'Dir. Janani Selvarajam · King Bell Films', tag: 'Short film' },
  { title: 'Edhukku — Trailer', role: 'Trailer Sound', note: 'Trailer', tag: 'Trailer' },
  { title: 'Kaali', role: 'Sound Design', note: 'Tamil short film', tag: 'Short film' },
  { title: 'TIME - 2', role: 'Sound Design', note: 'School life short film · Don Bosco Egmore', tag: 'Short film' },
  { title: 'Ratsasan Trailer — Sound Re-Design', role: 'Re-design', note: 'Sounds by Aatreya · Zen Sounds', tag: 'Re-design' },
]

// The 11 videos in the "My Sound Design Portfolio" playlist, in order.
export const playlistVideos = [
  'Phantom | 4K | IIIrd Raging Bull Film Festival | Tamil Short Film Contest',
  "Rajathe — A Daughter's Dream | Janani Selvarajam | King Bell Films",
  'Ratsasan Trailer — Sound Re-Design | Sounds by Aatreya | Zen Sounds',
  'Nizhalilirundhu Velicham (2026) | Manoj Sivakumar',
  'Naalaya Iyakkunar | King Bell Films · 1828 Pictures',
  'George Town 2 — Find | 1828 Pictures · King Bell Films',
  "A Prequel of 'The George Town' | 1828 Pictures · King Bell Films",
  'When Raghuvaran Meets Kathiresan 🔥 | VIP x Kaththi | Anirudh Mashup Part 2',
  'Kaali — Tamil Short Film',
  'TIME - 2 | School Life Short Film | Don Bosco Egmore',
  'Enna Da Ambi 😄 | Comedy Tamil Short Film | RND',
]

// "YouTube Creations" from the Wix home page (Zen Sounds), with real IDs.
export const creations = [
  { id: 'x-3aXJ_HM1I', title: 'I am LOKI | Moonu X Maahan | A Zen Sounds Mashup', dur: '1:45' },
  { id: 'as0qt7yay-w', title: 'RAGA of OM ❤️ | Anirudh X Sai Abhyankar | Zen Sounds', dur: '2:01' },
  { id: '9vBg2xrSsS4', title: '#2025 MEGAMIX | South Indian Cinema Mashup', dur: '3:00' },
  { id: '9G1LVPaVdGE', title: 'GOAT x KATHTHI | BGM Mash-Up | 32 Years of VIJAYism', dur: '1:38' },
  { id: 'kVStGm7M11A', title: 'CSK is not just a TEAM… But an EMOTION 💛🦁', dur: '1:10' },
  { id: 'F0r049sgoXk', title: 'ISHQ JALAKAR — Dhurandhar ft. Aatreya V | Zen Sounds', dur: '1:34' },
  { id: 'IqV8ggVA-Ec', title: 'Uravugal Cover | Ilaiyaraaja Series Part - 5 | Zen Sounds', dur: '1:25' },
  { id: 'P1mWD48XV98', title: 'Yennai Maatrum Kadhale x Enakena Yaarum Illaye | Anirudh Cover Mashup', dur: '3:06' },
]

// Recent Instagram posts shown on the Wix site (titles only; images are
// expiring CDN links, so cards link out to the profile instead).
export const instagramPosts = [
  { title: 'Nizhalilirundhu Velicham — SFX Timeline 🎧🎛️🎚️', kind: 'SFX breakdown' },
  { title: 'PHANTOM — SFX Timeline 🎧💥', kind: 'SFX breakdown' },
  { title: 'Sound Design for தேன்மிட்டாய் ✨🎥🎧', kind: 'Behind the scenes' },
  { title: 'SFX Breakdown of THE GEORGE TOWN 2', kind: 'SFX breakdown' },
  { title: 'SFX Breakdown of NAALAYA IYAKKUNAR ❤️', kind: 'SFX breakdown' },
]

// DRAFT blog topics — the Wix Blogs section is currently empty.
export const blogs = [
  {
    title: 'How I Build an SFX Timeline, Scene by Scene',
    excerpt: 'From silent picture lock to a living soundscape — the layers I add, and in what order.',
    read: '5 min read',
    draft: true,
  },
  {
    title: 'Silence Is a Sound Too',
    excerpt: 'Why the most powerful moment in a short film is often the one where everything drops out.',
    read: '4 min read',
    draft: true,
  },
  {
    title: 'Re-designing the Ratsasan Trailer',
    excerpt: 'What I kept, what I threw away, and how a re-design teaches you to hear a film again.',
    read: '6 min read',
    draft: true,
  },
]

export const designs = [
  {
    id: 'cinematic',
    label: 'A · Cinematic',
    name: 'Cinematic Dark Studio',
    pitch:
      'Black, gold and film-poster cards. Feels like a mixing theatre — best if the clients he wants are filmmakers.',
  },
  {
    id: 'editorial',
    label: 'B · Editorial',
    name: 'Clean Editorial Light',
    pitch:
      'Off-white, ink and one accent, lots of air. Agency-clean — best for ads, corporate and first-time clients who book online.',
  },
  {
    id: 'creator',
    label: 'C · Creator',
    name: 'Neon Waveform Creator',
    pitch:
      'Dark navy, electric cyan/pink, animated waveform. Social-first — best if Instagram/YouTube discovery is the growth engine.',
  },
]
