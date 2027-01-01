// Final content — Athreya's answers, about text and posters supplied
// 2026-12-28 / 2027-01-01 (updates/ folder), plus his Wix site and
// YouTube playlist gathered 2026-12-24.
import portrait from './assets/aatreya-portrait.jpg'
import posterRajathe from './assets/poster-rajathe.jpg'
import posterPhantom from './assets/poster-phantom.jpg'
import posterTheanmittai from './assets/poster-theanmittai.jpg'
import posterNizhalilirundhu from './assets/poster-nizhalilirundhu.jpg'
import posterGeorgeTown from './assets/poster-george-town-find.jpg'
import posterNaalaya from './assets/poster-naalaya.jpg'
import showreelStill from './assets/showreel-raatchasan.jpg'

export const artist = {
  brand: 'Sounds by Aatreya',
  name: 'Aatreya V',
  role: 'Sound Editor & Designer',
  tagline: 'Expressions Through Sound',
  subTagline: 'Bringing Life to Visuals',
  city: 'Chennai, India',
  experience: '3+ years in sound post-production',
  instagram: 'sounds_by_aatreya',
  instagramUrl: 'https://www.instagram.com/sounds_by_aatreya/',
  // Mobile number published on his previous site; he confirmed booking by
  // mobile / WhatsApp. Email address still to be supplied.
  phoneDisplay: '+91 94446 33707',
  phoneHref: 'tel:+919444633707',
  whatsapp: 'https://wa.me/919444633707',
  youtubePlaylistId: 'PLdZdk7IrdJvOjiJ8oOJp1Z8-YsIFnXvjU',
  youtubePlaylistUrl:
    'https://www.youtube.com/playlist?list=PLdZdk7IrdJvOjiJ8oOJp1Z8-YsIFnXvjU',
  portrait,
  showreelStill,
  award: {
    title: 'IRAA 2025 Finalist',
    detail:
      '“Rajathe — A Daughter’s Dream” · Sound Editor: Effects & Ambience for Short Films',
  },
}

export const about = [
  'I’m Aatreya, a freelance Sound Editor & Designer based in Chennai, India.',
  'With 3+ years of experience in sound post-production, I specialise in crafting immersive soundscapes through ambience, Foley, sound effects, and detailed audio layering.',
  'My approach to sound is driven by storytelling. I believe sound is more than just what we hear; it’s what makes an audience feel, connect, and experience a story.',
  'From short films and advertisements to independent film projects, I enjoy bringing visuals to life through carefully crafted sound.',
]

export const audiences = [
  'Directors',
  'Production houses',
  'Producers',
  'Ad agencies',
  'YouTubers',
]

export const languages =
  'Tamil first — and open to all Indian languages and English.'

// His exact service list. Note: no musical sound design enquiries.
export const services = [
  {
    id: 'sound-design',
    icon: '◉',
    title: 'Sound Designing',
    blurb:
      'Immersive soundscapes built scene by scene — ambience, Foley, effects and detailed audio layering that make a story felt, not just heard.',
    deliverables: ['Ambience & atmospheres', 'Foley', 'Detailed audio layering'],
  },
  {
    id: 'sfx-editing',
    icon: '≋',
    title: 'Sound Effects Editing',
    blurb:
      'Precise effects editing that sells every cut — impacts, textures and transitions, synced frame by frame to picture.',
    deliverables: ['Effects editing & sync', 'SFX timeline breakdowns', 'Trailer & promo effects'],
  },
  {
    id: 'mixing-mastering',
    icon: '♬',
    title: 'Mixing & Mastering',
    blurb:
      'Dialogue, music and effects balanced into one clear, powerful final mix, delivered ready for theatre, OTT or phone.',
    deliverables: ['Final mix', 'Mastering & loudness', 'Delivery-ready files'],
  },
]

export const formats = [
  'Short Films',
  'Feature Films',
  'Web Series',
  'Trailers',
  'Promos',
  'Ads',
]

// Top 6 projects, in Athreya's order, with his links and posters.
export const flagship = [
  {
    title: 'Rajathe — A Daughter’s Dream',
    role: 'Sound Design',
    note: 'Dir. Janani Selvarajam · King Bell Films · IRAA 2025 Finalist',
    poster: posterRajathe,
    url: 'https://youtu.be/FdTaIvHD92Y',
  },
  {
    title: 'Phantom',
    role: 'SFX & Mixing',
    note: 'Dir. Surendher · Raging Bull Film Festival',
    poster: posterPhantom,
    url: 'https://youtu.be/536Yj2po_k8',
  },
  {
    title: 'Theanmittai — தேன்மிட்டாய்',
    role: 'Sound Design',
    note: 'Dir. Naveen K J · VND Productions',
    poster: posterTheanmittai,
    url: 'https://cineflare.net/short-films/theanmittai',
  },
  {
    title: 'Nizhalilirundhu Velicham',
    role: 'SFX',
    note: 'Dir. Manoj Sivakumar · 2026',
    poster: posterNizhalilirundhu,
    url: 'https://youtu.be/CripyH2lcXg',
  },
  {
    title: 'The George Town — FIND',
    role: 'Sound Design',
    note: 'Dir. Janani Selvarajam · King Bell Films · 1828 Pictures',
    poster: posterGeorgeTown,
    url: 'https://youtu.be/sRRdAd0ndw4',
  },
  {
    title: 'Naalaya Iyakkunar',
    role: 'Sound Design',
    note: 'King Bell Films · 1828 Pictures',
    poster: posterNaalaya,
    url: 'https://youtu.be/YMzfHu4ptag',
  },
]

export const moreWork = [
  { title: 'Raatchasan Trailer — Sound Re-Design', note: 'Showreel · Zen Sounds' },
  { title: "A Prequel of 'The George Town'", note: 'King Bell Films · 1828 Pictures' },
  { title: 'Edhukku — Trailer', note: 'Trailer sound' },
  { title: 'Kaali', note: 'Tamil short film' },
  { title: 'TIME - 2', note: 'School life short film · Don Bosco Egmore' },
  { title: 'Enna Da Ambi', note: 'Comedy Tamil short film · RND' },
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

// ZEN SOUNDS — his YouTube creations: sound re-designs, mashups, voice covers.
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

export const instagramPosts = [
  { title: 'Nizhalilirundhu Velicham — SFX Timeline 🎧🎛️🎚️', kind: 'SFX breakdown' },
  { title: 'PHANTOM — SFX Timeline 🎧💥', kind: 'SFX breakdown' },
  { title: 'Sound Design for தேன்மிட்டாய் ✨🎥🎧', kind: 'Behind the scenes' },
  { title: 'SFX Breakdown of THE GEORGE TOWN 2', kind: 'SFX breakdown' },
  { title: 'SFX Breakdown of NAALAYA IYAKKUNAR ❤️', kind: 'SFX breakdown' },
]

// The three blog topics Athreya approved. He posts rarely; article text
// drafted for his review.
export const blogs = [
  {
    title: 'How I Build an SFX Timeline, Scene by Scene',
    excerpt:
      'From silent picture lock to a living soundscape — the layers I add, and in what order.',
    read: '5 min read',
    body: [
      'Every project starts the same way: I watch the locked cut in silence. Not once — a few times. I am listening for what the picture is already saying, and where it needs help to make the audience feel something.',
      'Then I build in layers. First the ambience, the air of the place — a street in George Town should not sound like a street anywhere else. Next, Foley: footsteps, cloth, props, the small physical truths that sell a performance. Then the designed effects, the moments that need weight or surprise. Dialogue stays king throughout; if a layer fights the words, the layer loses.',
      'The last pass is subtraction. A timeline is finished not when nothing more can be added, but when removing anything would make the scene feel emptier. That is the version I mix.',
    ],
  },
  {
    title: 'Silence Is a Sound Too',
    excerpt:
      'Why the most powerful moment in a short film is often the one where everything drops out.',
    read: '4 min read',
    body: [
      'New sound designers fill every second. Experienced ones know that the ear needs rest — and that a sudden drop into near-silence can make an audience lean forward harder than any impact effect.',
      'In a thriller, silence before a reveal is not empty; it is loaded. The room tone thins, the ambience pulls back, and suddenly a single small sound — a breath, a latch, a distant vehicle — carries the whole scene.',
      'When I design a scene, I mark the silences on the timeline just like I mark the effects. They are decisions, not gaps.',
    ],
  },
  {
    title: 'Re-designing the Raatchasan Trailer',
    excerpt:
      'What I kept, what I threw away, and how a re-design teaches you to hear a film again.',
    read: '6 min read',
    body: [
      'A sound re-design is my favourite exercise, and the Raatchasan trailer re-design is my showreel for a reason. You take a piece of film everyone knows, mute it, and rebuild its entire sonic world from zero.',
      'The discipline is in the choices. Keep the dread, but find it in different places: in textures instead of stingers, in space instead of volume. Every effect has to earn its place against a picture that was cut for a completely different soundtrack.',
      'It is also the fastest way I know to show a director how I think. Two minutes of re-design says more about my ears than any list of credits.',
    ],
  },
]
