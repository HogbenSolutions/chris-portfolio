// Search titles and descriptions for each page, in one place.
// Used in the browser (usePageMeta) and at build time (vite.config.js),
// which writes a separate HTML file per page so search engines see the
// right title, description and canonical address without running scripts.
// Plain data only: this file is also loaded by Node.

import { WORK } from './data/work.js'

export const SITE_URL = 'https://www.hogben.solutions'

export const PAGES = {
  '/': {
    // Must match index.html, which is the home page's HTML.
    title: 'Christopher Hogben | Full-Stack Web Developer in Kent',
    description:
      'Full-stack web developer based in Kent. I build and host websites and web apps for small businesses and startups, from booking systems to online shops.',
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
  '/privacy': {
    title: 'Privacy policy | Christopher Hogben',
    description:
      'How Christopher Hogben (Hogben Solutions) handles the details you send through this website: what is collected, why, who sees it and your rights.',
  },
  // One case-study page per product in the Work section
  ...Object.fromEntries(
    WORK.map((w) => [`/work/${w.slug}`, { title: `${w.name} case study | Christopher Hogben`, description: w.story.seoDescription }])
  ),
}

export const NOT_FOUND = {
  title: 'Page not found | Christopher Hogben',
  description: "This page doesn't exist. Head back to the home page to see my work.",
  noindex: true,
}
