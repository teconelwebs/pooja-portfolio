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
                src="/image.png"
                alt="Prachi Sharma"
                className="hero-avatar"
                onError={() => setAvatarError(true)}
              />
            )}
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
                <svg className="work-card-icon" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                  <path d="M20 40 Q40 20 60 40 T100 40" opacity="0.6" />
                  <path d="M25 50 Q45 30 65 50 T95 50" opacity="0.4" />
                  <circle cx="60" cy="40" r="12" opacity="0.5" />
                  <path d="M30 65 L50 45 L70 55 L90 35" opacity="0.35" />
                </svg>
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
                <svg className="work-card-icon work-card-icon--light" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                  <rect x="15" y="15" width="35" height="25" rx="2" opacity="0.5" />
                  <rect x="70" y="15" width="35" height="25" rx="2" opacity="0.5" />
                  <rect x="15" y="48" width="35" height="22" rx="2" opacity="0.4" />
                  <rect x="70" y="48" width="35" height="22" rx="2" opacity="0.4" />
                  <line x1="50" y1="27" x2="60" y2="27" opacity="0.6" />
                  <line x1="50" y1="59" x2="60" y2="59" opacity="0.5" />
                </svg>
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
                <svg className="work-card-icon" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                  <path d="M60 15 C35 15 20 40 20 55 C20 65 35 72 60 72 C85 72 100 65 100 55 C100 40 85 15 60 15 Z" opacity="0.5" />
                  <path d="M60 28 L60 58 M45 43 L75 43" opacity="0.4" />
                  <path d="M95 25 Q105 40 95 55" opacity="0.35" />
                  <circle cx="60" cy="43" r="8" opacity="0.3" />
                </svg>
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
                <svg className="work-card-icon work-card-icon--light" viewBox="0 0 120 80" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                  <circle cx="55" cy="38" r="18" opacity="0.5" />
                  <path d="M70 25 L85 10 L85 22 L70 38 L55 38" opacity="0.6" />
                  <rect x="25" y="50" width="50" height="6" rx="1" opacity="0.4" />
                  <rect x="25" y="60" width="35" height="6" rx="1" opacity="0.35" />
                </svg>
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
            <div className="screens-frame screens-frame--primary">
              <svg className="screens-frame-icon screens-frame-icon--light" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M12 36l8-24 4 12 4-12 8 24" strokeLinecap="round" strokeLinejoin="round" /><path d="M16 28h16" /></svg>
            </div>
            <div className="screens-frame screens-frame--dark">
              <svg className="screens-frame-icon screens-frame-icon--light" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="8" y="8" width="14" height="14" rx="2" /><rect x="26" y="8" width="14" height="14" rx="2" /><rect x="8" y="26" width="14" height="14" rx="2" /><rect x="26" y="26" width="14" height="14" rx="2" /></svg>
            </div>
            <div className="screens-frame screens-frame--map">
              <svg className="screens-frame-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M24 8v32M8 24h32" strokeDasharray="2 2" /><circle cx="24" cy="24" r="6" /></svg>
            </div>
            <div className="screens-frame screens-frame--soft">
              <svg className="screens-frame-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><circle cx="24" cy="18" r="6" /><path d="M12 42c0-6.6 5.4-12 12-12s12 5.4 12 12" /></svg>
            </div>
            <div className="screens-frame screens-frame--accent">
              <svg className="screens-frame-icon screens-frame-icon--light" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M24 4l4 12h12l-10 8 4 12-10-8-10 8 4-12-10-8h12L24 4z" /></svg>
            </div>

            {/* duplicated for seamless loop */}
            <div className="screens-frame screens-frame--primary">
              <svg className="screens-frame-icon screens-frame-icon--light" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M12 36l8-24 4 12 4-12 8 24" strokeLinecap="round" strokeLinejoin="round" /><path d="M16 28h16" /></svg>
            </div>
            <div className="screens-frame screens-frame--dark">
              <svg className="screens-frame-icon screens-frame-icon--light" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="8" y="8" width="14" height="14" rx="2" /><rect x="26" y="8" width="14" height="14" rx="2" /><rect x="8" y="26" width="14" height="14" rx="2" /><rect x="26" y="26" width="14" height="14" rx="2" /></svg>
            </div>
            <div className="screens-frame screens-frame--map">
              <svg className="screens-frame-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M24 8v32M8 24h32" strokeDasharray="2 2" /><circle cx="24" cy="24" r="6" /></svg>
            </div>
            <div className="screens-frame screens-frame--soft">
              <svg className="screens-frame-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><circle cx="24" cy="18" r="6" /><path d="M12 42c0-6.6 5.4-12 12-12s12 5.4 12 12" /></svg>
            </div>
            <div className="screens-frame screens-frame--accent">
              <svg className="screens-frame-icon screens-frame-icon--light" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><path d="M24 4l4 12h12l-10 8 4 12-10-8-10 8 4-12-10-8h12L24 4z" /></svg>
            </div>
          </div>
        </div>
      </section>

      <section className="about-more" id="about">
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

          <div className="about-photos-row" aria-hidden="true">
            <div className="about-photo about-photo--warm">
              <svg className="about-photo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1" /><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>
            </div>
            <div className="about-photo about-photo--dessert">
              <svg className="about-photo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
            </div>
            <div className="about-photo about-photo--workspace">
              <svg className="about-photo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
            </div>
            <div className="about-photo about-photo--city">
              <svg className="about-photo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
            </div>
            <div className="about-photo about-photo--watch">
              <svg className="about-photo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
            </div>
            <div className="about-photo about-photo--evening">
              <svg className="about-photo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" /></svg>
            </div>
          </div>
        </div>
      </section>

      <section className="journey" id="resume">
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
      </section>

      <section className="education">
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
      </section>

      <section className="skills-section">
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
