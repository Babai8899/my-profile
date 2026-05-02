import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

const MotionDiv = motion.div
const MotionArticle = motion.article

const heroStats = [
  { value: '3+', label: 'Years in engineering' },
  { value: '5', label: 'Role progressions at Infosys' },
  { value: '10+', label: 'Tools and technologies used' },
]

const focusAreas = [
  {
    title: 'Full-stack product delivery',
    description: 'Build internal tools and web apps with React, Node.js, Express, MongoDB, and modern UI patterns.',
  },
  {
    title: 'Mainframe modernization',
    description: 'Work across legacy modernization workflows, training systems, and operational tooling in enterprise settings.',
  },
  {
    title: 'Practical engineering leadership',
    description: 'Translate learning needs into software, improve team workflows, and ship tools that remove daily friction.',
  },
]

const experienceEntries = [
  {
    period: 'Apr 2025 - Present',
    title: 'System Engineer',
    company: 'Infosys Limited',
    summary: 'Build internal products for training operations and educator workflows inside the ETA organization.',
    highlights: [
      'Built MERN-based tools for skill-up training management and classroom support.',
      'Created internal workflows that help educators and trainees collaborate faster.',
      'Explored agentic AI tooling to improve delivery speed and day-to-day engineering work.',
    ],
  },
  {
    period: 'Jan 2024 - Mar 2025',
    title: 'Senior Systems Associate',
    company: 'Infosys Limited',
    summary: 'Supported mainframe modernization and training-focused delivery in the Foundation Program.',
    highlights: [
      'Worked on modernization initiatives tied to enterprise mainframe systems.',
      'Developed and maintained JCL-based workflows and delivery support scripts.',
      'Contributed to ETA learning programs and internal enablement efforts.',
    ],
  },
  {
    period: 'Mar 2023 - Dec 2023',
    title: 'System Associate',
    company: 'Infosys Limited',
    summary: 'Built automation and offline tooling to support assessment and training use cases.',
    highlights: [
      'Contributed to evaluation tooling for COBOL and CICS assessments.',
      'Developed annotation tooling for offline classroom and training use.',
      'Worked with Java Swing and Java AWT in training-focused internal applications.',
    ],
  },
  {
    period: 'May 2022 - Feb 2023',
    title: 'Early Career Roles',
    company: 'Infosys Limited',
    summary: 'Started in ETA through trainee and operations roles while building a foundation in mainframe technologies.',
    highlights: [
      'Completed training in mainframe technologies, JCL, COBOL, and enterprise workflows.',
      'Supported automation tasks tied to evaluation and modernization work.',
      'Learned to operate in structured delivery environments with fast technical growth.',
    ],
  },
]

const projectEntries = [
  {
    title: 'To-Dos Application',
    subtitle: 'Task management web app',
    description: 'A full-stack task organizer focused on daily execution, authentication, prioritization, and clean workflow management.',
    outcomes: [
      'Structured task tracking with user-authenticated workflows.',
      'Built for clarity, prioritization, and practical daily use.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    links: [
      { label: 'View Live', url: 'https://to-dos-client.vercel.app/' },
    ],
  },
  {
    title: 'Ek Cup Chai',
    subtitle: 'Tea ordering platform',
    description: 'A commerce-style ordering platform for product discovery, ordering workflows, and admin-side inventory thinking.',
    outcomes: [
      'Designed around product catalog flow, cart interactions, and order handling.',
      'Showcases comfort across modern frontend and backend system design.',
    ],
    stack: ['Angular', 'Spring Boot', 'MySQL', 'TypeScript', 'Spring Security'],
    links: [
      { label: 'View Live', url: 'https://ek-cup-chai.vercel.app' },
    ],
  },
  {
    title: 'Sankhanil Lens',
    subtitle: 'Portfolio website delivery',
    description: 'A polished portfolio build that demonstrates responsive UI work, animation control, and personal brand presentation.',
    outcomes: [
      'Delivered a visually led web experience with responsive layouts.',
      'Balanced presentation, storytelling, and interface polish.',
    ],
    stack: ['Vite', 'React', 'Framer Motion', 'React Router', 'Responsive Design'],
    links: [
      { label: 'View Live', url: 'https://sankha.online' },
    ],
  },
]

const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'Spring Boot', 'Java', 'REST APIs', 'GraphQL'],
  },
  {
    title: 'Data & Platforms',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'AWS', 'Linux'],
  },
  {
    title: 'Delivery & Tooling',
    items: ['Git', 'GitHub Actions', 'Docker', 'Jenkins', 'Terraform', 'CI/CD'],
  },
]

const educationEntries = [
  {
    period: '2017 - 2020',
    title: 'B.Sc. in Mathematics',
    institution: 'Panskura Banamali College, Vidyasagar University',
    result: 'CGPA 6.01/10',
  },
  {
    period: '2015 - 2017',
    title: 'Higher Secondary',
    institution: 'Tamluk Hamilton High School, WBCHSE',
    result: '68.6%',
  },
  {
    period: '2009 - 2015',
    title: 'Secondary School',
    institution: 'Tamluk Hamilton High School, WBBSE',
    result: '83.29%',
  },
]

const awardEntries = [
  {
    year: '2025',
    title: 'Wizz Developer',
    note: 'Recognition received at Infosys for development contribution and impact.',
  },
  {
    year: '2023',
    title: 'Best Innovation Award',
    note: 'Highlighted for innovation-focused contribution within internal engineering work.',
  },
  {
    year: '2022',
    title: 'Outstanding Performer Award',
    note: 'Early-career recognition for strong contribution and consistency.',
  },
]

const certificationEntries = [
  { year: '2024', title: 'AWS Certified Solutions Architect - Associate' },
  { year: '2023', title: 'Oracle Certified Professional: Java SE Developer' },
  { year: '2024', title: 'Certified Kubernetes Administrator (CKA)' },
  { year: '2023', title: 'Microsoft Azure Fundamentals (AZ-900)' },
  { year: '2024', title: 'Docker Certified Associate' },
]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

function Home() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0 })
      return
    }

    const sectionId = location.hash.replace('#', '')
    let attempts = 0

    const scrollToSection = () => {
      const targetSection = document.getElementById(sectionId)

      if (targetSection) {
        targetSection.scrollIntoView({ block: 'start' })
        window.setTimeout(() => {
          targetSection.scrollIntoView({ block: 'start' })
        }, 120)
        return
      }

      if (attempts < 10) {
        attempts += 1
        window.setTimeout(scrollToSection, 80)
      }
    }

    const timer = window.setTimeout(scrollToSection, 40)

    return () => window.clearTimeout(timer)
  }, [location.hash])

  return (
    <div className="portfolio-page">
      <section id="top" className="portfolio-section pt-8 sm:pt-14">
        <div className="portfolio-shell grid gap-8 lg:grid-cols-[1.25fr_0.9fr] lg:items-center">
          <MotionDiv {...reveal} className="space-y-7">
            <div className="space-y-4">
              <span className="section-kicker">
                <span className="section-kicker-line" />
                System Engineer at Infosys
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                Full-stack engineer focused on practical internal products and modernization.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-gray-700 sm:text-xl">
                I build software that makes work clearer and faster, from training platforms and workflow tools to responsive web experiences powered by modern JavaScript stacks.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/#projects" className="app-cta inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold">
                View Selected Projects
              </Link>
              <Link to="/#contact" className="app-secondary-cta inline-flex items-center justify-center rounded-full px-6 py-3 font-semibold">
                Start a Conversation
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div key={stat.label} className="surface-card stat-card">
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="mt-2 text-sm uppercase tracking-[0.18em] text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </MotionDiv>

          <MotionDiv {...reveal} transition={{ ...reveal.transition, delay: 0.08 }} className="surface-card hero-frame">
            <div className="hero-portrait-wrap">
              <img
                src="/profile.jpg"
                alt="Portrait of Indranil Dhara"
                className="hero-portrait"
                loading="eager"
              />
            </div>
            <div className="hero-note-grid">
              <div className="surface-card hero-note-card">
                <span className="hero-note-label">Current focus</span>
                <p className="mt-2 text-base text-gray-700">
                  Internal products, learning systems, and modernization workflows.
                </p>
              </div>
              <div className="surface-card hero-note-card">
                <span className="hero-note-label">Based in</span>
                <p className="mt-2 text-base text-gray-700">
                  Mysore, Karnataka, with roots in West Bengal and experience in enterprise delivery environments.
                </p>
              </div>
            </div>
          </MotionDiv>
        </div>
      </section>

      <section id="about" className="portfolio-section">
        <div className="portfolio-shell">
          <motion.div {...reveal} className="section-header">
            <span className="section-kicker">
              <span className="section-kicker-line" />
              About
            </span>
            <h2 className="section-title">A profile built for delivery, not just display.</h2>
            <p className="section-copy">
              My background combines mathematical thinking, enterprise training systems, and hands-on product development. I enjoy taking ambiguous workflow problems and turning them into software that teams can actually use every day.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {focusAreas.map((area, index) => (
              <MotionArticle
                key={area.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.05 }}
                className="surface-card feature-card"
              >
                <h3 className="text-xl font-semibold text-gray-900">{area.title}</h3>
                <p className="mt-3 text-base leading-7 text-gray-700">{area.description}</p>
              </MotionArticle>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="portfolio-section">
        <div className="portfolio-shell">
          <motion.div {...reveal} className="section-header">
            <span className="section-kicker">
              <span className="section-kicker-line" />
              Experience
            </span>
            <h2 className="section-title">A steady progression through engineering and enablement roles.</h2>
            <p className="section-copy">
              My work at Infosys has moved from foundation training and operations support into full engineering ownership for internal products and workflow tooling.
            </p>
          </motion.div>

          <div className="timeline-stack mt-8">
            {experienceEntries.map((entry, index) => (
              <MotionArticle
                key={`${entry.title}-${entry.period}`}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.05 }}
                className="surface-card timeline-card"
              >
                <div className="timeline-meta">
                  <span className="timeline-period">{entry.period}</span>
                  <span className="timeline-company">{entry.company}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">{entry.title}</h3>
                  <p className="mt-3 text-base leading-7 text-gray-700">{entry.summary}</p>
                  <ul className="mt-5 space-y-3">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="timeline-highlight">
                        <span className="timeline-highlight-dot" />
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionArticle>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="portfolio-section">
        <div className="portfolio-shell">
          <motion.div {...reveal} className="section-header">
            <span className="section-kicker">
              <span className="section-kicker-line" />
              Projects
            </span>
            <h2 className="section-title">Selected work that shows product thinking and implementation range.</h2>
            <p className="section-copy">
              These projects reflect how I approach structured workflows, user-facing interfaces, and practical delivery across different technology stacks.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {projectEntries.map((project, index) => (
              <MotionArticle
                key={project.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.05 }}
                className="surface-card project-card"
              >
                <div>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-gray-900">{project.title}</h3>
                  <p className="mt-4 text-base leading-7 text-gray-700">{project.description}</p>
                </div>

                <ul className="mt-5 space-y-3">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="timeline-highlight">
                      <span className="timeline-highlight-dot" />
                      <span className="text-gray-700">{outcome}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="portfolio-pill">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.map((linkItem) => (
                    <a
                      key={linkItem.url}
                      href={linkItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="app-secondary-cta inline-flex items-center justify-center rounded-full px-4 py-2 font-semibold"
                    >
                      {linkItem.label}
                    </a>
                  ))}
                </div>
              </MotionArticle>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="portfolio-section">
        <div className="portfolio-shell">
          <motion.div {...reveal} className="section-header">
            <span className="section-kicker">
              <span className="section-kicker-line" />
              Skills
            </span>
            <h2 className="section-title">Tools I reach for when turning ideas into working systems.</h2>
            <p className="section-copy">
              My strengths sit at the intersection of web application delivery, platform thinking, and enterprise workflow tooling.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {skillGroups.map((group, index) => (
              <MotionArticle
                key={group.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.05 }}
                className="surface-card feature-card"
              >
                <h3 className="text-xl font-semibold text-gray-900">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="portfolio-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </MotionArticle>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="portfolio-section">
        <div className="portfolio-shell">
          <motion.div {...reveal} className="section-header">
            <span className="section-kicker">
              <span className="section-kicker-line" />
              Education
            </span>
            <h2 className="section-title">Academic milestones that shaped the analytical side of my work.</h2>
            <p className="section-copy">
              My formal education was grounded in mathematics, which continues to inform how I think about systems, structure, and problem solving.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {educationEntries.map((item, index) => (
              <MotionArticle
                key={`${item.title}-${item.period}`}
                {...reveal}
                transition={{ ...reveal.transition, delay: index * 0.05 }}
                className="surface-card feature-card"
              >
                <p className="project-subtitle">{item.period}</p>
                <h3 className="mt-2 text-xl font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-base leading-7 text-gray-700">{item.institution}</p>
                <span className="mt-5 inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">
                  {item.result}
                </span>
              </MotionArticle>
            ))}
          </div>
        </div>
      </section>

      <section id="awards" className="portfolio-section">
        <div className="portfolio-shell">
          <motion.div {...reveal} className="section-header">
            <span className="section-kicker">
              <span className="section-kicker-line" />
              Recognition & Learning
            </span>
            <h2 className="section-title">Supporting signals of consistency, curiosity, and growth.</h2>
            <p className="section-copy">
              Awards and certifications support the broader story, but the main focus remains on practical delivery, learning velocity, and quality of execution.
            </p>
          </motion.div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <motion.article {...reveal} className="surface-card feature-card">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold text-gray-900">Selected recognition</h3>
                <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-700">
                  Infosys
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {awardEntries.map((award) => (
                  <div key={`${award.year}-${award.title}`} className="supporting-row">
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{award.title}</p>
                      <p className="mt-2 text-sm leading-6 text-gray-700">{award.note}</p>
                    </div>
                    <span className="supporting-year">{award.year}</span>
                  </div>
                ))}
              </div>
            </motion.article>

            <motion.article {...reveal} transition={{ ...reveal.transition, delay: 0.06 }} className="surface-card feature-card">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-2xl font-semibold text-gray-900">Learning & certifications</h3>
                <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                  Ongoing
                </span>
              </div>
              <div className="mt-6 space-y-4">
                {certificationEntries.map((item) => (
                  <div key={`${item.year}-${item.title}`} className="supporting-row">
                    <p className="text-base font-medium leading-6 text-gray-900">{item.title}</p>
                    <span className="supporting-year">{item.year}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
