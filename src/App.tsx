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
    </>
  )
}

export default App
