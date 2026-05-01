import { startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { getProject } from '@theatre/core'
import { animate, stagger } from 'animejs'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

import aboutImage from './site-assets/about-construction-DrsJPNaV.jpg'
import heroImage from './site-assets/hero-construction-j3MrnESR.jpg'
import gallery1 from './site-assets/image1-B8_K_CdH.jpeg'
import logoDark from './site-assets/logo-D8WJRj9d.png'
import logoLight from './site-assets/logo-light-C1ZcOPXt.png'
import project1 from './site-assets/project-1-B9TMhIrp.jpg'
import project2 from './site-assets/project-2-CIXha6u0.jpg'
import project3 from './site-assets/project-3-B-OcLzKb.jpg'
import project4 from './site-assets/project-4-B189w7Z_.jpg'
import project5 from './site-assets/project-5-DGW20BF_.jpg'
import project6 from './site-assets/project-6-C6k_hVVV.jpg'
import trunkingImage from './site-assets/service-trunking-BJ4381L-.jpg'
import statsBackground from './site-assets/stats-bg-CFzK_Mrl.jpg'
import teamImage from './site-assets/team-office-CjqlpX1V.jpg'

type SectionId =
  | 'home'
  | 'services'
  | 'projects'
  | 'about'
  | 'process'
  | 'contact'

type FormStatus =
  | { type: 'idle'; message: string }
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }

type ContactForm = {
  name: string
  email: string
  phone: string
  projectType: string
  message: string
}

type Theme = 'light' | 'dark'

const navItems: Array<{ id: SectionId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]

const serviceHighlights = [
  {
    title: 'In-House Execution',
    text: 'No subcontracting. A 40+ member in-house team handles planning, site execution, supervision, and handover.',
    metric: '40+ staff',
  },
  {
    title: 'Large Project Capability',
    text: 'Premium commercial and residential scopes delivered across fit-outs, interiors, and electrical trunking.',
    metric: 'Rs. 40L to 1Cr+',
  },
  {
    title: 'Timeline & Cost Clarity',
    text: 'Transparent budgeting and disciplined timelines keep project teams aligned from feasibility to delivery.',
    metric: '83+ projects',
  },
  {
    title: 'Audit-Ready Documentation',
    text: 'Safety, quality, and compliance documentation prepared for corporate audits and stakeholder reviews.',
    metric: '5 core markets',
  },
]

const featuredServices = [
  {
    title: 'Comprehensive Interior Design',
    image: aboutImage,
    copy: 'Premium interior planning and execution for modern residential and commercial developments.',
    bullets: ['Layout coordination', 'Material specifications', 'Premium finishes'],
  },
  {
    title: 'Fit-Out Execution',
    image: teamImage,
    copy: 'End-to-end fit-out delivery with an in-house team, transparent planning, and quality supervision.',
    bullets: ['Planning to handover', 'Timeline control', 'Quality checks'],
  },
  {
    title: 'Electrical Trunking Projects',
    image: trunkingImage,
    copy: 'Clean, durable electrical trunking packages for premium developments and commercial complexes.',
    bullets: ['Safe installation', 'Compliance support', 'Service-ready routing'],
  },
]

const projectCards = [
  {
    title: 'Siddhivinayak Habitats',
    image: project1,
    tag: 'Ongoing',
    location: 'Shivaji Park, Mumbai',
    value: 'Rs. 1+ Crore',
    description: 'Flagship luxury residential towers with premium finishes and smart home integration.',
  },
  {
    title: 'Prabhadevi Lodha',
    image: project2,
    tag: 'Completed',
    location: 'Prabhadevi, Mumbai',
    value: 'Rs. 85 Lakhs',
    description: 'Premium residential tower with luxury interior finishing.',
  },
  {
    title: 'Lodha Premium Tower',
    image: project3,
    tag: 'Completed',
    location: 'Prabhadevi, Mumbai',
    value: 'Rs. 78 Lakhs',
    description: 'High-end commercial interior design with world-class finishes and modern workspace solutions.',
  },
  {
    title: 'Pune Ethopia',
    image: project4,
    tag: 'Completed',
    location: 'Pune',
    value: 'Rs. 78 Lakhs',
    description: 'Commercial complex interior with IoT-enabled smart building features.',
  },
  {
    title: 'Pune MG Road',
    image: project5,
    tag: 'Completed',
    location: 'MG Road, Pune',
    value: 'Rs. 72 Lakhs',
    description: 'Commercial complex interior design with smart building integration.',
  },
  {
    title: 'Raheja Willow',
    image: project6,
    tag: 'Completed',
    location: 'Kandivali, Mumbai',
    value: 'Rs. 65 Lakhs',
    description: 'Complete interior design and fit-out for a premium residential complex.',
  },
  {
    title: 'Ahmedabad Chandkheda',
    image: gallery1,
    tag: 'Completed',
    location: 'Ahmedabad',
    value: 'Rs. 55 Lakhs',
    description: 'Modern commercial interior with future-ready workspace design.',
  },
]

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Feasibility',
    text: 'Site assessment and requirement gathering define the scope, constraints, and delivery path.',
  },
  {
    step: '02',
    title: 'Design Coordination',
    text: 'Layouts, material specifications, and design expectations are aligned before execution begins.',
  },
  {
    step: '03',
    title: 'Cost & Planning',
    text: 'Transparent budgeting, procurement planning, and timeline commitments are locked in.',
  },
  {
    step: '04',
    title: 'Execution',
    text: 'Professional installation is carried out by the in-house team with safety and quality protocols.',
  },
  {
    step: '05',
    title: 'Handover & Support',
    text: 'Testing, documentation, final checks, and post-completion support close the project responsibly.',
  },
]

const locations = [
  { city: 'Mumbai', region: 'Primary operations hub', coverage: 'Maharashtra' },
  { city: 'Pune', region: 'Commercial and residential fit-outs', coverage: 'Maharashtra' },
  { city: 'Ahmedabad', region: 'Commercial interior execution', coverage: 'Gujarat' },
  { city: 'Thane', region: 'Tower and complex interior packages', coverage: 'Maharashtra' },
  { city: 'Navi Mumbai', region: 'Commercial and trunking support', coverage: 'Maharashtra' },
]

const contactDetails = [
  {
    title: 'Primary Office',
    lines: [
      'Shop no 2, Haresh Mahesh Bhuvan',
      'Tulsi Pipe Road, Senapati Bapat Marg',
      'Opp Mahim Railway Station, Mahim West',
      'Mumbai 400016',
    ],
  },
  {
    title: 'Phone',
    lines: ['+91 9833616551', '+91 9322912898'],
  },
  {
    title: 'Email',
    lines: ['fmbrijwasi@rediffmail.com'],
  },
  {
    title: 'Working Hours',
    lines: ['10:00 AM - 8:00 PM'],
  },
]

const contactBenefits = [
  'Site feasibility review',
  'Transparent project budgeting',
  'Compliance-ready documentation',
]

const emailConfig = {
  publicKey: 'iNMSAXYmjKj8dM372',
  serviceId: 'service_q20q7gx',
  templateId: 'template_mxllrxg',
}

const initialForm: ContactForm = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  message: '',
}

gsap.registerPlugin(ScrollTrigger)

function App() {
  const rootRef = useRef<HTMLDivElement>(null)
  const heroCopyRef = useRef<HTMLDivElement>(null)
  const heroVisualRef = useRef<HTMLDivElement>(null)
  const heroCardRef = useRef<HTMLDivElement>(null)
  const themeToggleRef = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerSolid, setHeaderSolid] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId>('home')
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return 'light'
    }

    const savedTheme = window.localStorage.getItem('brijwasi-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState<ContactForm>(initialForm)
  const [formStatus, setFormStatus] = useState<FormStatus>({
    type: 'idle',
    message: '',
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

  useEffect(() => {
    const handleScroll = () => {
      setHeaderSolid(window.scrollY > 48)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)

        if (visible[0]?.target.id) {
          startTransition(() => {
            setActiveSection(visible[0].target.id as SectionId)
          })
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.2, 0.35, 0.5, 0.7],
      },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set('[data-reveal]', { autoAlpha: 1, x: 0, y: 0, clearProps: 'all' })
      return
    }

    const context = gsap.context(() => {
      const revealElements = gsap.utils.toArray<HTMLElement>('[data-reveal]')

      revealElements.forEach((element) => {
        const fromRight = element.dataset.reveal === 'right'
        const fromLeft = element.dataset.reveal === 'left'

        gsap.fromTo(
          element,
          {
            autoAlpha: 0,
            filter: 'blur(10px)',
            rotateX: fromRight || fromLeft ? 0 : 7,
            scale: 0.96,
            x: fromRight ? 52 : fromLeft ? -52 : 0,
            y: fromRight || fromLeft ? 0 : 44,
          },
          {
            autoAlpha: 1,
            filter: 'blur(0px)',
            rotateX: 0,
            scale: 1,
            x: 0,
            y: 0,
            duration: 1.05,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })

      gsap.utils
        .toArray<HTMLElement>(
          '.highlight-grid, .service-grid, .project-grid, .process-grid, .location-grid, .gallery-page-grid',
        )
        .forEach((grid) => {
          const children = gsap.utils.toArray<HTMLElement>('[data-reveal]', grid)

          gsap.fromTo(
            children,
            {
              transformOrigin: '50% 70%',
            },
            {
              keyframes: {
                scale: [0.96, 1.015, 1],
                rotateZ: [-0.35, 0.2, 0],
              },
              duration: 0.9,
              stagger: 0.065,
              ease: 'back.out(1.45)',
              scrollTrigger: {
                trigger: grid,
                start: 'top 82%',
                once: true,
              },
            },
          )
        })

      gsap.to('.hero-section__bg', {
        backgroundPosition: '90px 55px',
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.utils
        .toArray<HTMLImageElement>('.project-card img, .service-card img, .gallery-page-card img')
        .forEach((image) => {
          gsap.fromTo(
            image,
            { scale: 1 },
            {
              scale: 1.06,
              ease: 'none',
              scrollTrigger: {
                trigger: image,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            },
          )
        })
    }, rootRef)

    return () => context.revert()
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const context = gsap.context(() => {
      gsap.from('.site-header', {
        y: -18,
        autoAlpha: 0,
        duration: 0.7,
        ease: 'power3.out',
      })

      gsap.from('.hero-copy .eyebrow, .hero-copy h1, .hero-copy__lead, .hero-actions, .hero-points', {
        y: 34,
        autoAlpha: 0,
        filter: 'blur(12px)',
        duration: 1,
        stagger: 0.09,
        ease: 'expo.out',
        delay: 0.18,
      })

      gsap.from('.hero-visual img', {
        clipPath: 'inset(12% 12% 12% 12% round 2rem)',
        duration: 1.25,
        ease: 'expo.out',
        delay: 0.26,
      })

      gsap.from('.hero-card', {
        y: 34,
        rotate: -2,
        autoAlpha: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        delay: 0.62,
      })

      gsap.to('.hero-card', {
        y: '-=10',
        rotate: 0.65,
        duration: 2.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      gsap.to('.hero-visual img', {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
        },
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((stat) => {
        const target = Number(stat.dataset.count ?? 0)
        const suffix = stat.dataset.suffix ?? '+'
        const counter = { value: 0 }

        gsap.to(counter, {
          value: target,
          duration: 1.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stat,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            stat.textContent = `${Math.round(counter.value)}${suffix}`
          },
        })
      })
    }, rootRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.service-card, .project-card, .highlight-card, .location-card, .gallery-page-card',
      ),
    )
    const buttons = Array.from(document.querySelectorAll<HTMLElement>('.button'))
    const cleanups: Array<() => void> = []

    cards.forEach((card) => {
      const onMove = (event: MouseEvent) => {
        const rect = card.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5

        gsap.to(card, {
          rotateY: x * 5,
          rotateX: y * -5,
          y: -6,
          duration: 0.35,
          ease: 'power2.out',
        })
      }

      const onLeave = () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          duration: 0.45,
          ease: 'elastic.out(1, 0.55)',
        })
      }

      card.addEventListener('mousemove', onMove)
      card.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove)
        card.removeEventListener('mouseleave', onLeave)
      })
    })

    buttons.forEach((button) => {
      const onEnter = () => {
        animate(button, {
          scale: 1.035,
          duration: 260,
          ease: 'outBack',
        })
      }

      const onLeave = () => {
        animate(button, {
          scale: 1,
          duration: 320,
          ease: 'outCubic',
        })
      }

      button.addEventListener('mouseenter', onEnter)
      button.addEventListener('mouseleave', onLeave)
      cleanups.push(() => {
        button.removeEventListener('mouseenter', onEnter)
        button.removeEventListener('mouseleave', onLeave)
      })
    })

    return () => cleanups.forEach((cleanup) => cleanup())
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const sheet = getProject('Brijwasi Motion').sheet('Landing Scene')
    const heroDirector = sheet.object('Hero Director', {
      progress: 0,
      visualLift: 34,
      cardLift: 18,
      imageScale: 1.04,
    })

    const applyHeroValues = (values: typeof heroDirector.value) => {
      const progress = Number(values.progress)
      const visualLift = Number(values.visualLift)
      const cardLift = Number(values.cardLift)
      const imageScale = Number(values.imageScale)

      gsap.set(heroCopyRef.current, {
        autoAlpha: progress,
        y: (1 - progress) * 24,
      })
      gsap.set(heroVisualRef.current, {
        autoAlpha: progress,
        x: (1 - progress) * visualLift,
        scale: imageScale,
      })
      gsap.set(heroCardRef.current, {
        autoAlpha: Math.min(1, progress * 1.35),
        y: (1 - progress) * cardLift,
      })
    }

    const unsubscribe = heroDirector.onValuesChange(applyHeroValues)
    const theatreValues = {
      progress: 0,
      visualLift: 34,
      cardLift: 18,
      imageScale: 1.04,
    }

    const tween = gsap.to(theatreValues, {
      progress: 1,
      visualLift: 0,
      cardLift: 0,
      imageScale: 1,
      duration: 1.35,
      delay: 0.08,
      ease: 'power3.out',
      onUpdate: () => {
        heroDirector.initialValue = theatreValues
      },
      onComplete: () => {
        heroDirector.initialValue = {
          progress: 1,
          visualLift: 0,
          cardLift: 0,
          imageScale: 1,
        }
      },
    })

    return () => {
      tween.kill()
      unsubscribe()
    }
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    animate('.hero-points span', {
      opacity: [0, 1],
      y: [10, 0],
      delay: stagger(80, { start: 500 }),
      duration: 680,
      ease: 'outCubic',
    })
  }, [])

  const completedProjectCount = useMemo(() => '83+', [])

  const scrollToSection = (sectionId: SectionId) => {
    const target = document.getElementById(sectionId)
    if (!target) {
      return
    }

    const top = target.getBoundingClientRect().top + window.scrollY - 84
    window.scrollTo({ top, behavior: 'smooth' })
    setMenuOpen(false)
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!form.name || !form.email || !form.phone || !form.message) {
      setFormStatus({
        type: 'error',
        message: 'Please fill in all required fields before sending your message.',
      })
      return
    }

    setSubmitting(true)
    setFormStatus({ type: 'idle', message: '' })

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: emailConfig.publicKey,
          service_id: emailConfig.serviceId,
          template_id: emailConfig.templateId,
          template_params: {
            to_email: 'Fmbrijwasi@rediffmail.com',
            from_email: form.email,
            from_name: form.name,
            phone: form.phone,
            project_type: form.projectType || 'Not specified',
            message: form.message,
          },
        }),
      })

      if (!response.ok) {
        throw new Error('Email service request failed')
      }

      setForm(initialForm)
      setFormStatus({
        type: 'success',
        message: "Message sent successfully. We'll get back to you within 24 hours.",
      })
    } catch {
      setFormStatus({
        type: 'error',
        message: 'Unable to send the message right now. Please try again a little later.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="app-shell" ref={rootRef}>
      <header className={`site-header ${headerSolid ? 'site-header--solid' : ''}`}>
        <div className="container site-header__inner">
          <button
            className="logo-button"
            type="button"
            onClick={() => scrollToSection('home')}
            aria-label="Go to home"
          >
            <img
              src={headerSolid ? logoDark : logoLight}
              alt="Brijwasi Construction"
            />
          </button>

          <nav className="desktop-nav" aria-label="Primary">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <a className="desktop-nav__link" href="/gallery.html">
            Gallery
          </a>

          <div className="site-header__actions">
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

            <button
              type="button"
              className="button button--ghost desktop-only"
              onClick={() => scrollToSection('contact')}
            >
              Start Project
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}>
          <div className="container mobile-nav__inner">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
            <a href="/gallery.html">Gallery</a>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-section__bg" />
          <div className="container hero-grid">
            <div className="hero-copy" ref={heroCopyRef}>
              <p className="eyebrow">Infrastructure Excellence Hub</p>
              <h1>
                Infrastructure excellence for premium
                <span> interior and trunking projects.</span>
              </h1>
              <p className="hero-copy__lead">
                Brijwasi Construction has delivered comprehensive interior design,
                fit-outs, and electrical trunking projects since 2005 for premium
                commercial and residential developments.
              </p>

              <div className="hero-actions">
                <button
                  type="button"
                  className="button button--primary"
                  onClick={() => scrollToSection('contact')}
                >
                  Get Free Consultation
                </button>
                <button
                  type="button"
                  className="button button--secondary"
                  onClick={() => scrollToSection('projects')}
                >
                  View Projects
                </button>
              </div>

              <div className="hero-points">
                <span>Established in 2005</span>
                <span>40+ skilled professionals</span>
                <span>83+ completed projects across Maharashtra and Gujarat</span>
              </div>
            </div>

            <div className="hero-visual" ref={heroVisualRef}>
              <img
                src={heroImage}
                alt="Construction and interior execution site by Brijwasi Construction"
              />
              <div className="hero-card" ref={heroCardRef}>
                <p>Execution Range</p>
                <strong>Rs. 40L to 1Cr+</strong>
                <span>Premium commercial and residential development scopes.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-strip" style={{ backgroundImage: `url(${statsBackground})` }}>
          <div className="stats-strip__overlay" />
          <div className="container stats-grid">
            <article data-reveal>
              <strong data-count="20" data-suffix="+">20+</strong>
              <span>Years of Experience</span>
            </article>
            <article data-reveal>
              <strong data-count="83" data-suffix="+">{completedProjectCount}</strong>
              <span>Completed Projects</span>
            </article>
            <article data-reveal>
              <strong data-count="5" data-suffix="">5</strong>
              <span>Core Service Cities</span>
            </article>
            <article data-reveal>
              <strong data-count="40" data-suffix="+">40+</strong>
              <span>Employees</span>
            </article>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Services</p>
              <h2>End-to-end construction support with execution depth.</h2>
              <p>
                Comprehensive interior design, fit-out execution, and electrical
                trunking support backed by an in-house team, transparent planning,
                safety discipline, and compliance-ready documentation.
              </p>
            </div>

            <div className="highlight-grid">
              {serviceHighlights.map((service) => (
                <article key={service.title} className="highlight-card" data-reveal>
                  <p className="highlight-card__metric">{service.metric}</p>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>

            <div className="service-grid">
              {featuredServices.map((service) => (
                <article key={service.title} className="service-card" data-reveal>
                  <img src={service.image} alt={service.title} />
                  <div className="service-card__body">
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                    <ul>
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section section--muted">
          <div className="container">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Projects</p>
              <h2>Selected work across residential, commercial, and infrastructure contexts.</h2>
              <p>
                A portfolio of premium completed and ongoing projects across Mumbai,
                Pune, and Ahmedabad, with scopes ranging from Rs. 55 Lakhs to Rs. 1+ Crore.
              </p>
            </div>

            <div className="project-grid">
              {projectCards.map((project) => (
                <article key={project.title} className="project-card" data-reveal>
                  <img src={project.image} alt={project.title} />
                  <div className="project-card__body">
                    <span>{project.tag}</span>
                    <h3>{project.title}</h3>
                    <p className="project-card__meta">{project.location}</p>
                    <strong>{project.value}</strong>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container about-grid">
            <div className="about-copy" data-reveal>
              <p className="eyebrow">About Brijwasi</p>
              <h2>Built on reliability, finish quality, and long-term client trust.</h2>
              <p>
                Brijwasi Construction serves as an execution partner for comprehensive
                interiors, fit-outs, and electrical trunking projects, with the scale
                to deliver premium residential and commercial developments.
              </p>

              <div className="about-checks">
                <div data-reveal>
                  <strong>Since 2005</strong>
                  <span>Nearly two decades of delivery experience across Maharashtra and Gujarat.</span>
                </div>
                <div data-reveal>
                  <strong>83+ Completed Projects</strong>
                  <span>Proven track record across landmark residential and commercial sites.</span>
                </div>
                <div data-reveal>
                  <strong>In-House Team</strong>
                  <span>40+ skilled professionals manage planning, execution, and handover.</span>
                </div>
              </div>
            </div>

            <div className="about-visual" data-reveal="right">
              <img
                src={aboutImage}
                alt="Interior construction detailing by Brijwasi Construction"
              />
            </div>
          </div>
        </section>

        <section id="process" className="section section--dark">
          <div className="container">
            <div className="section-heading section-heading--light" data-reveal>
              <p className="eyebrow">Process</p>
              <h2>A grounded delivery flow from first discussion to handover.</h2>
              <p>
                Every project moves through feasibility, design coordination, cost
                planning, disciplined execution, and documented handover support.
              </p>
            </div>

            <div className="process-grid">
              {processSteps.map((step) => (
                <article key={step.step} className="process-card" data-reveal>
                  <span>{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading" data-reveal>
              <p className="eyebrow">Service Areas</p>
              <h2>Active across the regions highlighted in the recovered build.</h2>
              <p>
                Mumbai is the primary base, with service coverage across Pune,
                Ahmedabad, Thane, and Navi Mumbai.
              </p>
            </div>

            <div className="location-grid">
              {locations.map((location) => (
                <article key={location.city} className="location-card" data-reveal>
                  <h3>{location.city}</h3>
                  <p>{location.region}</p>
                  <strong>{location.coverage}</strong>
                  <span>Coverage</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--cta">
          <div className="container cta-panel" data-reveal>
            <div>
              <p className="eyebrow">Why Clients Return</p>
              <h2>Execution-minded delivery with clear accountability.</h2>
              <p>
                Brijwasi keeps planning, site execution, safety, quality, and
                documentation under one accountable team.
              </p>
            </div>
            <div className="cta-points">
              <span>Safety compliant</span>
              <span>Transparent budgets</span>
              <span>Audit-ready documents</span>
            </div>
          </div>
        </section>

        <section id="contact" className="section section--contact">
          <div className="container contact-grid">
            <div className="contact-info" data-reveal>
              <div className="section-heading section-heading--left">
                <p className="eyebrow">Get In Touch</p>
                <h2>Let&apos;s build your project.</h2>
                <p>
                  Ready to start your interior or trunking package? Share the scope
                  and the team will follow up with a consultation and estimate.
                </p>
              </div>

              <div className="team-card" data-reveal>
                <img
                  src={teamImage}
                  alt="Brijwasi Construction team discussing project plans"
                />
                <div>
                  <strong>Our Expert Team</strong>
                  <span>40+ professionals ready to help</span>
                </div>
              </div>

              <div className="contact-detail-list">
                {contactDetails.map((detail) => (
                  <article key={detail.title} className="contact-detail-card" data-reveal>
                    <h3>{detail.title}</h3>
                    {detail.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </article>
                ))}
              </div>

              <div className="benefit-list">
                {contactBenefits.map((benefit) => (
                  <span key={benefit} data-reveal>{benefit}</span>
                ))}
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} data-reveal="right">
              <div className="contact-form__heading">
                <h3>Tell us about your project</h3>
                <p>Share your details and get a free consultation within 24 hours.</p>
              </div>

              <div className="contact-form__grid">
                <label>
                  <span>Full Name *</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder="Your name"
                    required
                  />
                </label>

                <label>
                  <span>Email Address *</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    placeholder="you@company.com"
                    required
                  />
                </label>

                <label>
                  <span>Phone Number *</span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </label>

                <label>
                  <span>Project Type</span>
                  <select
                    value={form.projectType}
                    onChange={(event) => updateField('projectType', event.target.value)}
                  >
                    <option value="">Select project type</option>
                    <option value="interior-design">Interior Design</option>
                    <option value="fit-out">Fit-Out Execution</option>
                    <option value="electrical-trunking">Electrical Trunking</option>
                    <option value="commercial">Commercial Development</option>
                    <option value="residential">Residential Development</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              </div>

              <label className="contact-form__message">
                <span>Project Details *</span>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  placeholder="Tell us about your project requirements, location, and estimated budget..."
                  required
                />
              </label>

              <button
                type="submit"
                className="button button--primary button--full"
                disabled={submitting}
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>

              {formStatus.message ? (
                <p className={`form-status form-status--${formStatus.type}`}>
                  {formStatus.message}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__grid">
          <div>
            <img src={logoLight} alt="Brijwasi Construction" className="site-footer__logo" />
            <p>
              Building interior excellence since 2005. Trusted for premium
              interior design, fit-outs, and electrical trunking projects.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <div className="site-footer__links">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
              <a href="/gallery.html">Gallery</a>
            </div>
          </div>

          <div>
            <h3>Our Services</h3>
            <ul className="site-footer__list">
              <li>Interior Design</li>
              <li>Fit-Out Execution</li>
              <li>Electrical Trunking</li>
              <li>Commercial Interiors</li>
              <li>Residential Developments</li>
              <li>Compliance Documentation</li>
            </ul>
          </div>

          <div>
            <h3>Contact Us</h3>
            <ul className="site-footer__list">
              <li>Mahim West, Mumbai 400016</li>
              <li>+91 9833616551</li>
              <li>fmbrijwasi@rediffmail.com</li>
              <li>Mumbai, Pune, Ahmedabad, Thane, Navi Mumbai</li>
            </ul>
          </div>
        </div>

        <div className="container site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} Brijwasi Construction. All rights reserved.</p>
          <div>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
