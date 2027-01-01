import { useEffect, useMemo, useState } from 'react'
import {
  artist,
  about,
  audiences,
  languages,
  services,
  formats,
  flagship,
  moreWork,
  playlistVideos,
  creations,
  instagramPosts,
  blogs,
} from './data.js'

const NAV = [
  ['about', 'About'],
  ['services', 'Service List'],
  ['portfolio', 'Portfolio'],
  ['videos', 'Video Gallery'],
  ['instagram', 'Instagram'],
  ['blogs', 'Blogs'],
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
    format: formats[0],
    duration: '',
    date: '',
    notes: '',
  })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const message = [
    `Hi Aatreya, I'm ${form.name || '…'}.`,
    `I'd like to book: ${form.service}.`,
    `Project type: ${form.format}.`,
    form.duration ? `Project duration: ${form.duration}.` : null,
    form.date ? `Needed by: ${form.date}.` : null,
    form.contact ? `Reach me at: ${form.contact}.` : null,
    form.notes ? `About the project: ${form.notes}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const submit = (e) => {
    e.preventDefault()
    window.open(
      `${artist.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener',
    )
  }

  return (
    <form className="book-card glow" onSubmit={submit}>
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
            <option>Complete sound post-production</option>
          </select>
        </label>
        <label>
          Project type
          <select value={form.format} onChange={set('format')}>
            {formats.map((f) => (
              <option key={f}>{f}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
      </div>
      <div className="field-row">
        <label>
          Project duration
          <input
            value={form.duration}
            onChange={set('duration')}
            placeholder="e.g. 18-min short film"
          />
        </label>
        <label>
          Needed by
          <input type="date" value={form.date} onChange={set('date')} />
        </label>
      </div>
      <label>
        About the project
        <textarea
          rows="4"
          value={form.notes}
          onChange={set('notes')}
          placeholder="Genre, picture-lock status, language, reference films for the sound you want…"
        />
      </label>
      <p className="quote-note">
        💬 Quotes are based on the <strong>duration of the work and the workload</strong> —
        share both above and I’ll reply with a quote and availability. No time slots, no
        obligation.
      </p>
      <button className="btn primary big" type="submit">
        Book Online — send via WhatsApp →
      </button>
      <p className="muted small">
        The form opens WhatsApp with your enquiry pre-filled. Prefer another way?{' '}
        <a href={artist.phoneHref}>Call {artist.phoneDisplay}</a> ·{' '}
        <a href={artist.instagramUrl} target="_blank" rel="noreferrer">
          Instagram @{artist.instagram}
        </a>
      </p>
    </form>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Neon glow that follows the mouse across every card/box.
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest?.('.glow')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove)
    return () => document.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div className="page">
      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
          <span>
            Sounds by <em>Aatreya</em>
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
          <p className="kicker">
            {artist.role} · {artist.city}
          </p>
          <h1>
            Expressions
            <br />
            Through <span className="accent">Sound</span>
          </h1>
          <p className="hero-sub">
            {artist.subTagline}. I’m {artist.name} — I design and edit sound that
            makes stories breathe, for directors, production houses, producers, ad
            agencies and YouTubers.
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
            <li><strong>3+ years</strong><span>sound post-production</span></li>
            <li><strong>IRAA 2025</strong><span>finalist — Rajathe</span></li>
            <li><strong>{playlistVideos.length} films</strong><span>portfolio on YouTube</span></li>
            <li><strong>@{artist.instagram}</strong><span>SFX breakdowns</span></li>
          </ul>
        </section>

        {/* ABOUT */}
        <section id="about" className="section alt">
          <div className="about-layout">
            <figure className="about-photo glow">
              <img src={artist.portrait} alt={`${artist.name}, ${artist.role}`} />
              <figcaption>
                {artist.name} · {artist.role}
              </figcaption>
            </figure>
            <div>
              <SectionHead kicker="About" title="Sound is what makes an audience feel" />
              {about.map((p) => (
                <p key={p.slice(0, 24)} className="about-p">{p}</p>
              ))}
              <div className="award-card glow">
                <span className="award-icon" aria-hidden="true">🏆</span>
                <span>
                  <strong>{artist.award.title}</strong>
                  <span>{artist.award.detail}</span>
                </span>
              </div>
              <p className="about-meta">
                <strong>I work with:</strong> {audiences.join(' · ')}
                <br />
                <strong>Languages:</strong> {languages}
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section">
          <SectionHead
            kicker="Service List"
            title="What I can do for your film"
            sub="Three crafts, one goal — a soundscape your audience feels. Hover a card; that glow is how a good mix should feel."
          />
          <div className="grid services-grid">
            {services.map((s) => (
              <article key={s.id} className="card service-card glow">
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
          <div className="formats-row">
            <span className="formats-label">For</span>
            {formats.map((f) => (
              <span key={f} className="chip static">{f}</span>
            ))}
          </div>
          <p className="muted service-note">
            Quotes are based on the duration of the work and the workload. Please note:
            I don’t take enquiries for musical sound design — my craft is the sound of
            the story itself.
          </p>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="section alt">
          <SectionHead
            kicker="Portfolio & Nominations"
            title="Top projects"
            sub="The six works I’d show you first — tap a poster to watch."
          />
          <div className="grid portfolio-grid">
            {flagship.map((p) => (
              <a
                key={p.title}
                className="card poster-card glow"
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="poster">
                  <img src={p.poster} alt={`${p.title} poster`} loading="lazy" />
                  <span className="play" aria-hidden="true">▶</span>
                </span>
                <span className="poster-meta">
                  <strong>{p.title}</strong>
                  <span className="poster-role">{p.role}</span>
                  <span>{p.note}</span>
                </span>
              </a>
            ))}
          </div>
          <h3 className="subhead">More work</h3>
          <ul className="more-work">
            {moreWork.map((p) => (
              <li key={p.title} className="glow">
                <strong>{p.title}</strong>
                <span>{p.note}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* VIDEO GALLERY */}
        <section id="videos" className="section">
          <SectionHead
            kicker="Video Gallery"
            title="Showreel & portfolio films"
            sub="My showreel is the Raatchasan trailer sound re-design — rebuilding a known film’s entire sonic world from silence."
          />
          <div className="video-layout">
            <div>
              <a
                className="showreel-card glow"
                href={artist.youtubePlaylistUrl}
                target="_blank"
                rel="noreferrer"
              >
                <img src={artist.showreelStill} alt="Raatchasan sound re-design still" />
                <span className="showreel-label">
                  <span className="play big" aria-hidden="true">▶</span>
                  <strong>Raatchasan — Sound Re-Design</strong>
                  <span>My showreel · in the portfolio playlist</span>
                </span>
              </a>
              <div className="video-embed">
                <iframe
                  title="My Sound Design Portfolio — YouTube playlist"
                  src={`https://www.youtube.com/embed/videoseries?list=${artist.youtubePlaylistId}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <a className="card-link" href={artist.youtubePlaylistUrl} target="_blank" rel="noreferrer">
                Open the full playlist on YouTube ↗
              </a>
            </div>
            <ol className="playlist">
              {playlistVideos.map((v, i) => (
                <li key={v} className="glow">
                  <span className="pl-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ol>
          </div>

          <h3 className="subhead">ZEN SOUNDS — YouTube Creations</h3>
          <p className="section-sub zen-sub">
            My creative playground on YouTube: sound re-designs, BGM mashups and voice
            covers.
          </p>
          <div className="grid creations-grid">
            {creations.map((c) => (
              <a
                key={c.id}
                className="card creation-card glow"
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
            sub="SFX timelines and breakdowns from the studio, straight from the feed."
          />
          <div className="insta-layout">
            <div className="insta-embed glow">
              <iframe
                title={`Instagram feed — @${artist.instagram}`}
                src={`https://www.instagram.com/${artist.instagram}/embed`}
                loading="lazy"
              />
              <a className="card-link" href={artist.instagramUrl} target="_blank" rel="noreferrer">
                Open @{artist.instagram} on Instagram ↗
              </a>
            </div>
            <div className="grid insta-grid">
              {instagramPosts.map((p) => (
                <a
                  key={p.title}
                  className="card insta-card glow"
                  href={artist.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="insta-kind">{p.kind}</span>
                  <span className="insta-title">{p.title}</span>
                  <span className="card-link">View on Instagram ↗</span>
                </a>
              ))}
              <a className="card insta-card insta-cta glow" href={artist.instagramUrl} target="_blank" rel="noreferrer">
                <span className="insta-title">@{artist.instagram}</span>
                <span>New breakdowns from every project 🎧</span>
                <span className="btn primary">Follow</span>
              </a>
            </div>
          </div>
        </section>

        {/* BLOGS */}
        <section id="blogs" className="section">
          <SectionHead
            kicker="Blogs"
            title="Notes from the studio"
            sub="I post rarely, and only when there’s something worth hearing. Tap a note to read it."
          />
          <div className="grid blogs-grid">
            {blogs.map((b) => (
              <details key={b.title} className="card blog-card glow">
                <summary>
                  <p className="kicker">{b.read}</p>
                  <h3>{b.title}</h3>
                  <p>{b.excerpt}</p>
                  <span className="card-link">Read →</span>
                </summary>
                {b.body.map((para) => (
                  <p key={para.slice(0, 24)} className="blog-body">{para}</p>
                ))}
              </details>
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
                sub="Share the project, its duration and your deadline. I’ll reply with a quote based on the duration and workload, plus my availability."
              />
              <ul className="book-points">
                <li>🎬 Short &amp; feature films, web series, trailers, promos, ads</li>
                <li>🎧 Remote-friendly — send picture lock, get mixes back</li>
                <li>🗣️ Tamil first; all Indian languages &amp; English welcome</li>
                <li>📍 Based in {artist.city}</li>
              </ul>
              <div className="contact-buttons">
                <a className="btn primary" href={artist.whatsapp} target="_blank" rel="noreferrer">
                  WhatsApp me
                </a>
                <a className="btn ghost" href={artist.phoneHref}>
                  Call {artist.phoneDisplay}
                </a>
                <a className="btn ghost" href={artist.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram DM
                </a>
              </div>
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
          <a href={artist.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          {' · '}
          <a href={artist.phoneHref}>{artist.phoneDisplay}</a>
        </p>
        <p className="muted small">© {new Date().getFullYear()} {artist.name} · ZEN SOUNDS on YouTube</p>
      </footer>
    </div>
  )
}
