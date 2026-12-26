import { useEffect, useMemo, useState } from 'react'
import {
  artist,
  services,
  portfolio,
  playlistVideos,
  creations,
  instagramPosts,
  blogs,
  designs,
} from './data.js'

const NAV = [
  ['services', 'Service List'],
  ['portfolio', 'Portfolio'],
  ['videos', 'Video Gallery'],
  ['instagram', 'Instagram'],
  ['blogs', 'Blogs'],
  ['book', 'Book Online'],
]

function Waveform({ bars = 48 }) {
  const heights = useMemo(
    () =>
      Array.from({ length: bars }, (_, i) => {
        const v =
          Math.abs(Math.sin(i * 0.55)) * 0.65 +
          Math.abs(Math.sin(i * 0.13 + 1.7)) * 0.35
        return 12 + Math.round(v * 72)
      }),
    [bars],
  )
  return (
    <div className="wave" aria-hidden="true">
      {heights.map((h, i) => (
        <span key={i} style={{ height: `${h}%`, animationDelay: `${(i % 12) * 0.09}s` }} />
      ))}
    </div>
  )
}

function SectionHead({ kicker, title, sub }) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {sub ? <p className="section-sub">{sub}</p> : null}
    </div>
  )
}

function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    service: services[0].title,
    projectType: 'Short film',
    date: '',
    budget: '',
    notes: '',
  })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // No backend yet: this is a design mock. Wire to email / WhatsApp /
    // a PHP endpoint once Athreya confirms how he wants enquiries.
    setSent(true)
  }

  if (sent) {
    return (
      <div className="book-card book-done">
        <h3>Enquiry ready ✓</h3>
        <p>
          {form.name || 'Friend'}, your {form.service.toLowerCase()} enquiry for a{' '}
          {form.projectType.toLowerCase()}
          {form.date ? ` (needed by ${form.date})` : ''} is captured in this mock.
        </p>
        <p className="muted">
          Next step: connect this form to Athreya's email or WhatsApp so enquiries
          actually reach him — one of the questions for him.
        </p>
        <button className="btn ghost" onClick={() => setSent(false)}>
          Send another
        </button>
      </div>
    )
  }

  return (
    <form className="book-card" onSubmit={submit}>
      <div className="field-row">
        <label>
          Your name
          <input required value={form.name} onChange={set('name')} placeholder="Director / producer name" />
        </label>
        <label>
          Phone or email
          <input required value={form.contact} onChange={set('contact')} placeholder="+91 … or you@studio.com" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Service
          <select value={form.service} onChange={set('service')}>
            {services.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
            <option>Something else</option>
          </select>
        </label>
        <label>
          Project type
          <select value={form.projectType} onChange={set('projectType')}>
            {['Short film', 'Feature film', 'Trailer / teaser', 'Ad / promo', 'Web series', 'Music / mashup', 'Other'].map(
              (t) => (
                <option key={t}>{t}</option>
              ),
            )}
          </select>
        </label>
      </div>
      <div className="field-row">
        <label>
          Needed by
          <input type="date" value={form.date} onChange={set('date')} />
        </label>
        <label>
          Budget range (optional)
          <input value={form.budget} onChange={set('budget')} placeholder="e.g. ₹15k–25k" />
        </label>
      </div>
      <label>
        About the project
        <textarea
          rows="4"
          value={form.notes}
          onChange={set('notes')}
          placeholder="Runtime, genre, picture-lock status, reference films for the sound you want…"
        />
      </label>
      <button className="btn primary big" type="submit">
        Book Online →
      </button>
      <p className="muted small">
        Design mock — no data is sent yet. Prefer Instagram?{' '}
        <a href={artist.instagramUrl} target="_blank" rel="noreferrer">
          @{artist.instagram}
        </a>
      </p>
    </form>
  )
}

export default function App() {
  const [design, setDesign] = useState(
    () => localStorage.getItem('athreya-design') || 'cinematic',
  )
  const [menuOpen, setMenuOpen] = useState(false)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    document.documentElement.dataset.design = design
    localStorage.setItem('athreya-design', design)
  }, [design])

  const tags = ['All', ...new Set(portfolio.map((p) => p.tag))]
  const shown = filter === 'All' ? portfolio : portfolio.filter((p) => p.tag === filter)
  const active = designs.find((d) => d.id === design)

  return (
    <div className="page">
      {/* Design-concept switcher — for review only, remove before launch */}
      <div className="concept-bar">
        <span className="concept-label">Design concepts:</span>
        {designs.map((d) => (
          <button
            key={d.id}
            className={d.id === design ? 'concept-btn on' : 'concept-btn'}
            onClick={() => setDesign(d.id)}
          >
            {d.label}
          </button>
        ))}
        <span className="concept-pitch">{active.pitch}</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
          <span>
            Aatreya <em>Sounds</em>
          </span>
        </a>
        <button
          className="menu-btn"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#book" onClick={() => setMenuOpen(false)}>
            Book Online
          </a>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <p className="kicker">Sound Design · Sound Editing · {artist.city}</p>
          <h1>
            Expressions
            <br />
            Through <span className="accent">Sound</span>
          </h1>
          <p className="hero-sub">
            {artist.subTagline}. {artist.line} Short films, trailers and sonic
            worlds by {artist.name} — IRAA 2025 finalist.
          </p>
          <Waveform />
          <div className="hero-ctas">
            <a className="btn primary big" href="#videos">
              ▶ Watch the showreel
            </a>
            <a className="btn ghost big" href="#book">
              Book Online
            </a>
          </div>
          <ul className="hero-stats">
            <li><strong>{portfolio.length}+</strong><span>projects &amp; nominations</span></li>
            <li><strong>{playlistVideos.length}</strong><span>portfolio films on YouTube</span></li>
            <li><strong>IRAA 2025</strong><span>finalist</span></li>
            <li><strong>@{artist.instagram}</strong><span>SFX breakdowns weekly</span></li>
          </ul>
        </section>

        {/* SERVICES */}
        <section id="services" className="section">
          <SectionHead
            kicker="Service List"
            title="What I can do for your film"
            sub="Draft list inferred from project credits — scope and pricing to be confirmed with Athreya."
          />
          <div className="grid services-grid">
            {services.map((s) => (
              <article key={s.id} className="card service-card">
                <div className="service-icon" aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
                <ul>
                  {s.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <a className="card-link" href="#book">
                  Book this →
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="section alt">
          <SectionHead
            kicker="Portfolio & Nominations"
            title="Stories that breathe"
            sub="Real credits from the current site. Posters/photos to be supplied by Athreya — typographic cards for now."
          />
          <div className="filters">
            {tags.map((t) => (
              <button
                key={t}
                className={t === filter ? 'chip on' : 'chip'}
                onClick={() => setFilter(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="grid portfolio-grid">
            {shown.map((p) => (
              <article key={p.title} className="card poster-card">
                <div className="poster">
                  <span className="poster-tag">{p.tag}</span>
                  <span className="poster-title">{p.title}</span>
                  <Waveform bars={24} />
                </div>
                <div className="poster-meta">
                  <strong>{p.role}</strong>
                  <span>{p.note}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* VIDEO GALLERY */}
        <section id="videos" className="section">
          <SectionHead
            kicker="Video Gallery"
            title="Sound Design Showreel"
            sub="The full “My Sound Design Portfolio” playlist, playable right here."
          />
          <div className="video-layout">
            <div className="video-embed">
              <iframe
                title="My Sound Design Portfolio — YouTube playlist"
                src={`https://www.youtube.com/embed/videoseries?list=${artist.youtubePlaylistId}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
              <a className="card-link" href={artist.youtubePlaylistUrl} target="_blank" rel="noreferrer">
                Open the playlist on YouTube ↗
              </a>
            </div>
            <ol className="playlist">
              {playlistVideos.map((v, i) => (
                <li key={v}>
                  <span className="pl-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ol>
          </div>

          <h3 className="subhead">YouTube Creations — Zen Sounds</h3>
          <div className="grid creations-grid">
            {creations.map((c) => (
              <a
                key={c.id}
                className="card creation-card"
                href={`https://www.youtube.com/watch?v=${c.id}`}
                target="_blank"
                rel="noreferrer"
              >
                <span className="thumb">
                  <img
                    src={`https://i.ytimg.com/vi/${c.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                  />
                  <span className="dur">{c.dur}</span>
                  <span className="play" aria-hidden="true">▶</span>
                </span>
                <span className="creation-title">{c.title}</span>
              </a>
            ))}
          </div>
        </section>

        {/* INSTAGRAM */}
        <section id="instagram" className="section alt">
          <SectionHead
            kicker="Instagram"
            title={`Follow @${artist.instagram}`}
            sub="SFX timelines and breakdowns from the studio. Live feed embedding needs Athreya's go-ahead — cards link to the profile for now."
          />
          <div className="grid insta-grid">
            {instagramPosts.map((p) => (
              <a
                key={p.title}
                className="card insta-card"
                href={artist.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span className="insta-kind">{p.kind}</span>
                <span className="insta-title">{p.title}</span>
                <span className="card-link">View on Instagram ↗</span>
              </a>
            ))}
            <a className="card insta-card insta-cta" href={artist.instagramUrl} target="_blank" rel="noreferrer">
              <span className="insta-title">@{artist.instagram}</span>
              <span>New breakdowns every week 🎧</span>
              <span className="btn primary">Follow</span>
            </a>
          </div>
        </section>

        {/* BLOGS */}
        <section id="blogs" className="section">
          <SectionHead
            kicker="Blogs"
            title="Notes from the studio"
            sub="The current Blogs section is empty — these are starter topics for Athreya to approve or replace."
          />
          <div className="grid blogs-grid">
            {blogs.map((b) => (
              <article key={b.title} className="card blog-card">
                <p className="kicker">{b.read} · draft</p>
                <h3>{b.title}</h3>
                <p>{b.excerpt}</p>
                <span className="card-link">Read →</span>
              </article>
            ))}
          </div>
        </section>

        {/* BOOK ONLINE */}
        <section id="book" className="section alt">
          <div className="book-layout">
            <div>
              <SectionHead
                kicker="Book Online"
                title="Tell me about your film"
                sub="Share the project, the deadline and the sound in your head. I'll reply with availability and a quote."
              />
              <ul className="book-points">
                <li>🎬 Short films, trailers, ads &amp; promos</li>
                <li>🎧 Remote-friendly — send picture lock, get mixes back</li>
                <li>📍 Based in {artist.city}</li>
                <li>📸 Faster on Instagram: @{artist.instagram}</li>
              </ul>
            </div>
            <BookingForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          <strong>{artist.brand}</strong> · {artist.tagline} · {artist.city}
        </p>
        <p className="muted">
          <a href={artist.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
          {' · '}
          <a href={artist.youtubePlaylistUrl} target="_blank" rel="noreferrer">YouTube portfolio</a>
          {' · '}
          <a href={artist.wixUrl} target="_blank" rel="noreferrer">Current Wix site</a>
        </p>
        <p className="muted small">
          Concept {active.label} — {active.name}. Switch designs in the bar at the top.
        </p>
      </footer>
    </div>
  )
}
