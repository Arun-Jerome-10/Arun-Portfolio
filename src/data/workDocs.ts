// Work detail content spec: one markdown file per work at src/content/works/<slug>.md
//
// Frontmatter (between ---) fields (all optional):
//   title   Title (defaults to the work name from the list)
//   banner  Top banner image path (e.g. /works/guqin/banner.jpg; defaults to gradient placeholder)
//   year    Year
//   role    Role / responsibility
//   tags    Tag array: [Interactive, Tiger Roar]
//   link    External URL ("Visit site" button)
// Body (after frontmatter) uses markdown: text / images ![](...) / video <video src=...>.
//
// Put media assets (images/videos) under public/works/ and reference them with absolute /works/... paths.
// List items (in works.ts) link to these md files via `slug`; items without a slug fall back to the placeholder detail.

export interface WorkDoc {
  slug: string
  title?: string
  banner?: string
  year?: string
  role?: string
  tags?: string[]
  link?: string
  body: string
}

// Inline all md files as raw strings at build time
const files = import.meta.glob('../content/works/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

// Minimal frontmatter parser (key: value, arrays as [a, b]) — avoids pulling in a Buffer-dependent library
function parseFrontmatter(raw: string): {
  data: Record<string, string | string[]>
  body: string
} {
  const m = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/.exec(raw)
  if (!m) return { data: {}, body: raw }
  const data: Record<string, string | string[]> = {}
  for (const line of m[1].split('\n')) {
    const mm = /^([A-Za-z0-9_-]+)\s*:\s*(.*)$/.exec(line.trim())
    if (!mm) continue
    const rawVal = mm[2].trim()
    let val: string | string[]
    if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
      val = rawVal
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean)
    } else {
      val = rawVal.replace(/^['"]|['"]$/g, '')
    }
    data[mm[1]] = val
  }
  return { data, body: m[2].trim() }
}

const docs: Record<string, WorkDoc> = {}
for (const path in files) {
  const slug = path.split('/').pop()!.replace(/\.md$/, '')
  const { data, body } = parseFrontmatter(files[path])
  docs[slug] = { slug, ...data, body } as WorkDoc
}

export function getWorkDoc(slug?: string): WorkDoc | null {
  return slug ? docs[slug] || null : null
}
