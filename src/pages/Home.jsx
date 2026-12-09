import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../hooks/useLanguage.js'
import { translations } from '../i18n/translations.js'
import './Home.css'

const PORTRAIT_CARDS = [
  { id: 0, src: '/images/vane_img_1.jpg', imgClass: 'hero__photo-img--primary' },
  { id: 1, src: '/images/Vane_home_v5.png', imgClass: 'hero__photo-img--secondary' },
]

function Home() {
  const [frontCardId, setFrontCardId] = useState(0)
  const [isSwapping, setIsSwapping] = useState(false)
  const swapTimerRef = useRef(null)
  const { lang } = useLanguage()
  const t = translations[lang]

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) {
        window.clearTimeout(swapTimerRef.current)
      }
    }
  }, [])

  const handlePhotoSwap = () => {
    if (isSwapping) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFrontCardId((prev) => (prev === 0 ? 1 : 0))
      return
    }

    setFrontCardId((prev) => (prev === 0 ? 1 : 0))
    setIsSwapping(true)
    swapTimerRef.current = window.setTimeout(() => {
      setIsSwapping(false)
      swapTimerRef.current = null
    }, 580)
  }

  return (
    <div className="home page">
      {/* ── Hero Section ── */}
      <section className="hero">
        <div className="container">
          <div className="hero__visual-row">
            {/* LEFT: Typographic hierarchy */}
            <div className="hero__content">
              <p className="hero__greeting">{t.home.greeting}</p>

              <h1 className="hero__title">
                <span className="hero__title-line">{t.home.titleLine1}</span>
                <span className="hero__title-line">{t.home.titleLine2}</span>
              </h1>

              <p className="hero__role">{t.home.role}</p>
            </div>

            {/* RIGHT: Interactive double portrait card stack (HyperFrames choreography) */}
            <div className="hero__visual">
              <button
                type="button"
                className={`hero__photo-stack${isSwapping ? ' hero__photo-stack--swapping' : ''}`}
                onClick={handlePhotoSwap}
                aria-label={t.home.photoSwapLabel}
                aria-pressed={frontCardId === 1}
              >
                {PORTRAIT_CARDS.map((card) => {
                  const isFront = frontCardId === card.id
                  const cardClasses = [
                    'hero__photo-card',
                    isFront ? 'hero__photo-card--front' : 'hero__photo-card--back',
                    isSwapping
                      ? isFront
                        ? 'hero__photo-card--to-front'
                        : 'hero__photo-card--to-back'
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')

                  return (
                    <span key={card.id} className={cardClasses}>
                      <img
                        src={card.src}
                        alt={isFront ? t.home.photoAltFront : ''}
                        aria-hidden={!isFront}
                        className={`hero__photo-img ${card.imgClass}`}
                        draggable="false"
                      />
                      <span className="hero__photo-tint" aria-hidden="true" />
                    </span>
                  )
                })}
              </button>
            </div>
          </div>

          {/* BELOW: Description */}
          <div className="hero__description">
            <p className="hero__subtitle">
              {t.home.description1}
            </p>
            <p className="hero__subtitle" dangerouslySetInnerHTML={{ __html: t.home.description2 }}>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
