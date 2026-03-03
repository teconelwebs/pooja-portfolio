import { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [avatarError, setAvatarError] = useState(false)

  return (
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
  )
}

export default App
