// Portfolio works data. Major sections -> click to open work details.
// Pure data-driven: only edit this file to add/remove sections or works; Works.tsx only handles rendering.
//
// Section fields:
//   id        Unique identifier (used for framer layoutId shared-element transitions)
//   no        Numbering '01'…'05'
//   title     Section title
//   tagline   Short line shown beside the section heading
//   items[]   Flat work list: { name, meta?, tags?, link?, slug? }
//             Clicking an item opens the full-screen detail modal (via matching src/content/works/<slug>.md or placeholder)
//   groups[]  Grouped works (alternative to items): { heading, items: string[] }
//   awards[]  Award chips (optional)
//   footer    Bottom tech stack / notes line (optional)

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Highlights',
  visitLabel: 'Visit link',
  detailPlaceholder: 'Project details coming soon.',
  phImageLabel: 'Image / Video',
  phButtonLabel: 'Link button',
  countLabel: (n) => `${n} works`,
  sections: [
    {
      id: 'production',
      no: '01',
      title: 'Production Work',
      tagline: 'Flyer FX Pvt. Ltd.',
      items: [
        {
          name: 'Full-Stack Billing Application (India & UAE)',
          meta: 'React.js · TypeScript',
          tags: ['Production', 'UI/UX'],
          slug: 'flyer-fx-billing',
        },
        {
          name: 'Communication & Notification Integrations',
          meta: 'WhatsApp · SMS · Email',
          tags: ['Backend', 'Third-Party APIs'],
          slug: 'messaging-integrations',
        },
      ],
      footer: 'Stack: React.js · TypeScript · JavaScript · Git & GitHub · Agile',
    },
    {
      id: 'ai-ml',
      no: '02',
      title: 'AI & Machine Learning',
      tagline: 'Python · Deep Learning · MRI',
      items: [
        {
          name: 'Brain Tumor Classification',
          meta: 'Major Project · 2025',
          tags: ['Python', 'Deep Learning', 'MRI Imaging'],
          slug: 'brain-tumor-classification',
        },
        {
          name: 'Brain Tumor Detection',
          meta: 'Mini Project · 2024',
          tags: ['Python', 'Machine Learning'],
          slug: 'brain-tumor-detection',
        },
      ],
      footer: 'Focus: Medical MRI Scan Analysis · Binary Detection · Severity Stage Classification',
    },
    {
      id: 'systems-web',
      no: '03',
      title: 'Systems & Web',
      tagline: 'Python · PHP · Embedded',
      items: [
        {
          name: 'Smart Journey – KSRTC Digital Ticketing',
          meta: 'Major Project · 2023',
          tags: ['Python', 'QR Code', 'Embedded Systems'],
          slug: 'smart-journey-ksrtc',
        },
        {
          name: 'Helpdesk Portal',
          meta: 'Mini Project · 2022',
          tags: ['PHP', 'Web Application'],
          slug: 'helpdesk-portal',
        },
      ],
      footer: 'Stack: Python · PHP · QR Smart Cards · Web Ticketing & Routing',
    },
  ],
}

// Section cover images (cover on the left of each horizontal gallery card).
// Add image files under public/works/covers/ and map them here by section id (e.g. production: `${import.meta.env.BASE_URL}works/covers/production.jpg`).
// When omitted, the card renders a clean numbered gradient placeholder.
export const SECTION_COVERS: Record<string, string> = {}

// Count the number of works in a section (sum of items or groups), used for index row hover display
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
