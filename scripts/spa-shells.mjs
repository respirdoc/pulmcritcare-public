/**
 * Copy the built SPA document to dist/<route>/index.html for every concrete
 * route. GitHub Pages serves a missing path as 404.html with HTTP 404, so a
 * real file is what makes a deep link return 200. 404.html is left in place
 * for unknown URLs.
 *
 * Blog posts that already have dist/blog/<slug>.html keep that document
 * (Open Graph tags) as the directory index instead of the bare homepage shell.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { createServer } from 'vite'

const dist = 'dist'
const indexPath = join(dist, 'index.html')

if (!existsSync(indexPath)) {
  console.error('spa-shells: dist/index.html is missing. Run vite build first.')
  process.exit(1)
}

const indexHtml = readFileSync(indexPath)
const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const mod = await vite.ssrLoadModule('/src/data/spa-shell-routes.ts')
  const paths = mod.spaShellPaths()
  if (!Array.isArray(paths) || paths.length === 0) {
    throw new Error('spaShellPaths() returned no routes')
  }

  const required = [
    '/topics/oncologic-emergencies',
    '/topics/oncologic-emergencies/questions',
    '/topics/oncologic-emergencies/malignant-airway-and-svc',
  ]
  for (const route of required) {
    if (!paths.includes(route)) {
      throw new Error(`spa shell list is missing ${route}`)
    }
  }

  let written = 0
  for (const route of paths) {
    if (typeof route !== 'string' || !route.startsWith('/') || route === '/') continue
    const relative = route.slice(1)
    const dedicated = join(dist, `${relative}.html`)
    const source = existsSync(dedicated) ? dedicated : indexPath
    const out = join(dist, relative, 'index.html')
    mkdirSync(dirname(out), { recursive: true })
    copyFileSync(source, out)
    written += 1
  }

  const assetRefs = [...indexHtml.toString('utf8').matchAll(/(?:src|href)="([^"]+)"/g)].map(
    (match) => match[1],
  )
  const localAssets = assetRefs.filter((href) => href.startsWith('/') && !href.startsWith('//'))
  if (localAssets.length === 0) {
    throw new Error('built index.html has no root-absolute asset URLs; nested shells would break')
  }

  console.log(`spa-shells: wrote ${written} route shells`)
  console.log(`spa-shells: asset urls stay root-absolute (${localAssets.join(', ')})`)
} finally {
  await vite.close()
}
