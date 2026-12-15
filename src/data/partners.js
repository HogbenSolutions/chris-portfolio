// Businesses recommended on this site.
//
//   ADD a partner:    copy an entry in PARTNERS, fill it in, and put its logo
//                     in public/images/partners/.
//   EDIT a partner:   change its entry: wording, packages, colours, where it shows.
//   REMOVE a partner: set `active: false` (or delete the entry). Its home
//                     page banner, Prices panel, footer link, contact form
//                     option and ?intro= link all go on the next deploy.
//                     Nothing else needs changing.
//
// No fees are involved. Links carry UTM tags so partners can see visits from
// this site in their analytics, and when a visitor asks for an introduction
// the enquiry email's subject starts "[Intro: <partner name>]".
// Plain data, so it can be checked and reused anywhere.

export const PARTNERS = [
  {
    // Used in links that pre-tick its contact form option: /?intro=vavavoom#contact
    id: 'vavavoom',
    active: true,
    name: 'VaVaVoom Videos',
    // What they do, in a few words (shown under their name in the footer)
    category: 'Video production in Kent',
    // Where they work (shown with a map pin on the banner and Prices panel)
    area: 'Based in Canterbury, for businesses in Kent',
    url: 'https://vavavoomvideos.com/',
    logo: {
      src: '/images/partners/vavavoom-videos.png',
      width: 630,
      height: 192,
      alt: 'VaVaVoom Videos: your image is our focus',
    },
    // Panel colours: buttons and prices, the soft glow, and text on the button
    colors: { accent: '#c9a43c', glow: '#7b55b8', ink: '#1a1306' },

    // Footer: listed under "Partners" on every page
    showInFooter: true,

    // Home page banner (leave out to have no banner). `recording` adds the
    // camera viewfinder touches (REC light and running timecode): for video.
    home: {
      heading: 'Need video content?',
      text: 'VaVaVoom Videos films and photographs businesses across Kent: videos for your website, client testimonials, social media content and headshots, all made by Alex Durham and her team.',
      services: ['Website videos', 'Testimonials', 'Social media content', 'Headshots', 'School films'],
      priceFrom: '£225',
      recording: true,
    },

    // Prices page panel (set showOnPrices: false to leave it off that page)
    showOnPrices: true,
    eyebrow: 'Recommended partner',
    heading: 'Need video for your new website?',
    description:
      'VaVaVoom Videos is a Kent video production company run by Alex Durham. Alex makes the videos and photos a website needs, from a short hero video to meet-the-team and service videos, delivered in landscape, square and portrait.',
    packages: [
      {
        name: 'Digital Profile Package',
        price: '£225',
        body: 'Up to 50 headshots and a 60-second intro video, from a 30-minute studio session.',
      },
      {
        name: 'Standard Website Bundle',
        price: '£1,925',
        body: 'A hero video, a company overview, four service videos and photos from the filming day.',
      },
      {
        name: 'Ultimate Website Bundle',
        price: '£2,925',
        body: 'Adds founder and meet-the-team videos and five service videos, all in landscape, square and portrait.',
      },
    ],
    packagesNote: '2027 prices.',

    // Contact form option (leave out to have no option for this partner)
    introOption: "I'm in Kent and I'd like video for my website too",
  },
]

/** Partners currently shown on the site. */
export const activePartners = PARTNERS.filter((p) => p.active)

/** A link to the partner's site, tagged so they can see it came from here. */
export function partnerLink(partner, placement) {
  const url = new URL(partner.url)
  url.searchParams.set('utm_source', 'hogben.solutions')
  url.searchParams.set('utm_medium', 'referral')
  url.searchParams.set('utm_campaign', 'partner')
  url.searchParams.set('utm_content', placement)
  return url.toString()
}

/** The partner's domain for display, e.g. "vavavoomvideos.com". */
export const partnerDomain = (partner) => new URL(partner.url).hostname.replace(/^www\./, '')
