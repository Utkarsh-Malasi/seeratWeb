import { useEffect, useRef, useState } from 'react'
import './App.css'
import heroPoster from './images/gallery/WhatsApp Image 2026-02-20 at 12.15.12 PM.jpeg'
import profileVideo from './images/gallery/profile.mp4'
import auditionVideo from './images/gallery/audition.mp4'
import logoImg from './images/workexp/logo.png'

const projects = [
  // ===================== TV SERIALS =====================

  {
    id: 'dal-chini',
    title: 'Dal Chini',
    category: 'tv',
    typeLabel: 'TV Serial',
    role: 'Child Artist',
    year: '2024',
    image: 'https://img.youtube.com/vi/XcsJrkamw5w/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=XcsJrkamw5w',
  },

  {
    id: 'ganga-mai-ki-betiyan',
    title: 'Ganga Mai Ki Betiyan (Zee TV)',
    category: 'tv',
    typeLabel: 'TV Serial',
    role: 'Supporting Child Role',
    year: '2024',
    image: 'https://img.youtube.com/vi/0X5M33ABkd8/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=0X5M33ABkd8',
  },

  {
    id: 'sampurna',
    title: 'Sampurna (Star Plus)',
    category: 'tv',
    typeLabel: 'TV Serial',
    role: 'Child Artist',
    year: '2024',
    image: 'https://img.youtube.com/vi/ENUsFOm9BNk/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=ENUsFOm9BNk',
  },

  // ===================== SONGS =====================

  {
    id: 'mera-ishq',
    title: 'Mera Ishq – Sagar Bhatia',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Performance',
    year: '2023',
    image: 'https://img.youtube.com/vi/BR6LqRAfb4g/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=BR6LqRAfb4g',
  },

  {
    id: 'masoom-sharma',
    title: 'Music Video – Masoom Sharma (MS)',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/UbmyOJ-uux4/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=UbmyOJ-uux4',
  },

  {
    id: 'kulwinder-billa',
    title: 'Mil Tan Jaave – Kulwinder Billa',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2025',
    image: 'https://img.youtube.com/vi/fO39St3ADnk/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=fO39St3ADnk',
  },

  {
    id: 'balaam',
    title: 'Balaam – Aman Jaji',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/MlxDNu6ljdk/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=MlxDNu6ljdk',
  },

  {
    id: 'vicky-song',
    title: 'Music Video – Vicky',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/vs-ZSzn2xso/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=vs-ZSzn2xso',
  },

  {
    id: 'harpreet-song',
    title: 'Music Video – Harpreet (H)',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/BZ3l581VuAw/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=BZ3l581VuAw',
  },

  {
    id: 'aao-ramji',
    title: 'Aao Ramji – Hansraj Raghuwanshi',
    category: 'song',
    typeLabel: 'Devotional Music Video',
    role: 'Child Artist',
    year: '2023',
    image: 'https://img.youtube.com/vi/gg7XZ3d4zWg/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=gg7XZ3d4zWg',
  },

  {
    id: 'maa-bhola',
    title: 'Maa – Bhola Sangruria',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Emotional Child Role',
    year: '2023',
    image: 'https://img.youtube.com/vi/-maGP96d55c/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=-maGP96d55c',
  },

  {
    id: 'maa-stair-records',
    title: 'Maa – Stair Records',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/af3HoSQAjgA/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=af3HoSQAjgA',
  },

  {
    id: 'saah-tiger',
    title: 'Saah Tiger Song',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/9rZYFlDlb5Y/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=9rZYFlDlb5Y',
  },

  {
    id: 'tara-tara',
    title: 'Tara Tara – Gurlez Akhtar',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/4h3VvW4qv5s/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=4h3VvW4qv5s',
  },

  {
    id: 'tere-jehi',
    title: 'Tere Jehi – Shivjot',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/LvL8EUumrVQ/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=LvL8EUumrVQ',
  },

  {
    id: 'saiyaan',
    title: 'Saiyaan',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/GgPmSV786do/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=GgPmSV786do',
  },

  {
    id: 'chandan-ki-palki',
    title: 'Chandan Ki Palki – Roshan Prince',
    category: 'song',
    typeLabel: 'Music Video',
    role: 'Featured Appearance',
    year: '2023',
    image: 'https://img.youtube.com/vi/IOMyPZgdHzg/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=IOMyPZgdHzg',
  },

  // ===================== FILMS =====================

  {
    id: 'safar-movie',
    title: 'Safar – with Sunny Deol',
    category: 'film',
    typeLabel: 'Feature Film',
    role: 'Child Artist',
    year: '2024',
    image: 'https://img.youtube.com/vi/tboP0zeBu-I/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=tboP0zeBu-I',
  },

  // {
  //   id: 'rabba-menu-maaf-kari',
  //   title: 'Rabba Menu Maaf Kari',
  //   category: 'film',
  //   typeLabel: 'Feature Film',
  //   role: 'Supporting Role',
  //   year: '2024',
  //   image: 'https://img.youtube.com/vi/R9K1Xk1B1Dk/hqdefault.jpg',
  //   videoLink: 'https://www.youtube.com/watch?v=R9K1Xk1B1Dk',
  // },

  {
    id: 'punjab-files',
    title: 'Panjab Files',
    category: 'film',
    typeLabel: 'Feature Film',
    role: 'Child Role',
    year: '2024',
    image: 'https://img.youtube.com/vi/v7c-shAtMJQ/hqdefault.jpg',
    videoLink: 'https://youtu.be/v7c-shAtMJQ?si=AbgpsJuoUBiGJLnu',
  },

  {
    id: 'godday-godday-chaa-2',
    title: 'Godday Godday Chaa 2',
    category: 'film',
    typeLabel: 'Feature Film',
    role: 'Supporting Child Role',
    year: '2024',
    image: 'https://img.youtube.com/vi/27HGu0tUTQk/hqdefault.jpg',
    videoLink: 'https://youtu.be/27HGu0tUTQk?si=ATtK9rGpHjgmOoo6',
  },

  {
    id: 'ek-tere-karke',
    title: 'Ik Tere Kar K',
    category: 'film',
    typeLabel: 'Feature Film',
    role: 'Child Artist',
    year: '2024',
    image: 'https://img.youtube.com/vi/igzdSNigUHk/hqdefault.jpg',
    videoLink: 'https://youtu.be/igzdSNigUHk?si=cW8CsXj77puhMiqK',
  },

  {
    id: 'main-tere-qurbaan',
    title: 'Main Tere Qurbaan',
    category: 'film',
    typeLabel: 'Feature Film',
    role: 'Child Artist',
    year: '2025',
    image: 'https://img.youtube.com/vi/ucNLx417CQM/hqdefault.jpg',
    videoLink: 'https://www.youtube.com/watch?v=ucNLx417CQM',
  },
];

// Credits without a confirmed official video/poster link are listed separately.
const notableProjects = [
  { title: 'Sehajveer', meta: 'TV Serial · Zee Punjabi' },
  { title: 'HBN', meta: 'Broadcast' },
  { title: 'Scare Face', meta: 'Feature Film' },
  { title: 'A Crime Near Committed', meta: 'Star Films Production, Derabassi' },
  { title: 'Social Media', meta: 'Star Films Production, Derabassi' },
  { title: 'Navi Saver', meta: 'Star Films Production, Derabassi' },
  { title: 'Dee Rani', meta: 'Music Video' },
  { title: 'Love U Bebe', meta: 'Music Video' },
  { title: 'Mahi – Ninja', meta: 'Music Video' },
  { title: 'Kudrat Da Rang 2', meta: 'Music Video' },
  { title: 'Hala Dil', meta: 'Music Video' },
  { title: 'Rabba Mainu Maaf Kari', meta: 'Music Video' },
  { title: 'Rafoo', meta: 'Music Video' },
  { title: 'Amazon Digital', meta: 'Advertisement' },
  { title: 'TATA Allianz', meta: 'Advertisement' },
  { title: 'BJP', meta: 'Advertisement' },
];

const VIDEO_VOLUME = 0.6

// Try to autoplay with sound. If the browser blocks it, fall back to a muted
// autoplay and restore the audio on the first user interaction.
const playWithAudio = (video) => {
  if (!video) return
  video.volume = VIDEO_VOLUME
  const attempt = video.play()
  if (!attempt || typeof attempt.catch !== 'function') return
  attempt.catch(() => {
    video.muted = true
    const mutedPlay = video.play()
    if (mutedPlay && typeof mutedPlay.catch === 'function') {
      mutedPlay.catch(() => {})
    }
    const restoreAudio = () => {
      video.muted = false
      video.volume = VIDEO_VOLUME
      const resume = video.play()
      if (resume && typeof resume.catch === 'function') {
        resume.catch(() => {})
      }
    }
    window.addEventListener('pointerdown', restoreAudio, { once: true })
    window.addEventListener('keydown', restoreAudio, { once: true })
    window.addEventListener('touchstart', restoreAudio, { once: true })
  })
}

const galleryModules = import.meta.glob(
  './images/gallery/**/*.{png,jpg,jpeg,webp,avif}',
  { eager: true }
)

const galleryImages = Object.entries(galleryModules).map(
  ([path, module], index) => {
    // Handle both { default: '...' } and '...' (Vite glob variations)
    const src = typeof module === 'string' ? module : module?.default || module

    const filename = path.split('/').pop() || `image-${index + 1}`
    const baseName = filename.replace(/\.[^.]+$/, '')
    const label = baseName.replace(/[_-]+/g, ' ')

    return {
      id: `gallery-${index + 1}`,
      thumb: src,
      full: src,
      alt: `Seerat gallery photo - ${label}`,
    }
  }
)


function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [navOpen, setNavOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [gallerySelection, setGallerySelection] = useState(null)
  const heroVideoRef = useRef(null)
  const showreelVideoRef = useRef(null)

  useEffect(() => {
    const elements = document.querySelectorAll('[data-animate]')
    
    // Safety fallback: if everything is still hidden after 2 seconds, show it anyway
    const timer = setTimeout(() => {
      elements.forEach((element) => {
        if (!element.classList.contains('visible')) {
          element.classList.add('visible')
        }
      })
    }, 2000)

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('visible'))
      clearTimeout(timer)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1, // Lower threshold for better visibility trigger
        rootMargin: '0px 0px -50px 0px'
      },
    )
    elements.forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [])

  // Play each video automatically when it scrolls into view, pause it when it
  // leaves. Audio is restored on the first user interaction if the browser
  // blocked sound autoplay.
  useEffect(() => {
    const videos = [heroVideoRef.current, showreelVideoRef.current].filter(
      Boolean,
    )
    if (!videos.length) return undefined

    videos.forEach((video) => {
      video.volume = VIDEO_VOLUME
    })

    if (!('IntersectionObserver' in window)) {
      playWithAudio(heroVideoRef.current)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target
          if (entry.isIntersecting) {
            playWithAudio(video)
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.5 },
    )

    videos.forEach((video) => observer.observe(video))
    return () => observer.disconnect()
  }, [])

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  const pauseOtherVideo = (activeVideo) => {
    const videos = [heroVideoRef.current, showreelVideoRef.current]
    videos.forEach((video) => {
      if (video && video !== activeVideo) {
        video.pause()
      }
    })
  }

  const stepGallery = (direction) => {
    setGallerySelection((current) => {
      if (!current) return current
      const currentIndex = galleryImages.findIndex(
        (image) => image.id === current.id,
      )
      const nextIndex =
        (currentIndex + direction + galleryImages.length) %
        galleryImages.length
      return galleryImages[nextIndex]
    })
  }

  useEffect(() => {
    if (!gallerySelection) return undefined
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        setGallerySelection(null)
      } else if (event.key === 'ArrowLeft') {
        stepGallery(-1)
      } else if (event.key === 'ArrowRight') {
        stepGallery(1)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [gallerySelection])

  const galleryPosition = gallerySelection
    ? galleryImages.findIndex((image) => image.id === gallerySelection.id) + 1
    : 0

  return (
    <div className="app-root">
      <div className="bg-decor" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <div className="logo-container">
            <img src={logoImg} alt="Seerat Logo" className="logo-img" />
          </div>
          <nav className="main-nav" aria-label="Main navigation">
            <button
              className="nav-toggle"
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={navOpen ? 'true' : 'false'}
              onClick={() => setNavOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
            <ul className={`nav-links${navOpen ? ' open' : ''}`}>
              <li>
                <a href="#hero" onClick={() => setNavOpen(false)}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={() => setNavOpen(false)}>
                  About
                </a>
              </li>
              <li>
                <a href="#projects" onClick={() => setNavOpen(false)}>
                  Projects
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={() => setNavOpen(false)}>
                  Gallery
                </a>
              </li>
              <li>
                <a href="#showreel" onClick={() => setNavOpen(false)}>
                  Showreel
                </a>
              </li>
              {/* <li>
                <a href="#achievements" onClick={() => setNavOpen(false)}>
                  Achievements
                </a>
              </li> */}
              <li>
                <a href="#contact" onClick={() => setNavOpen(false)}>
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="hero section-shell">
          <div className="container">
            <div className="section-inner hero-grid">
              <div className="hero-content" data-animate>
                <p className="eyebrow">Professional Child Actor</p>
                <h1 className="hero-title">Seerat </h1>
                <p className="hero-tagline">Child Actor | Performer | Model</p>
                <p className="hero-summary">
                  A confident, expressive young performer with experience across
                  television, film, songs, and commercials.
                </p>
                <div className="hero-actions">
                  <a href="#projects" className="btn primary-btn">
                    View Projects
                  </a>
                  <a href="#showreel" className="btn ghost-btn">
                    Watch Showreel
                  </a>
                </div>
              </div>
              <div className="hero-media" data-animate>
                <div className="hero-image-frame">
                  <video
                    ref={heroVideoRef}
                    className="hero-image"
                    src={profileVideo}
                    poster={heroPoster}
                    playsInline
                    controls
                    preload="auto"
                    onPlay={(event) => pauseOtherVideo(event.currentTarget)}
                  />
                  <div className="hero-badge">
                    <span className="hero-badge-label">Available for</span>
                    <span className="hero-badge-value">
                      Films • TV • Ads
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-shell">
          <div className="container">
            <div className="section-inner" data-animate>
              <div className="section-header">
                <span className="section-kicker">The Artist</span>
                <h2>About</h2>
                <p>
                  Professional, warm, and camera-ready, with a cinematic
                  presence suited for leading and supporting roles.
                </p>
              </div>
              <div className="about-grid">
                <div className="about-bio">
                  <p>
                    Seerat is a dedicated child actor with strong on-camera
                    presence, natural expressions, and the ability to take
                    direction with ease. She has experience performing in
                    television serials, digital films, and commercial
                    advertisements.
                  </p>
                  <p>
                    Known for her expressive eyes and nuanced emotional range,
                    she is comfortable on set, adapts quickly to new
                    environments, and performs confidently in both dramatic and
                    light-hearted roles.
                  </p>
                 
                </div>
                <div className="about-details">
                  <dl className="detail-list">
                    <div className="detail-row">
                      <dt>Age</dt>
                      <dd>10 years (screen age 11&ndash;12)</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Height</dt>
                      <dd>4&apos; 6&quot; (137.16 cm)</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Weight</dt>
                      <dd>20 kg</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Location</dt>
                      <dd>Mohali, Punjab</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Languages</dt>
                      <dd>English, Hindi, Punjabi</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Education</dt>
                      <dd>Learning Paths School, Class 5, Mohali</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Work Experience</dt>
                      <dd>5 years</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Hair Color</dt>
                      <dd>Black</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Eye Color</dt>
                      <dd>Brown</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Skin Tone</dt>
                      <dd>Fair</dd>
                    </div>
                    <div className="detail-row">
                      <dt>Body Type</dt>
                      <dd>Normal</dd>
                    </div>
                  </dl>
                  <div className="skills">
                    <h3>Skills</h3>
                    <ul className="chips">
                      <li>Acting</li>
                      <li>Dancing</li>
                      <li>Cricket</li>
                    </ul>
                  </div>
                  <div className="skills">
                    <h3>Hobbies</h3>
                    <ul className="chips">
                      <li>Cricket</li>
                      <li>Dancing</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-shell">
          <div className="container">
            <div className="section-inner" data-animate>
              <div className="section-header">
                <span className="section-kicker">Selected Work</span>
                <h2>Projects</h2>
                <p>
                  Selected work across television, films, songs, and brand
                  commercials.
                </p>
              </div>
              <div
                className="project-filters"
                role="tablist"
                aria-label="Project categories"
              >
                <button
                  type="button"
                  className={`filter-btn${
                    activeFilter === 'all' ? ' active' : ''
                  }`}
                  role="tab"
                  aria-selected={activeFilter === 'all' ? 'true' : 'false'}
                  onClick={() => setActiveFilter('all')}
                >
                  All
                </button>
                <button
                  type="button"
                  className={`filter-btn${
                    activeFilter === 'tv' ? ' active' : ''
                  }`}
                  role="tab"
                  aria-selected={activeFilter === 'tv' ? 'true' : 'false'}
                  onClick={() => setActiveFilter('tv')}
                >
                  TV Serials
                </button>
                <button
                  type="button"
                  className={`filter-btn${
                    activeFilter === 'film' ? ' active' : ''
                  }`}
                  role="tab"
                  aria-selected={activeFilter === 'film' ? 'true' : 'false'}
                  onClick={() => setActiveFilter('film')}
                >
                  Films
                </button>
                <button
                  type="button"
                  className={`filter-btn${
                    activeFilter === 'song' ? ' active' : ''
                  }`}
                  role="tab"
                  aria-selected={activeFilter === 'song' ? 'true' : 'false'}
                  onClick={() => setActiveFilter('song')}
                >
                  Songs
                </button>
              </div>
              <div className="project-grid">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="project-card"
                    data-category={project.category}
                  >
                    <div className="project-thumb">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                      />
                      <span className="project-tag">{project.typeLabel}</span>
                      <span className="project-play" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M8 5.5v13l11-6.5z" />
                        </svg>
                      </span>
                    </div>
                    <div className="project-meta">
                      <h3 className="project-title">{project.title}</h3>
                      <p className="project-sub">
                        {project.role}
                        {project.year ? ` · ${project.year}` : ''}
                      </p>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => setSelectedProject(project)}
                      >
                        View details
                        <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="notable-block">
                <div className="notable-head">
                  <h3>Some other notable projects</h3>
                  <span className="notable-count">
                    {notableProjects.length} credits
                  </span>
                </div>
                <ul className="notable-list">
                  {notableProjects.map((item) => (
                    <li key={item.title} className="notable-item">
                      <span className="notable-title">{item.title}</span>
                      <span className="notable-meta">{item.meta}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="section-shell">
          <div className="container">
            <div className="section-inner" data-animate>
              <div className="section-header">
                <span className="section-kicker">Portfolio</span>
                <h2>Gallery</h2>
                <p>
                  Curated images that highlight range, expressions, and on-camera
                  comfort.
                </p>
              </div>
              <div className="gallery-grid">
                {galleryImages.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    className="gallery-item"
                    onClick={() => setGallerySelection(image)}
                    aria-label={`Open gallery image ${index + 1}`}
                  >
                    <img src={image.thumb} alt={image.alt} loading="lazy" />
                    <span className="gallery-overlay" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M15 3h6v6h-2V6.4l-4.3 4.3-1.4-1.4L17.6 5H15V3ZM3 15h2v2.6l4.3-4.3 1.4 1.4L6.4 19H9v2H3v-6Z" />
                      </svg>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="showreel" className="section-shell">
          <div className="container">
            <div className="section-inner" data-animate>
              <div className="section-header">
                <span className="section-kicker">In Motion</span>
                <h2>Showreel</h2>
                <p>
                  A concise reel showcasing recent performances and on-camera
                  range.
                </p>
              </div>
              <div className="showreel-frame">
                <div className="video-wrapper">
                  <video
                    ref={showreelVideoRef}
                    src={auditionVideo}
                    title="Child actor showreel"
                    controls
                    playsInline
                    preload="auto"
                    onPlay={(event) => pauseOtherVideo(event.currentTarget)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* <section id="achievements" className="section-shell">
          <div className="container">
            <div className="section-inner" data-animate>
              <div className="section-header">
                <h2>Achievements</h2>
                <p>
                  A selection of recognitions that highlight professionalism and
                  on-screen impact.
                </p>
              </div>
              <div className="achievement-timeline">
                {achievements.map((item) => (
                  <article key={item.year} className="achievement-card">
                    <div className="achievement-year">{item.year}</div>
                    <div className="achievement-body">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section> */}

        <section id="contact" className="section-shell">
          <div className="container">
            <div className="section-inner" data-animate>
              <div className="section-header">
                <span className="section-kicker">Let&apos;s Talk</span>
                <h2>Contact</h2>
                <p>
                  For casting, auditions, and collaborations, please use the
                  contact details below.
                </p>
              </div>
              <div className="contact-grid">
                <div className="contact-details">
                  <h3>Parent / Manager</h3>
                  <p className="contact-name">Anupreet Arora</p>
                  
                  <div className="contact-links-list">
                    <a href="tel:+919779119333" className="contact-link-item">
                      <div className="contact-link-icon">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M6.6 2.8 8.8 2A2 2 0 0 1 11.3 3.2l1 3.4a2 2 0 0 1-.5 2L10.7 9.7a11 11 0 0 0 4.6 4.6l1.1-1.1a2 2 0 0 1 2-.5l3.4 1a2 2 0 0 1 1.2 2.5l-.8 2.2A2 2 0 0 1 20.3 20 17 17 0 0 1 4 3.7a2 2 0 0 1 2.6-0.9Z" />
                        </svg>
                      </div>
                      <span className="contact-link-text">+91 97791 19333</span>
                    </a>

                    <a href="mailto:anupreetarora7@gmail.com" className="contact-link-item">
                      <div className="contact-link-icon">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v.2l8 5 8-5V7H4Zm0 3.5V17h16v-6.5l-7.4 4.6a2 2 0 0 1-2.1 0L4 10.5Z" />
                        </svg>
                      </div>
                      <span className="contact-link-text">anupreetarora7@gmail.com</span>
                    </a>
                  </div>

                  <div className="contact-socials">
                    <a
                      href="https://www.instagram.com/seerat.act"
                      target="_blank"
                      rel="noreferrer"
                      className="contact-social-btn"
                      aria-label="Instagram profile"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 3.5A3.5 3.5 0 1 1 8.5 12 3.5 3.5 0 0 1 12 8.5Zm0 2A1.5 1.5 0 1 0 13.5 12 1.5 1.5 0 0 0 12 10.5Zm4.25-3.75a1 1 0 1 1-.7 1.7 1 1 0 0 1 .7-1.7Z" />
                      </svg>
                    </a>
                    <a
                      href="https://www.facebook.com/people/Seeraat-Seeraat-Seeraat/61585040846876/#"
                      target="_blank"
                      rel="noreferrer"
                      className="contact-social-btn"
                      aria-label="Facebook profile"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M13 21v-7h2.3a1 1 0 0 0 1-.8l.4-2.5A1 1 0 0 0 15.7 9H13V7.2A1.2 1.2 0 0 1 14.3 6H17a1 1 0 0 0 1-1V3.7A1 1 0 0 0 17 2h-3.8A4.2 4.2 0 0 0 9 6.3V9H7a1 1 0 0 0-1 .9v2.3a1 1 0 0 0 1 .8h2v7a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-logo">
            <img src={logoImg} alt="Seerat Logo" className="logo-img footer-logo-img" />
          </div>
          <p className="footer-meta">
            Photography and footage available on request.
          </p>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="modal-backdrop open"
          aria-hidden="false"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null)
            }
          }}
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close details"
              onClick={() => setSelectedProject(null)}
            />
            <div className="modal-content">
              <h3 id="project-modal-title">{selectedProject.title}</h3>
              <p className="modal-role">{selectedProject.role}</p>
              <p className="modal-year">{selectedProject.year}</p>
              <p className="modal-body">{selectedProject.description}</p>
              {selectedProject.videoLink && (
                <div className="modal-actions">
                  <a
                    href={selectedProject.videoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn primary-btn"
                  >
                    Watch Video
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {gallerySelection && (
        <div
          className="modal-backdrop open"
          aria-hidden="false"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setGallerySelection(null)
            }
          }}
        >
          <div
            className="modal-dialog gallery-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded gallery image"
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close image"
              onClick={() => setGallerySelection(null)}
            />
            <button
              type="button"
              className="gallery-nav gallery-nav-prev"
              aria-label="Previous image"
              onClick={() => stepGallery(-1)}
            >
              ‹
            </button>
            <div className="modal-content gallery-modal-content">
              <img
                src={gallerySelection.full}
                alt={gallerySelection.alt}
                className="gallery-modal-image"
              />
            </div>
            <button
              type="button"
              className="gallery-nav gallery-nav-next"
              aria-label="Next image"
              onClick={() => stepGallery(1)}
            >
              ›
            </button>
            <span className="gallery-counter">
              {galleryPosition} / {galleryImages.length}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
