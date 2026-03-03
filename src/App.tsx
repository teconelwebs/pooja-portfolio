import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [avatarError, setAvatarError] = useState(false)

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
            {avatarError ? (
              <div className="hero-avatar hero-avatar-placeholder" aria-hidden>
                P
              </div>
            ) : (
              <img
                src="/profile.jpg"
                alt="Prachi Sharma"
                className="hero-avatar"
                onError={() => setAvatarError(true)}
              />
            )}
            <div className="hero-speech">You can call me P :)</div>
          </div>

          <h1>Hey, I'm Prachi Sharma.</h1>
          <p className="hero-tagline">
            Your design partner, blending empathy, structure & clarity.
          </p>
          <p className="hero-desc">
            Crafting user-first experiences across B2B, wellness & beyond.
          </p>
          <p className="hero-location">Currently based in India.</p>

          <button type="button" className="hero-cta">
            Let's Catch Up
          </button>

          <div className="hero-availability">
            <span className="hero-availability-dot" aria-hidden />
            <span>Available for new project</span>
          </div>
        </div>
      </section>

      <section className="latest-work" id="work">
        <div className="latest-work-inner">
          <h2 className="latest-work-heading">My Latest Work</h2>

          <div className="work-grid">
            <article className="work-card">
              <div className="work-card-image work-card-image--unfold">
                <div className="work-badge">
                  <span className="work-badge-label">Nov 2024</span>
                </div>
              </div>
              <h3 className="work-card-title">Unfold: Designing Calm Through Chaos</h3>
              <p className="work-card-subtitle">
                3 Flows 5 Core Features 1 Unified Experience
              </p>
            </article>

            <article className="work-card">
              <div className="work-card-image work-card-image--system">
                <div className="work-badge">
                  <span className="work-badge-label">May 2023</span>
                </div>
              </div>
              <h3 className="work-card-title">Zero to System in 21 Days</h3>
              <p className="work-card-subtitle">
                60% Fewer UI Inconsistencies, 2× Faster Handoff
              </p>
            </article>

            <article className="work-card">
              <div className="work-card-image work-card-image--wevolve">
                <div className="work-badge">
                  <span className="work-badge-label">Oct 2022</span>
                </div>
              </div>
              <h3 className="work-card-title">Wevolve: From Silence to Support</h3>
              <p className="work-card-subtitle">
                Wireframing a Mental Wellness App for 20–30 Year Olds
              </p>
            </article>

            <article className="work-card">
              <div className="work-card-image work-card-image--listenloom">
                <div className="work-badge work-badge--dark">
                  <span className="work-badge-label">Coming Soon</span>
                </div>
              </div>
              <h3 className="work-card-title">Listenloom: Design Audit for Scale</h3>
              <p className="work-card-subtitle">
                Untangling UX at ListenLoom
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="screens-strip" aria-hidden="true">
        <div className="screens-strip-inner">
          <div className="screens-strip-track">
            <div className="screens-frame screens-frame--primary" />
            <div className="screens-frame screens-frame--dark" />
            <div className="screens-frame screens-frame--map" />
            <div className="screens-frame screens-frame--soft" />
            <div className="screens-frame screens-frame--accent" />

            {/* duplicated for seamless loop */}
            <div className="screens-frame screens-frame--primary" />
            <div className="screens-frame screens-frame--dark" />
            <div className="screens-frame screens-frame--map" />
            <div className="screens-frame screens-frame--soft" />
            <div className="screens-frame screens-frame--accent" />
          </div>
        </div>
      </section>

      <section className="about-more" id="about">
        <div className="about-more-inner">
          <h2 className="about-more-heading">A little more about me</h2>

          <div className="about-more-body">
            <p>
              I&apos;m Prachi, a UX/UI designer with a thing for pixels, purpose, and people. I&apos;ve
              worked on apps that support wellness, mental health, and everyday habits, and I obsess
              over making things intuitive and beautiful.
            </p>
            <p>
              From decoding stress through expert-led systems to tracking steps with joy, I believe
              good design should make your day smoother without trying too hard.
            </p>
            <p>
              Outside of design, you&apos;ll find me experimenting with moka pot brews, painting in
              bursts of color, or deep-diving into styling and self-expression.
            </p>
          </div>

          <div className="about-photos-row" aria-hidden="true">
            <div className="about-photo about-photo--warm" />
            <div className="about-photo about-photo--dessert" />
            <div className="about-photo about-photo--workspace" />
            <div className="about-photo about-photo--city" />
            <div className="about-photo about-photo--watch" />
            <div className="about-photo about-photo--evening" />
          </div>
        </div>
      </section>

      <section className="journey">
        <div className="journey-inner">
          <h2 className="journey-heading">My Journey</h2>

          <div className="journey-list">
            <div className="journey-row">
              <div className="journey-time">2025 - Present</div>
              <div className="journey-role">Member of</div>
              <div className="journey-tag journey-tag--mint">
                <span className="journey-tag-dot" />
                <span>Miniature</span>
              </div>
            </div>

            <div className="journey-row">
              <div className="journey-time">2023 - 2025</div>
              <div className="journey-role">Product Designer at</div>
              <div className="journey-tag journey-tag--soft">
                <span className="journey-tag-dot" />
                <span>Truworth Wellness</span>
              </div>
            </div>

            <div className="journey-row">
              <div className="journey-time">2021 - 2023</div>
              <div className="journey-role">UI/UX Designer at</div>
              <div className="journey-tag journey-tag--dark">
                <span className="journey-tag-dot" />
                <span>Innovative Aviation</span>
              </div>
            </div>

            <div className="journey-row">
              <div className="journey-time">2020</div>
              <div className="journey-role">Design Intern at</div>
              <div className="journey-tag journey-tag--purple">
                <span className="journey-tag-dot" />
                <span>CreateBytes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="testimonials-inner">
          <h2 className="testimonials-heading">What others say about me</h2>
          <div className="testimonials-track">
            <article className="testimonial-card">
              <p className="testimonial-text">
                I was impressed by Prachi&apos;s ability to deal with even the toughest clients —
                effortlessly. That skill often takes years to develop among consulting professionals,
                but it seemed to come perfectly naturally to her.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>KJ</div>
                <div>
                  <div className="testimonial-name">Keshav Jangid</div>
                  <div className="testimonial-title">Founder | Engineer</div>
                </div>
              </div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">
                Prachi played a pivotal role across multiple products from research to
                conceptualization. She turns ideas into visually compelling user-centered designs
                and brings out the best in people through thoughtful collaboration.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>PM</div>
                <div>
                  <div className="testimonial-name">Princi Malhan</div>
                  <div className="testimonial-title">Product Manager</div>
                </div>
              </div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">
                At NOZL Prachi quickly grasped design principles and applied them with clarity and
                intent. She proactively solved technical challenges, asked the right questions and
                consistently delivered high-quality user-focused work on time.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>AS</div>
                <div>
                  <div className="testimonial-name">Ashish Singh</div>
                  <div className="testimonial-title">Quality Analyst</div>
                </div>
              </div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">
                Prachi brings creativity, initiative and strong collaboration to every project. Her
                clear communication and problem-solving mindset made a real impact in our
                cross-functional team. She&apos;s a true asset.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>SK</div>
                <div>
                  <div className="testimonial-name">Sachin Kumar</div>
                  <div className="testimonial-title">Full Stack Developer</div>
                </div>
              </div>
            </article>
            {/* duplicated for seamless loop */}
            <article className="testimonial-card">
              <p className="testimonial-text">
                I was impressed by Prachi&apos;s ability to deal with even the toughest clients —
                effortlessly. That skill often takes years to develop among consulting professionals,
                but it seemed to come perfectly naturally to her.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>KJ</div>
                <div>
                  <div className="testimonial-name">Keshav Jangid</div>
                  <div className="testimonial-title">Founder | Engineer</div>
                </div>
              </div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">
                Prachi played a pivotal role across multiple products from research to
                conceptualization. She turns ideas into visually compelling user-centered designs
                and brings out the best in people through thoughtful collaboration.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>PM</div>
                <div>
                  <div className="testimonial-name">Princi Malhan</div>
                  <div className="testimonial-title">Product Manager</div>
                </div>
              </div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">
                At NOZL Prachi quickly grasped design principles and applied them with clarity and
                intent. She proactively solved technical challenges, asked the right questions and
                consistently delivered high-quality user-focused work on time.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>AS</div>
                <div>
                  <div className="testimonial-name">Ashish Singh</div>
                  <div className="testimonial-title">Quality Analyst</div>
                </div>
              </div>
            </article>
            <article className="testimonial-card">
              <p className="testimonial-text">
                Prachi brings creativity, initiative and strong collaboration to every project. Her
                clear communication and problem-solving mindset made a real impact in our
                cross-functional team. She&apos;s a true asset.
              </p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden>SK</div>
                <div>
                  <div className="testimonial-name">Sachin Kumar</div>
                  <div className="testimonial-title">Full Stack Developer</div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="catch-up" id="chat">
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
          <div className="catch-up-buttons">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="catch-up-btn catch-up-btn--whatsapp"
            >
              <svg className="catch-up-btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
            <a href="tel:+919876543210" className="catch-up-btn catch-up-btn--call">
              <svg className="catch-up-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p className="site-footer-copy">
            Copyright © 2025 Prachi Sharma. All rights reserved.
          </p>
          <p className="site-footer-links">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">Linkedin</a>
            <span className="site-footer-dot" aria-hidden>·</span>
            <a href="https://behance.net" target="_blank" rel="noopener noreferrer">Behance</a>
            <span className="site-footer-dot" aria-hidden>·</span>
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">Dribbble</a>
            <span className="site-footer-dot" aria-hidden>·</span>
            <a href="https://medium.com" target="_blank" rel="noopener noreferrer">Medium</a>
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
