import { useState, useRef, useEffect } from 'react'
import { ScrollReveal } from './ScrollReveal'
import './App.css'

const MY_WORK_AUTO_SCROLL_PX = 32

const LINKEDIN_PROFILE_URL =
  'https://www.linkedin.com/in/prachisharma909?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'

const NAUKRI_URL = 'https://www.naukri.com'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [avatarError, setAvatarError] = useState(false)
  const workSliderRef = useRef<HTMLDivElement>(null)
  const workSliderDraggingRef = useRef(false)
  const workSliderLastDragXRef = useRef(0)
  const [workSliderHoverPaused, setWorkSliderHoverPaused] = useState(false)
  const [workSliderDragging, setWorkSliderDragging] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const moreProProjects = [
    {
      image: 'website_purgesoft.png',
      href: 'https://drive.google.com/drive/folders/18oBwtLnUcOuHvL13MA8jpoSj_3w0Gy-Y',
      title: 'Website Purgesoft',
      subtitle: 'Corporate web presence with clear hierarchy and polished UI craft',
      badge: 'Website',
    },
    {
      image: 'TTI HOTEL.png',
      href: 'https://drive.google.com/drive/folders/1wzDrvzLo86FTuo5ekwYAH-QJ6h98chrA',
      title: 'TTI Hotel',
      subtitle: 'Hospitality-focused layouts for booking and guest experience',
      badge: 'Hospitality',
    },
    {
      image: 'The Trade Bite.png',
      href: 'https://drive.google.com/drive/folders/15-pJXa5PF48SSWp9X5mAOEfhdeohgsfr',
      title: 'The Trade Bite Restaurant Website',
      subtitle: 'Restaurant site with appetizing visuals and easy navigation',
      badge: 'Food & Beverage',
    },
    {
      image: 'Magazine.png',
      href: 'https://drive.google.com/drive/folders/1_scu5lpXSPKN9Bk4pQ1_rIQu6OH5CS-O',
      title: 'Magazine',
      subtitle: 'Editorial spreads with strong typography and grid rhythm',
      badge: 'Editorial',
    },
    {
      image: 'LocalPe  Mockups.png',
      href: 'https://drive.google.com/drive/folders/1V1JHqjoeAZOduCY29JBKFLiL01JSRisc',
      title: 'LocalPe Mockups',
      subtitle: 'High-fidelity product mockups for local discovery experiences',
      badge: 'Mockups',
    },
    {
      image: 'ChampTeam.png',
      href: 'https://drive.google.com/drive/folders/1w_8n6uR5JCVcpK67ey-ZO-DuMdMuW1VZ',
      title: 'ChampTeam',
      subtitle: 'Team branding and digital assets with bold, energetic visuals',
      badge: 'Branding',
    },
    {
      image: 'Route 99.png',
      href: 'https://drive.google.com/drive/folders/1bvJo19ckfm-0slvCOynOn0DIniW-nwET',
      title: 'Route 99',
      subtitle: 'Menubook layouts — artboards and print-ready menu spreads',
      badge: 'Menu Design',
    },
    {
      image: 'VIP Affiliat.png',
      href: 'https://drive.google.com/file/d/1wJlD5vcIwWH_73fgZW4C1O1r-ha9laAD/view?usp=sharing',
      title: 'VIP Affiliat',
      subtitle: 'Affiliate program visuals and promotional layout',
      badge: 'Affiliate',
    },
  ] as const

  const workGallery = [
    'work/1663925585011.jpg',
    'work/1663925585040.png',
    'work/1663925585026.png',
    'work/1663925585056.png',
    'work/1663925585078.png',
    'work/1663925585098.png',
    'work/1663925585118.png',
    'work/1663925585136.jpeg',
    'work/1663925585201.png',
    'work/1663925585213.jpg',
    'work/1 (1).jpg',
    'work/Broucher in.jpg',
    'work/Broucher out.jpg',
  ]

  const socialPostGallery = Array.from({ length: 10 }, (_, i) => `post/post${i + 1}.png`)

  const aboutPolaroidGallery = [1, 2, 3, 4, 5, 6, 7].map((n) => `post/post${n}.png`)

  const socialWallRef = useRef<HTMLDivElement>(null)
  const socialWallDraggingRef = useRef(false)
  const socialWallLastXRef = useRef(0)
  const [socialScrollPct, setSocialScrollPct] = useState(0)
  const [socialActive, setSocialActive] = useState(0)
  const [socialWallDragging, setSocialWallDragging] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 360)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = socialWallRef.current
    if (!el) return
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      setSocialScrollPct(max <= 0 ? 1 : el.scrollLeft / max)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    const root = socialWallRef.current
    if (!root || typeof IntersectionObserver === 'undefined') return

    const cards = root.querySelectorAll<HTMLElement>('[data-social-index]')
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target) {
          const idx = Number(visible.target.getAttribute('data-social-index'))
          if (!Number.isNaN(idx)) setSocialActive(idx)
        }
      },
      { root, rootMargin: '-20% 0px -20% 0px', threshold: [0.35, 0.5, 0.65] }
    )

    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return

    let rafId = 0
    let last = performance.now()
    let cancelled = false

    const tick = (now: number) => {
      if (cancelled) return
      const el = workSliderRef.current
      if (!el) {
        rafId = requestAnimationFrame(tick)
        return
      }

      const dt = Math.min((now - last) / 1000, 0.1)
      last = now

      if (!workSliderDraggingRef.current && !workSliderHoverPaused && el.scrollWidth > 0) {
        const half = el.scrollWidth / 2
        if (half > 0) {
          el.scrollLeft += MY_WORK_AUTO_SCROLL_PX * dt
          if (el.scrollLeft >= half - 0.5) {
            el.scrollLeft -= half
          }
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
    }
  }, [workSliderHoverPaused])

  const wrapWorkSliderScroll = (node: HTMLDivElement) => {
    const half = node.scrollWidth / 2
    if (half <= 0) return
    let s = node.scrollLeft
    while (s < 0) s += half
    while (s >= half) s -= half
    node.scrollLeft = s
  }

  const onSocialWallPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = socialWallRef.current
    if (!el) return
    socialWallDraggingRef.current = true
    setSocialWallDragging(true)
    socialWallLastXRef.current = e.clientX
    el.setPointerCapture(e.pointerId)
  }

  const onSocialWallPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!socialWallDraggingRef.current) return
    const el = socialWallRef.current
    if (!el) return
    const dx = e.clientX - socialWallLastXRef.current
    socialWallLastXRef.current = e.clientX
    el.scrollLeft -= dx
  }

  const onSocialWallPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!socialWallDraggingRef.current) return
    const el = socialWallRef.current
    socialWallDraggingRef.current = false
    setSocialWallDragging(false)
    if (el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId)
    }
  }

  const onWorkSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = workSliderRef.current
    if (!el) return
    workSliderDraggingRef.current = true
    setWorkSliderDragging(true)
    workSliderLastDragXRef.current = e.clientX
    el.setPointerCapture(e.pointerId)
  }

  const onWorkSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!workSliderDraggingRef.current) return
    const el = workSliderRef.current
    if (!el) return
    const dx = e.clientX - workSliderLastDragXRef.current
    workSliderLastDragXRef.current = e.clientX
    el.scrollLeft -= dx
    wrapWorkSliderScroll(el)
  }

  const scrollToTop = () => {
    const reduce =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const onWorkSliderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!workSliderDraggingRef.current) return
    const el = workSliderRef.current
    workSliderDraggingRef.current = false
    setWorkSliderDragging(false)
    if (el?.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <>
      <section className="first-section">
        {/* Navigation */}
        <nav className="nav">
          <div className="nav-brand">
            <span>P :)</span>
            <span className="nav-dot" aria-hidden />
          </div>

          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#social">Social</a>
            <a href="#chat">Chat</a>
            <a href="#resume">Resume</a>
            <span className="nav-divider" aria-hidden />
            <button type="button" className="nav-cta">Book a Call</button>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Hero */}
        <div className="hero">
          <div className="hero-visual">
            <div className="hero-avatar-stack">
              <div className="hero-avatar-orbit" aria-hidden>
                <span className="hero-avatar-orbit-dot" />
              </div>
              {avatarError ? (
                <div className="hero-avatar hero-avatar-placeholder" aria-hidden>
                  P
                </div>
              ) : (
                <img
                  src="/image.png"
                  alt="Prachi Sharma"
                  className="hero-avatar"
                  onError={() => setAvatarError(true)}
                />
              )}
            </div>
            <div className="hero-speech">You can call me P :)</div>
          </div>

          <h1>Hey, I&apos;m Prachi Sharma.</h1>
          <p className="hero-role">Product Designer</p>
          <p className="hero-tagline">
            Product Designer with 4.8 years of experience designing intuitive, user-centric
            experiences in fast-paced, product-driven tech environments.
          </p>
          <p className="hero-desc">
            Specialized in wellness, mental health, and habit-forming apps — with a strong focus on
            craft, collaboration, and simplifying complex systems into meaningful, human-centered
            solutions.
          </p>
          <p className="hero-location">Vaishali Nagar, Jaipur, Rajasthan</p>

          <a
            href={LINKEDIN_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta"
          >
            Let&apos;s Catch Up
          </a>

          <div className="hero-availability">
            <span className="hero-availability-dot" aria-hidden />
            <span>Available for new project</span>
          </div>
        </div>
      </section>

      <ScrollReveal className="latest-work" id="work">
        <div className="latest-work-inner">
          <header className="latest-work-header">
            <div className="latest-work-header-top">
              <p className="latest-work-eyebrow">
                <span className="latest-work-eyebrow-dot" aria-hidden="true" />
                Case studies
              </p>
              <div className="latest-work-heading-row">
                <h2 className="latest-work-heading">My Latest Work</h2>
                <div className="latest-work-stat" aria-hidden="true">
                  <span className="latest-work-stat-num">{4 + moreProProjects.length}</span>
                  <span className="latest-work-stat-divider" />
                  <div className="latest-work-stat-copy">
                    <span className="latest-work-stat-label">pieces</span>
                    <span className="latest-work-stat-tag">in this showcase</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="latest-work-sub">
              Figma flows, product UI, and client-ready screens — same eye for hierarchy on every frame.
            </p>
          </header>

          <div className="work-showcase">
            <aside className="work-rail" aria-hidden="true">
              <span className="work-rail-line" />
              <span className="work-rail-vert">WORK</span>
            </aside>

            <div className="work-mosaic">
            <article className="work-card">
              <a
                className="work-card-link"
                href="https://www.figma.com/proto/hJmAqLO2mWD3Tr9ohmFQOw/work?node-id=2-9689&starting-point-node-id=2%3A9689"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="work-card-image work-card-image--unfold">
                  <div className="work-badge">
                    <span className="work-badge-label">Awareness</span>
                  </div>
                </div>
                <h3 className="work-card-title">Stay Hydrated: Visual Awareness Poster</h3>
                <p className="work-card-subtitle">
                  Hydration tips with friendly illustration + clear hierarchy
                </p>
              </a>
            </article>

            <article className="work-card">
              <a
                className="work-card-link"
                href="https://www.figma.com/proto/hJmAqLO2mWD3Tr9ohmFQOw/work?node-id=2-1541&t=YhimnAa7o8BkA6tW-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="work-card-image work-card-image--system">
                  <div className="work-badge">
                    <span className="work-badge-label">Web App</span>
                  </div>
                </div>
                <h3 className="work-card-title">Wellness Corner: Assessments Discovery</h3>
                <p className="work-card-subtitle">
                  Search + categories + “Recently Added” carousel experience
                </p>
              </a>
            </article>

            <article className="work-card">
              <a
                className="work-card-link"
                href="https://www.figma.com/proto/hJmAqLO2mWD3Tr9ohmFQOw/work?node-id=2-7940&t=EFQNzmhudjSmpK3I-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="work-card-image work-card-image--wevolve">
                  <div className="work-badge">
                    <span className="work-badge-label">Events</span>
                  </div>
                </div>
                <h3 className="work-card-title">Upcoming Events: Health Care for Older Adults</h3>
                <p className="work-card-subtitle">
                  Event card UI with date, speaker, and online session details
                </p>
              </a>
            </article>

            <article className="work-card">
              <a
                className="work-card-link"
                href="https://www.figma.com/proto/ASC7BSDYBIFQZ1R6MKguPu/hnm?node-id=2-20&t=xp8IEKhQrzGAU0rp-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="work-card-image work-card-image--listenloom">
                  <div className="work-badge work-badge--dark">
                    <span className="work-badge-label">Mobile</span>
                  </div>
                </div>
                <h3 className="work-card-title">Hunger No More: Login Screen UI</h3>
                <p className="work-card-subtitle">
                  High-contrast auth layout with logo-first branding
                </p>
              </a>
            </article>

            {moreProProjects.map((project) => (
              <article key={project.href} className="work-card">
                <a
                  className="work-card-link"
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="work-card-image work-card-image--photo">
                    <img
                      className="work-card-img"
                      src={encodeURI(`/more_pro/${project.image}`)}
                      alt={project.title}
                      loading="lazy"
                    />
                    <div className="work-badge">
                      <span className="work-badge-label">{project.badge}</span>
                    </div>
                  </div>
                  <h3 className="work-card-title">{project.title}</h3>
                  <p className="work-card-subtitle">{project.subtitle}</p>
                </a>
              </article>
            ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="my-work" aria-label="Selected work">
        <div className="my-work-inner">
          <h2 className="my-work-heading">Design Snapshots </h2>
        </div>
        <div
          ref={workSliderRef}
          className={`my-work-slider${workSliderDragging ? ' my-work-slider--dragging' : ''}`}
          role="region"
          aria-label="Selected work gallery"
          onMouseEnter={() => setWorkSliderHoverPaused(true)}
          onMouseLeave={() => setWorkSliderHoverPaused(false)}
          onPointerDown={onWorkSliderPointerDown}
          onPointerMove={onWorkSliderPointerMove}
          onPointerUp={onWorkSliderPointerUp}
          onPointerCancel={onWorkSliderPointerUp}
        >
          <div className="my-work-track">
            {workGallery.map((src) => (
              <figure key={`m1-${src}`} className="my-work-item">
                <img
                  className="my-work-img"
                  src={`/${encodeURI(src)}`}
                  alt=""
                  loading="lazy"
                  draggable={false}
                />
              </figure>
            ))}
            {workGallery.map((src) => (
              <figure
                key={`m2-${src}`}
                className="my-work-item my-work-item--marquee-dup"
                aria-hidden="true"
              >
                <img
                  className="my-work-img"
                  src={`/${encodeURI(src)}`}
                  alt=""
                  loading="lazy"
                  draggable={false}
                />
              </figure>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="social-wall" id="social" aria-label="Social media posts">
        <div className="social-wall-inner">
          <header className="social-wall-header">
            <span className="social-wall-eyebrow">Social</span>
            <h2 className="social-wall-title">Posts &amp; feed art</h2>
            <p className="social-wall-lede">
              Scroll sideways through campaign frames — each card sits on a different plane, like prints on a studio wall.
            </p>
          </header>

          <div className="social-wall-stage">
            <span className="social-wall-watermark" aria-hidden="true">
              FEED
            </span>

            <div
              ref={socialWallRef}
              className={`social-wall-scroll${socialWallDragging ? ' social-wall-scroll--dragging' : ''}`}
              tabIndex={0}
              role="region"
              aria-label="Scrollable social post gallery"
              onPointerDown={onSocialWallPointerDown}
              onPointerMove={onSocialWallPointerMove}
              onPointerUp={onSocialWallPointerUp}
              onPointerCancel={onSocialWallPointerUp}
            >
              <div className="social-wall-track">
                {socialPostGallery.map((src, i) => (
                  <figure
                    key={src}
                    className={`social-wall-card social-wall-card--${i % 2 === 0 ? 'rise' : 'dip'}`}
                    data-social-index={i}
                  >
                    <div className="social-wall-polaroid">
                      <div className="social-wall-frame">
                        <img
                          src={`/${encodeURI(src)}`}
                          alt={`Social media design ${i + 1}`}
                          loading="lazy"
                          draggable={false}
                        />
                      </div>
                      <figcaption className="social-wall-meta">
                        <span className="social-wall-meta-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="social-wall-meta-dot" aria-hidden="true" />
                        <span className="social-wall-meta-label">post</span>
                      </figcaption>
                    </div>
                  </figure>
                ))}
              </div>
            </div>

            <div className="social-wall-footer">
              <div className="social-wall-counter" aria-live="polite">
                <span className="social-wall-counter-curr">{String(socialActive + 1).padStart(2, '0')}</span>
                <span className="social-wall-counter-sep">/</span>
                <span className="social-wall-counter-total">{String(socialPostGallery.length).padStart(2, '0')}</span>
              </div>
              <div className="social-wall-progress" aria-hidden="true">
                <div
                  className="social-wall-progress-fill"
                  style={{ width: `${Math.round(socialScrollPct * 1000) / 10}%` }}
                />
              </div>
              <p className="social-wall-hint">Scroll · trackpad · drag</p>
            </div>

            <div className="social-wall-cta">
              <a
                href="https://drive.google.com/drive/folders/1izhALQCJO2xeIqC3il5_HAN7aS5NEvHW"
                target="_blank"
                rel="noopener noreferrer"
                className="social-wall-more"
              >
                View more
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="about-more" id="about">
        <div className="about-more-inner">
          <h2 className="about-more-heading">A little more about me</h2>

          <div className="about-more-body">
            <p>
              I&apos;m Prachi, a Product Designer with a thing for pixels, purpose, and people.
              I&apos;ve worked on apps that support wellness, mental health, and everyday habits, and
              I obsess over making things intuitive and beautiful.
            </p>
            <p>
              From decoding stress through expert-led systems to tracking steps with joy, I believe
              good design should make your day smoother without trying too hard. I bring clarity,
              collaboration, and craft to every project.
            </p>
            <p>
              Outside of design, you&apos;ll find me experimenting with moka pot brews, painting in
              bursts of color, or deep-diving into styling and self-expression.
            </p>
          </div>

          <div className="about-photo-strip-wrap" aria-hidden="true">
            <div className="about-photo-strip--desktop">
              {aboutPolaroidGallery.map((src, i) => (
                <figure
                  key={src}
                  className={`about-polaroid about-polaroid--${i % 2 === 0 ? 'high' : 'low'}`}
                >
                  <div className="about-polaroid-frame">
                    <img
                      src={encodeURI(`/${src}`)}
                      alt=""
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                </figure>
              ))}
            </div>
            <div className="about-photo-strip--mobile">
              <div className="about-photo-row">
                {aboutPolaroidGallery.slice(0, 4).map((src, i) => (
                  <figure
                    key={`about-r1-${src}`}
                    className={`about-polaroid about-polaroid--${i % 2 === 0 ? 'high' : 'low'}`}
                  >
                    <div className="about-polaroid-frame">
                      <img
                        src={encodeURI(`/${src}`)}
                        alt=""
                        loading="lazy"
                        draggable={false}
                      />
                    </div>
                  </figure>
                ))}
              </div>
              <div className="about-photo-row about-photo-row--bottom">
                {aboutPolaroidGallery.slice(4, 7).map((src, i) => (
                  <figure
                    key={`about-r2-${src}`}
                    className={`about-polaroid about-polaroid--${i % 2 === 0 ? 'low' : 'high'}`}
                  >
                    <div className="about-polaroid-frame">
                      <img
                        src={encodeURI(`/${src}`)}
                        alt=""
                        loading="lazy"
                        draggable={false}
                      />
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="journey" id="resume">
        <div className="journey-inner">
          <h2 className="journey-heading">Experience</h2>

          <div className="journey-list">
            <div className="journey-item">
              <div className="journey-row">
                <div className="journey-time">Nov 2022 - Present</div>
                <div className="journey-role">Product Designer at</div>
                <div className="journey-tag journey-tag--soft">
                  <span className="journey-tag-dot" />
                  <span>Truworth Wellness</span>
                </div>
              </div>
              <p className="journey-desc">
                Truworth, India&apos;s leading Care &amp; Wellbeing Solutions Company, brings over 5 years
                of experience in the industry and has successfully implemented wellness programs at
                many top organizations across India. Our mission is to offer businesses a competitive
                advantage by fostering a comprehensive culture of health and wellbeing.
              </p>
            </div>
            <div className="journey-item">
              <div className="journey-row">
                <div className="journey-time">Apr 2021 - Nov 2022</div>
                <div className="journey-role">Graphic Designer at</div>
                <div className="journey-tag journey-tag--dark">
                  <span className="journey-tag-dot" />
                  <span>Purgesoft</span>
                </div>
              </div>
              <p className="journey-desc">
                Purgesoft is a software development company with delivery centers based in India, and
                it boasts a global presence.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="education">
        <div className="education-inner">
          <h2 className="education-heading">Education</h2>
          <div className="education-grid">
            <article className="education-card">
              <h3 className="education-degree">Bachelor of Design</h3>
              <p className="education-school">TGC Animation Multimedia, Jaipur</p>
              <p className="education-meta">2019 - 2021 · Malviya Nagar, Jaipur, Rajasthan</p>
            </article>
            <article className="education-card">
              <h3 className="education-degree">Master of Commerce</h3>
              <p className="education-school">Pandit Deendayal Upadhyaya Shekhawati University, Rajasthan</p>
              <p className="education-meta">2015 - 2018</p>
            </article>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="skills-section">
        <div className="skills-inner">
          <h2 className="skills-heading">Skills</h2>
          <div className="skills-grid">
            <div className="skills-block">
              <h3 className="skills-subhead">Soft skills</h3>
              <ul className="skills-dots">
                <li><span className="skills-label">Communication</span><span className="skills-dot-row"><span className="filled" /><span className="filled" /><span className="filled" /><span className="filled" /></span></li>
                <li><span className="skills-label">Teamwork</span><span className="skills-dot-row"><span className="filled" /><span className="filled" /><span className="filled" /><span className="empty" /></span></li>
                <li><span className="skills-label">Meeting deadlines</span><span className="skills-dot-row"><span className="filled" /><span className="filled" /><span className="filled" /><span className="empty" /></span></li>
                <li><span className="skills-label">Critical thinking</span><span className="skills-dot-row"><span className="filled" /><span className="filled" /><span className="filled" /><span className="filled" /></span></li>
              </ul>
            </div>
            <div className="skills-block">
              <h3 className="skills-subhead">Key skills</h3>
              <ul className="skills-tools">
                <li>Figma</li>
                <li>Adobe Photoshop</li>
                <li>Adobe Illustrator</li>
              </ul>
            </div>
            <div className="skills-block">
              <h3 className="skills-subhead">Language</h3>
              <div className="skills-lang">
                <div className="skills-lang-row">
                  <span className="skills-lang-name">Hindi</span>
                  <span className="skills-lang-bar"><span className="skills-lang-fill" style={{ width: '80%' }} /></span>
                </div>
                <div className="skills-lang-row">
                  <span className="skills-lang-name">English</span>
                  <span className="skills-lang-bar"><span className="skills-lang-fill" style={{ width: '72%' }} /></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="services" aria-label="How I work and services">
        <div className="services-inner">
          <h2 className="services-heading">How I Work</h2>
          <p className="services-intro">
            A lightweight, collaborative process — designed for clarity, momentum, and measurable outcomes.
          </p>

          <div className="process-grid">
            <article className="process-card">
              <div className="process-pill">01</div>
              <h3 className="process-title">Discover</h3>
              <p className="process-desc">Understand users, business goals, constraints, and current friction.</p>
            </article>
            <article className="process-card">
              <div className="process-pill">02</div>
              <h3 className="process-title">Define</h3>
              <p className="process-desc">Turn insights into clear problem statements, flows, and success metrics.</p>
            </article>
            <article className="process-card">
              <div className="process-pill">03</div>
              <h3 className="process-title">Design</h3>
              <p className="process-desc">Wireframes to polished UI — with a strong focus on craft and consistency.</p>
            </article>
            <article className="process-card">
              <div className="process-pill">04</div>
              <h3 className="process-title">Validate</h3>
              <p className="process-desc">Iterate with feedback, edge cases, and handoff-ready specs.</p>
            </article>
          </div>

          <h2 className="services-heading services-heading--secondary">Services</h2>
          <div className="services-grid">
            <article className="service-card">
              <h3 className="service-title">Product UX</h3>
              <p className="service-desc">User flows, information architecture, and interaction design.</p>
            </article>
            <article className="service-card">
              <h3 className="service-title">UI Design</h3>
              <p className="service-desc">Pixel-perfect interfaces with accessible, modern visual language.</p>
            </article>
            <article className="service-card">
              <h3 className="service-title">Design Systems</h3>
              <p className="service-desc">Components, tokens, and guidelines for fast, consistent shipping.</p>
            </article>
            <article className="service-card">
              <h3 className="service-title">UX Audit</h3>
              <p className="service-desc">Actionable improvements to usability, clarity, and conversion.</p>
            </article>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal className="catch-up" id="chat">
        <div className="catch-up-inner">
          <h2 className="catch-up-heading">Let&apos;s catch up</h2>
          <p className="catch-up-intro">
            Always happy to explore meaningful work, swap design stories, or
            <br />
            just chat about good design over a coffee.
          </p>
          <p className="catch-up-cta">
            Want to see more? Drop a message or call — I&apos;d love to connect.
          </p>
          <div className="catch-up-contact">
            <a href="mailto:Prachi6376sharma@gmail.com" className="catch-up-email">Prachi6376sharma@gmail.com</a>
            <span className="catch-up-sep">·</span>
            <a href="tel:+916376478301" className="catch-up-phone">637-647-8301</a>
            <span className="catch-up-sep">·</span>
            <span className="catch-up-loc">Vaishali Nagar, Jaipur, Rajasthan</span>
          </div>
          <div className="catch-up-buttons">
            <a
              href="https://wa.me/916376478301"
              target="_blank"
              rel="noopener noreferrer"
              className="catch-up-btn catch-up-btn--whatsapp"
            >
              <svg className="catch-up-btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
            <a href="tel:+916376478301" className="catch-up-btn catch-up-btn--call">
              <svg className="catch-up-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call
            </a>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal as="footer" className="site-footer">
        <div className="site-footer-inner">
          <p className="site-footer-copy">
            Copyright © 2026 Prachi Sharma. All rights reserved.
          </p>
          <p className="site-footer-links">
            <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noopener noreferrer">Linkedin</a>
            <span className="site-footer-dot" aria-hidden>·</span>
            <a href={NAUKRI_URL} target="_blank" rel="noopener noreferrer">Naukri</a>
          </p>
        </div>
      </ScrollReveal>

      <button
        type="button"
        className={`back-to-top${showBackToTop ? ' back-to-top--visible' : ''}`}
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={scrollToTop}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </>
  )
}

export default App
