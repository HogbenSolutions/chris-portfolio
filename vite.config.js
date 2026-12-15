import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { NOT_FOUND, PAGES, SITE_URL } from './src/seo-pages.js'

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** index.html with another page's title, description, canonical and social tags. */
function pageHtml(html, meta, url) {
  const swap = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`seo-pages: ${pattern} not found in index.html`)
    html = html.replace(pattern, value)
  }
  const content = (selector) => new RegExp(`(<meta\\s+${selector}\\s+content=")[^"]*(")`)

  // The home page's hero image is only preloaded on the home page.
  html = html.replace(/\s*<link rel="preload" as="image"[^>]*>/g, '')
  swap(/<title>[^<]*<\/title>/, `<title>${attr(meta.title)}</title>`)
  swap(content('name="description"'), `$1${attr(meta.description)}$2`)
  swap(content('property="og:title"'), `$1${attr(meta.title)}$2`)
  swap(content('property="og:description"'), `$1${attr(meta.description)}$2`)
  swap(content('name="twitter:title"'), `$1${attr(meta.title)}$2`)
  swap(content('name="twitter:description"'), `$1${attr(meta.description)}$2`)

  if (meta.noindex) {
    swap(/\s*<link rel="canonical" href="[^"]*" \/>/, '\n  <meta name="robots" content="noindex" />')
    swap(content('property="og:url"'), `$1${SITE_URL}/$2`)
    swap(content('name="twitter:url"'), `$1${SITE_URL}/$2`)
  } else {
    swap(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    swap(content('property="og:url"'), `$1${url}$2`)
    swap(content('name="twitter:url"'), `$1${url}$2`)
  }
  return html
}

/**
 * After the build, write an HTML file for each page in src/seo-pages.js
 * (prices.html, hosting.html, work/<slug>.html) plus 404.html, each with
 * its own search details.
 * Netlify serves /prices from prices.html, and 404.html (with a 404 status)
 * for any address that doesn't exist.
 */
function seoPages() {
  return {
    name: 'seo-pages',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve('dist')
      const index = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
      const home = PAGES['/']
      if (!index.includes(`<title>${attr(home.title)}</title>`) || !index.includes(attr(home.description))) {
        throw new Error("seo-pages: index.html's title or description no longer matches PAGES['/'] in src/seo-pages.js")
      }
      for (const [route, meta] of Object.entries(PAGES)) {
        if (route === '/') continue
        // /work/book-anything -> dist/work/book-anything.html
        const file = path.join(dist, `${route.slice(1)}.html`)
        fs.mkdirSync(path.dirname(file), { recursive: true })
        fs.writeFileSync(file, pageHtml(index, meta, SITE_URL + route))
      }
      fs.writeFileSync(path.join(dist, '404.html'), pageHtml(index, NOT_FOUND))
    },
  }
}

export default defineConfig({
  base: '/',
  plugins: [react(), seoPages()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
