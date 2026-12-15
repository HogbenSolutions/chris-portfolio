// Search titles and descriptions for each page, in one place.
// Used in the browser (usePageMeta) and at build time (vite.config.js),
// which writes a separate HTML file per page so search engines see the
// right title, description and canonical address without running scripts.
// Plain data only: this file is also loaded by Node.

export const SITE_URL = 'https://www.hogben.solutions'

export const PAGES = {
  '/': {
    // Must match index.html, which is the home page's HTML.
    title: 'Christopher Hogben | Full-Stack MERN Developer | Hire Now',
    description:
      'Full-stack MERN developer specializing in building scalable web applications. MongoDB, Express, React, Node.js expertise. Available for hire in Kent.',
  },
  '/prices': {
    title: 'Website Pricing | Christopher Hogben',
    description:
      "Website and web app prices, from a £500 landing page to a full-stack platform. A one-off build price plus monthly hosting, with what's included at each level.",
  },
  '/hosting': {
    title: 'Web Hosting | Christopher Hogben',
    description:
      'Website hosting for £20 a month or £220 a year, with SSL, automatic backups, a contact form and priority email support.',
  },
}

export const NOT_FOUND = {
  title: 'Page not found | Christopher Hogben',
  description: "This page doesn't exist. Head back to the home page to see my work.",
  noindex: true,
}
