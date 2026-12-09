import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../hooks/useLanguage.js'
import { translations } from '../i18n/translations.js'
import './Navbar.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { lang, toggleLanguage } = useLanguage()
  const t = translations[lang]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      id="navbar"
      className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
    >
      <Link to="/" className="navbar__brand">
        Vanesa L. Vasquez
      </Link>

      <div className="navbar__actions">
        <div className="navbar__socials" role="group" aria-label={t.nav.socialAria}>
          <a
            href="https://www.linkedin.com/in/vanesa-vasquez/"
            className="navbar__social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.linkedinAria}
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="https://github.com/vanesavasquez"
            className="navbar__social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.githubAria}
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://www.behance.net/vanesaledee064"
            className="navbar__social-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.behanceAria}
            title="Behance"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 18v-12h4.5a3 3 0 0 1 0 6a3 3 0 0 1 0 6h-4.5" />
              <path d="M3 12h4.5" />
              <path d="M14 13h7a3.5 3.5 0 0 0-7 0v2a3.5 3.5 0 0 0 6.64 1" />
              <path d="M16 6h3" />
            </svg>
          </a>
        </div>

        <div className="navbar__lang-toggle">
          <button
            className={`navbar__lang-btn${lang === 'es' ? ' navbar__lang-btn--active' : ''}`}
            onClick={() => lang !== 'es' && toggleLanguage()}
            aria-label="Español"
            aria-pressed={lang === 'es'}
          >
            ES
          </button>
          <span className="navbar__lang-sep" aria-hidden="true">|</span>
          <button
            className={`navbar__lang-btn${lang === 'en' ? ' navbar__lang-btn--active' : ''}`}
            onClick={() => lang !== 'en' && toggleLanguage()}
            aria-label="English"
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
