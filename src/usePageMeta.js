import { useEffect } from 'react'
import { NOT_FOUND, PAGES, SITE_URL } from './seo-pages'

function headTag(selector, create) {
  let el = document.head.querySelector(selector)
  if (!el && create) {
    el = create()
    document.head.appendChild(el)
  }
  return el
}

/**
 * Keeps the tab title, description, canonical address and robots rule in
 * step with the page, for moves between pages that don't reload (the HTML
 * each page is first served with already has them).
 * Pass a path from PAGES, or null for "page not found".
 */
export default function usePageMeta(path) {
  useEffect(() => {
    const meta = (path && PAGES[path]) || NOT_FOUND
    document.title = meta.title
    headTag('meta[name="description"]')?.setAttribute('content', meta.description)

    const canonical = headTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }))
    const robots = headTag('meta[name="robots"]')
    if (meta.noindex) {
      canonical.remove()
      headTag('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' })).content = 'noindex'
    } else {
      canonical.href = SITE_URL + path
      robots?.remove()
    }
  }, [path])
}

/** Drop-in for route elements: <PageMeta path="/prices" /> */
export function PageMeta({ path }) {
  usePageMeta(path)
  return null
}
