/**
 * After Vite build, copy index.html → 404.html (SPA fallback) and write a
 * per-slug HTML file so link crawlers see article Open Graph tags only
 * (no leftover homepage logo tags).
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const SITE = 'https://www.pulmcritcare.com'
const dist = 'dist'
const indexHtml = readFileSync(join(dist, 'index.html'), 'utf8')
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))

const posts = [
  {
    slug: 'site-updates-december-24',
    title: 'Site Updates: The Chambers and the Inhaler',
    description:
      'The pulmonary hypertension visual now draws narrowed capillaries and the chamber changes in each pattern. The dyspnea visual has a No inhaler / Inhaler toggle for the bronchodilator talk at the bedside.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-updates-december-23',
    title: 'Site Updates: Clinic Conversations for the Exam Room',
    description:
      'Clinic Conversations is on Simulators, with visuals for dyspnea and air trapping, and for pulmonary hypertension. They are built to pull up and show a patient without adding time to the visit.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-updates-december-20',
    title: 'Site Updates: The Four Labs Sweep Like a Monitor',
    description:
      'Ventilator, RHC, Impella, and ECMO now draw live traces the way a bedside monitor does. Pressure, flow, and the device signals follow the patient and the settings.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-updates-december-15',
    title: 'Site Updates: Devices, the Kidney, and the Bleed',
    description:
      'New lessons for ECMO, mechanical support, hyperkalemia, continuous renal replacement, TTP, HIT, and massive transfusion. The acid-base pages now share one Winter range. AxialSprint is on Resources.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-updates-bedside-lessons',
    title: 'Site Updates: The Lessons Teach the Disease',
    description:
      'Bedside lessons now teach how the disease presents, what you do, and who you call. A known lesson address opens the page. Sepsis carries ARISE FLUIDS and de-resuscitation after the first day. Fluid responsiveness has a section on which test to use.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-updates-topic-maps',
    title: 'Site Updates: Every Clinical Topic Now Starts With a Map',
    description:
      'Clinical Topics now has named groups in teaching order, and every hub from ICU Fundamentals through Goals of Care opens with a map: what the hub is for, when you are there, the lessons, and the first moves. Bedside lessons now say what to say and when to escalate, and self-checks stay hidden behind Reveal answer.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-updates-clinical-topics',
    title: 'Site Updates: Clinical Topics',
    description:
      'Clinical Topics now reads as a basics path in teaching order, with new bedside pages from the ICU presentation through short ultrasound lessons, and answers that stay hidden until you open them.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-update-simulator-bedside-consoles',
    title: 'Site Update: The Simulators Now Look Like the Bedside',
    description:
      'ECMO, ventilator, Impella, and RHC cases — and their intro sessions — now use device-style screens, a shorter header, and a collapsible event log that explains the last move.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-update-ventilator-lab',
    title: 'Site Update: The Ventilator Lab Is Live',
    description:
      'The simulation hub now includes a full ventilator lab: twenty cases, live scalar and loop graphics, ICU crisis alarms, and a monitor-side event log — without spoiling the diagnosis in the title or handover.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'site-update-bedside-simulation-labs',
    title: 'Site Update: Bedside Simulation Labs Are Live',
    description:
      'The Simulators topic now opens the live PulmCritCare Simulation hub: ECMO, Impella, and RHC labs with continuous physiology, case libraries, and structured debrief.',
    image: '/blog/cover-site-updates.jpg',
    imageAlt: 'Site Updates wordmark on a light PulmCritCare background',
    imageType: 'image/jpeg',
    imageWidth: '1248',
    imageHeight: '832',
  },
  {
    slug: 'literature-review-expert-level-ai-video-consultations',
    title: 'Literature Review: Expert-Level AI for Real-Time Video Consultations',
    description:
      'Google’s AMIE (Video) is the first system to reach expert-level performance in simulated real-time clinical video visits—matching or exceeding PCPs on history, diagnosis, management, and virtual examination.',
    image: '/blog/amie-video-cover.jpg',
    imageAlt: 'Clinician on a video visit with a patient, teal-lit exam room',
    imageType: 'image/jpeg',
    imageWidth: '1200',
    imageHeight: '630',
  },
]

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&')
    .replaceAll('"', '"')
    .replaceAll('<', '<')
    .replaceAll('>', '>')
}

function stripShareMeta(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+(?:property|name)="(?:og|twitter):[^"]*"[^>]*>\s*/gi, '')
}

function injectOg(html, post) {
  const url = `${SITE}/blog/${post.slug}`
  const image = `${SITE}${post.image}`
  const tags = [
    `<title>${escapeAttr(post.title)} — PulmCritCare</title>`,
    `<meta name="description" content="${escapeAttr(post.description)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:title" content="${escapeAttr(post.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(post.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:secure_url" content="${image}" />`,
    `<meta property="og:image:type" content="${escapeAttr(post.imageType || 'image/jpeg')}" />`,
    `<meta property="og:image:width" content="${escapeAttr(post.imageWidth || '1200')}" />`,
    `<meta property="og:image:height" content="${escapeAttr(post.imageHeight || '630')}" />`,
    `<meta property="og:image:alt" content="${escapeAttr(post.imageAlt)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="PulmCritCare" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(post.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(post.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escapeAttr(post.imageAlt)}" />`,
  ].join('\n    ')

  return stripShareMeta(html).replace('</head>', `    ${tags}\n  </head>`)
}

for (const post of posts) {
  const out = join(dist, 'blog', `${post.slug}.html`)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, injectOg(indexHtml, post))
  console.log(`wrote ${out}`)
}
