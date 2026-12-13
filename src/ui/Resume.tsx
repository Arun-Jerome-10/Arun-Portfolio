import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/arun-jerome3',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Arun-Jerome-10',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:arunjerome3@gmail.com',
  },
]

// Résumé data.
interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: { title: string; entries: ResumeEntry[] } = {
  title: 'Résumé',
  entries: [
    {
      period: '2020 – 2023',
      place: 'UIT Tholicode · Kerala University',
      role: 'Bachelor of Computer Science (B.Sc CS)',
      points: ['CGPA: 7.03 / 10'],
    },
    {
      period: '2023 – 2025',
      place: 'Lourdes Matha College of Engineering',
      role: 'Master of Computer Applications (MCA) · APJ Abdul Kalam Technological University',
      points: ['CGPA: 7.74 / 10'],
    },
    {
      period: 'Feb 2025 – Present',
      place: 'Flyer FX Pvt. Ltd.',
      role: 'Software Engineer',
      points: [
        'Developed and shipped features for a full-stack billing application serving the Indian and UAE markets using React.js, TypeScript, and JavaScript.',
        'Integrated third-party communication services — WhatsApp Business API, SMS gateway, and email notifications — into the billing backend.',
        'Built responsive, accessible UIs and collaborated directly with designers in iterative reviews.',
        'Managed codebases with Git & GitHub in an Agile team; supported production releases and resolved critical incidents.',
      ],
    },
    {
      period: 'Skills & Credentials',
      place: 'Technical Stack & Certifications',
      role: 'Full-Stack · Databases · Cloud',
      points: [
        'Languages: Java, JavaScript, TypeScript, Python, PHP',
        'Frameworks & APIs: Spring Boot, React.js, REST APIs',
        'Databases & Cloud: SQL (MySQL), MongoDB, Cloud Computing Fundamentals',
        'Certifications: Cloud Computing Fundamentals · Basic Computing & IT Infrastructure',
        'Spoken Languages: English · Hindi · Malayalam · Tamil',
      ],
    },
    {
      period: 'Trivandrum, Kerala, India',
      place: 'Let’s Connect',
      role: 'Full-Stack Software Engineer',
      groups: [
        {
          heading: 'Arun Jerome',
          sub: 'arunjerome3@gmail.com',
          links: SOCIAL_LINKS,
        },
      ],
    },
  ],
}

// Résumé entries correspond sequentially to glb focus anchors (camera stops); order must match `entries`.
// Single source of truth is in data/focusPoints.ts (Scene.tsx also reads from there).
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = group.link ? (
    <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
      {group.heading}
    </a>
  ) : (
    <span>{group.heading}</span>
  )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            const isMail = l.href.startsWith('mailto:')
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'noopener noreferrer'}
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body wraps text content (dot stays outside as timeline marker): on mobile it gets a card backdrop,
          and hugs content height without tl-entry's large layout padding.
          Uses plain div (not motion): framer variants propagate through React context, keeping leaf elements
          as direct stagger children of tl-entry with identical entrance animation. */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume() {
  const data = RESUME
  return (
    <section className="resume">
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
