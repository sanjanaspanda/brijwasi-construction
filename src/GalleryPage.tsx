import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate } from 'animejs'
import gsap from 'gsap'

import gallery2 from './site-assets/image2-DnwaVOS0.jpeg'
import gallery3 from './site-assets/image3-YhXCLxDq.jpeg'
import gallery4 from './site-assets/image4-B1mFTSfQ.jpeg'
import gallery5 from './site-assets/image5-BISFBv2t.jpeg'
import gallery6 from './site-assets/image6-CL0bdFAH.jpeg'
import gallery7 from './site-assets/image7-TGCT9Dom.jpeg'
import gallery8 from './site-assets/image8-BbntcNgv.jpeg'
import gallery9 from './site-assets/image9-BUBa8tOM.jpeg'
import logoDark from './site-assets/logo-D8WJRj9d.png'

type Theme = 'light' | 'dark'
type GalleryItem =
  | { type: 'image'; src: string }
  | { type: 'video'; src: string }

const galleryItems: GalleryItem[] = [
  { type: 'image', src: gallery2 },
  { type: 'image', src: gallery3 },
  { type: 'image', src: gallery4 },
  { type: 'image', src: gallery5 },
  { type: 'image', src: gallery6 },
  { type: 'image', src: gallery7 },
  { type: 'image', src: gallery8 },
  { type: 'image', src: gallery9 },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/djxtrnsu2/video/upload/v1777572152/WhatsApp_Video_2026-04-30_at_23.21.20_3_dtxcq9.mp4',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/djxtrnsu2/video/upload/q_auto/f_auto/v1777572150/WhatsApp_Video_2026-04-30_at_23.21.20_6_hidz8k.mp4',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/djxtrnsu2/video/upload/q_auto/f_auto/v1777572150/WhatsApp_Video_2026-04-30_at_23.21.20_4_vtwsk2.mp4',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/djxtrnsu2/video/upload/v1777572148/WhatsApp_Video_2026-04-30_at_23.21.20_2_ow80kr.mp4',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/djxtrnsu2/video/upload/q_auto/f_auto/v1777572148/WhatsApp_Video_2026-04-30_at_23.21.20_1_co0qsh.mp4',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/djxtrnsu2/video/upload/v1777572146/WhatsApp_Video_2026-04-30_at_23.21.20_5_ghjoza.mp4',
  },
  {
    type: 'video',
    src: 'https://res.cloudinary.com/djxtrnsu2/video/upload/v1777572145/WhatsApp_Video_2026-04-30_at_23.21.20_glml0i.mp4',
  },
]

function GalleryPage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const themeToggleRef = useRef<HTMLButtonElement>(null)
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState<number | null>(null)
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = window.localStorage.getItem('brijwasi-theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('brijwasi-theme', theme)

    if (
      themeToggleRef.current &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      animate(themeToggleRef.current, {
        scale: [0.96, 1],
        duration: 420,
        ease: 'outCubic',
      })
    }
  }, [theme])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const context = gsap.context(() => {
      gsap.from('.gallery-page-hero .eyebrow, .gallery-page-hero h1, .gallery-page-hero p, .gallery-page-actions', {
        y: 30,
        autoAlpha: 0,
        filter: 'blur(10px)',
        duration: 1,
        stagger: 0.08,
        ease: 'expo.out',
      })

      gsap.from('.gallery-page-card', {
        y: 44,
        autoAlpha: 0,
        filter: 'blur(10px)',
        scale: 0.96,
        rotateX: 7,
        duration: 1,
        stagger: 0.045,
        ease: 'expo.out',
        delay: 0.18,
      })
    }, rootRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (selectedGalleryIndex === null) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedGalleryIndex(null)
      }

      if (event.key === 'ArrowRight') {
        setSelectedGalleryIndex((current) =>
          current === null ? current : (current + 1) % galleryItems.length,
        )
      }

      if (event.key === 'ArrowLeft') {
        setSelectedGalleryIndex((current) =>
          current === null
            ? current
            : (current - 1 + galleryItems.length) % galleryItems.length,
        )
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedGalleryIndex])

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app-shell gallery-route" ref={rootRef}>
      <header className="site-header site-header--solid">
        <div className="container site-header__inner">
          <a className="logo-button" href="/" aria-label="Go to home">
            <img src={logoDark} alt="Brijwasi Construction" />
          </a>

          <nav className="desktop-nav" aria-label="Gallery page">
            <a className="desktop-nav__link" href="/">
              Home
            </a>
            <a className="desktop-nav__link" href="/#projects">
              Projects
            </a>
            <a className="desktop-nav__link" href="/#contact">
              Contact
            </a>
          </nav>

          <button
            ref={themeToggleRef}
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            aria-pressed={theme === 'dark'}
          >
            <span className="theme-toggle__icon" aria-hidden="true">
              <span />
            </span>
            <span className="theme-toggle__label">
              {theme === 'light' ? 'Light' : 'Dark'}
            </span>
          </button>
        </div>
      </header>

      <main>
        <section className="gallery-page-hero">
          <div className="container">
            <p className="eyebrow">Gallery</p>
            <h1>Project visuals, site details, and execution snapshots.</h1>
            <p>
              Browse the full Brijwasi Construction media collection across
              interiors, fit-outs, electrical trunking, portfolio work, and team
              coordination.
            </p>
            <div className="gallery-page-actions">
              <a className="button button--primary" href="/#contact">
                Start Project
              </a>
              <a className="button button--secondary" href="/">
                Back Home
              </a>
            </div>
          </div>
        </section>

        <section className="section section--muted gallery-page">
          <div className="container">
            <div className="gallery-page-grid">
              {galleryItems.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  className={`gallery-page-card ${item.type === 'video' ? 'gallery-page-card--video' : ''}`}
                  onClick={() => setSelectedGalleryIndex(index)}
                >
                  {item.type === 'image' ? (
                    <img src={item.src} alt="" />
                  ) : (
                    <>
                      <video src={item.src} muted playsInline preload="metadata" />
                      <span className="gallery-page-card__play" aria-hidden="true" />
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      {selectedGalleryIndex !== null ? (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setSelectedGalleryIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox__close"
            onClick={() => setSelectedGalleryIndex(null)}
            aria-label="Close gallery preview"
          >
            Close
          </button>
          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation()
              setSelectedGalleryIndex(
                (selectedGalleryIndex - 1 + galleryItems.length) % galleryItems.length,
              )
            }}
            aria-label="Previous image"
          >
            Prev
          </button>
          <figure
            className="gallery-lightbox__panel"
            onClick={(event) => event.stopPropagation()}
          >
            {galleryItems[selectedGalleryIndex].type === 'image' ? (
              <img src={galleryItems[selectedGalleryIndex].src} alt="" />
            ) : (
              <video
                src={galleryItems[selectedGalleryIndex].src}
                controls
                autoPlay
                playsInline
              />
            )}
          </figure>
          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation()
              setSelectedGalleryIndex((selectedGalleryIndex + 1) % galleryItems.length)
            }}
            aria-label="Next image"
          >
            Next
          </button>
        </div>
      ) : null}
    </div>
  )
}

export default GalleryPage
