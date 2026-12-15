// The live products shown in the Work section and on their case-study
// pages (/work/<slug>). Described only from their live sites and source
// code. Plain data: vite.config.js loads this too (via src/seo-pages.js).

export const WORK = [
  {
    id: 'bookanything',
    slug: 'book-anything',
    name: 'Book Anything',
    domain: 'bookanything.dev',
    url: 'https://bookanything.dev',
    status: 'Live',
    kicker: 'Website builder & booking platform',
    pitch:
      'Lets small, independent UK businesses build a website and take bookings and payments, without paying commission.',
    features: [
      "Payments go straight into each business's own Stripe account",
      'Two-way Google Calendar sync for every member of the team',
      '20 ready-made templates in seven styles',
      'Gift vouchers, memberships, deposits, a shop and discount codes',
      'Demo businesses anyone can log in to and try',
    ],
    stack: ['Next.js', 'MongoDB', 'Stripe', 'Google Calendar API', 'Claude API', 'Vercel'],
    secondary: { label: 'Try the live demo', href: 'https://bookanything.dev/#demos' },
    story: {
      seoDescription:
        'How I built Book Anything: websites with booking and payments for small UK businesses, with Stripe Connect, Google Calendar and no double bookings.',
      intro:
        'A website builder with booking and payments built in, for small appointment-based businesses such as salons, barbers, clinics and personal trainers. Each business gets its own site, and payments go straight into its own Stripe account.',
      facts: [
        { label: 'Status', value: 'Live, with paid plans since October 2026' },
        { label: 'For', value: 'Small appointment-based businesses' },
        { label: 'Plans', value: 'From £12 a month, 14-day free trial' },
        { label: 'Testing', value: 'About 390 automated tests' },
      ],
      sections: [
        {
          id: 'for',
          heading: "Who it's for",
          body: [
            'A salon, a barber or a clinic with a handful of staff needs three things online: a website, a way for customers to book, and a way to take payment. Book Anything puts all three in one place, set up around the staff, rooms and equipment the business actually has.',
            "The money never passes through the platform. Each business connects its own Stripe account, customers pay into it directly, and the business can see everything in its own Stripe dashboard.",
          ],
        },
        {
          id: 'features',
          heading: 'What a business gets',
          items: [
            { title: 'Its own website', body: 'A visual editor with 20 templates in seven styles and 71 kinds of section. Changes are saved as a draft and only go live when they are published.' },
            { title: 'Bookings that fit how it works', body: 'Customers book a member of staff, a room or a piece of equipment, and one service can need several at once, such as a therapist and a treatment room.' },
            { title: 'An admin calendar', body: "Drag bookings to move them, block out time, see the whole team's day, and add bookings for phone or walk-in customers." },
            { title: 'Payments its way', body: 'Pay at the appointment, a deposit or the full price up front. Refunds from the admin, and in-person payment by QR code.' },
            { title: 'Google Calendar for each member of staff', body: 'Busy time in Google stops customers booking that slot, and every booking appears in a separate calendar in Google.' },
            { title: 'Team logins and customer records', body: "Set roles or the business's own, a customer list with booking history, and data export or deletion when a customer asks." },
            { title: 'Add-ons when it needs them', body: 'An online shop, memberships and subscriptions, or a members-only site, plus gift vouchers, discounts, events and a sales report.' },
          ],
        },
        {
          id: 'hard-parts',
          heading: 'The hard parts',
          cards: true,
          items: [
            { title: 'One codebase, many businesses', body: "Every business's site runs from the same app, picked by the web address. Each database query is automatically limited to one business, and a query that forgets which business it is for fails loudly instead of showing someone else's data." },
            { title: 'No double bookings', body: "Bookings for a business are handled one at a time inside a database transaction, so two customers can't take the last slot. Tests fire bookings at the same moment: with two staff free, exactly two of five succeed." },
            { title: 'Payments straight to the business', body: "Choosing a time holds it for 35 minutes while the customer pays. Stripe confirms the payment through a signed webhook, abandoned holds expire on their own, and a refund can't be made twice, even from two screens at once." },
            { title: 'Calendars that stay private', body: "Only busy and free times are read from Google, never event titles or guests. They are refreshed when more than five minutes old, and the access tokens are stored encrypted." },
          ],
        },
        {
          id: 'now',
          heading: 'Where it is now',
          body: [
            'Live, with paid plans since October 2026: Website at £12, Booking Solo at £22 and Booking Plus at £39 a month, each with a 14-day free trial and no card needed. Demo businesses are open for anyone to log in to and try.',
            "Next on the list: card readers for in-person payments, connecting a business's existing Stripe account, custom domains that businesses can set up themselves, and two-step login for owners. AI-drafted first websites, using Claude, are built and being tested.",
          ],
        },
      ],
      stack: [
        { name: 'Next.js', use: "The whole app: every business's website, the booking pages and the admin, from one codebase." },
        { name: 'MongoDB and Mongoose', use: 'Data storage, with transactions for bookings and automatic per-business filtering.' },
        { name: 'Stripe Connect', use: "Payments into each business's own Stripe account, plus the platform's own subscriptions." },
        { name: 'Google Calendar API', use: 'Busy times in and bookings out, for each member of staff.' },
        { name: 'Luxon', use: "Booking times in each business's own time zone." },
        { name: 'FullCalendar', use: 'The admin calendar.' },
        { name: 'Cloudflare R2 and sharp', use: 'Image storage and resizing.' },
        { name: 'SendGrid', use: 'Booking and account emails.' },
        { name: 'Claude API', use: 'AI-drafted first websites (being tested).' },
        { name: 'Sentry and Vercel', use: 'Error tracking, hosting and the daily background jobs.' },
      ],
    },
    accent: '#34d399',
    accentInk: '#04140d',
    shots: {
      desktop: '/images/work/bookanything-desktop.webp',
      mobile: '/images/work/bookanything-mobile.webp',
    },
  },
  {
    id: 'modelling',
    slug: 'modelling-network',
    name: 'Modelling.Network',
    domain: 'modelling.network',
    url: 'https://modelling.network',
    status: 'Beta',
    kicker: 'Networking platform for UK creatives',
    pitch:
      "Helps models, photographers and other creatives find each other by where they'll shoot, with rates shown upfront.",
    features: [
      'Search by shoot location, using coverage areas drawn on a map',
      'Travel costs worked out from real road miles',
      "Two-way Google Calendar sync, so busy time can't be booked",
      'One log-in, with a separate profile for each role',
      'Direct messaging, plus group shoots and tours people can book',
    ],
    stack: ['Next.js', 'TypeScript', 'Express', 'MongoDB', 'Mapbox', 'Google Calendar API'],
    secondary: { label: 'Browse profiles', href: 'https://modelling.network/profiles' },
    story: {
      seoDescription:
        'How I built Modelling.Network: a UK directory for models, photographers and creatives, with map-drawn coverage areas, road-mile travel costs and calendar sync.',
      intro:
        'A UK directory and booking tool for photoshoot creatives: models, photographers, make-up artists, hair stylists, videographers, studios and locations. People search by where the shoot will be, and see prices, including travel, before they get in touch.',
      facts: [
        { label: 'Status', value: 'Beta, free while in beta' },
        { label: 'For', value: 'UK models, photographers and creatives' },
        { label: 'Profiles', value: 'Seven creative roles, one log-in' },
        { label: 'Size', value: '62 pages, 223 API endpoints' },
      ],
      sections: [
        {
          id: 'for',
          heading: "Who it's for",
          body: [
            'Organising a photoshoot means finding the right people near the right place, at a price that works. Modelling.Network lists models, photographers, make-up artists, hair stylists, videographers, studios and locations, and lets people search by where the shoot will happen rather than where someone lives.',
            'Each person draws the areas they will travel to on a map, and their rates and travel costs show in the search results, so the cost is clear before anyone gets in touch.',
          ],
        },
        {
          id: 'features',
          heading: 'What people get',
          items: [
            { title: 'A profile for each role', body: 'One log-in, with a separate profile for each role, such as model and photographer, each with its own portfolio, rates and calendar.' },
            { title: 'Search by shoot location', body: 'Find everyone whose coverage areas include the shoot location. Studios and locations are matched by their address.' },
            { title: 'Prices upfront', body: 'Day, half-day or hourly rates, TFP or "on request", plus the travel cost, shown in the results, with a budget filter.' },
            { title: 'Booking requests', body: 'Ask for time slots, and the other person accepts or declines. Both get an email and a calendar file.' },
            { title: 'Google Calendar', body: 'Busy time in Google is removed from the slots people can request, and confirmed bookings appear in Google.' },
            { title: 'Messages', body: 'One-to-one and group conversations, with photos.' },
            { title: 'Events, tours and portfolios', body: 'Studio days and group shoots with limited places, tours with stops along the way, and photo portfolios with content ratings, tags and drag-to-reorder.' },
          ],
        },
        {
          id: 'hard-parts',
          heading: 'The hard parts',
          cards: true,
          items: [
            { title: 'Search by drawn coverage areas', body: 'Coverage areas are saved as map shapes with a geographic index in MongoDB. A search turns the shoot location and radius into a circle and finds every profile whose areas overlap it, in a single database query.' },
            { title: 'Travel costs from real road miles', body: "The server asks Mapbox for the driving distance, rounds it up to the next 5 miles, takes off the person's free miles and applies their price per mile. If they are on tour nearby, it measures from the tour stop. If Mapbox can't answer, it estimates and says so." },
            { title: 'Photo uploads', body: 'Photos go straight from the browser to Google Cloud Storage through short-lived signed links. The server then makes thumbnail, medium and full-size WebP versions, and keeps the original so a photo can be re-cropped later.' },
            { title: 'Security', body: 'Log-in sessions in secure cookies, CSRF protection, accounts locked after repeated failed log-ins, and strict rate limits on sign-up and log-in shared across servers. Google Calendar access is stored encrypted, and event titles are never read.' },
          ],
        },
        {
          id: 'now',
          heading: 'Where it is now',
          body: [
            "In beta, and free while it is: every feature is free and no card is needed to sign up. The terms promise at least 30 days' notice before any paid plan.",
            "It's being shaped by the people using it, with more features to come.",
          ],
        },
      ],
      stack: [
        { name: 'Next.js and React', use: 'The website and app, written in TypeScript.' },
        { name: 'Express', use: 'The API, with Helmet, CSRF protection and rate limiting.' },
        { name: 'MongoDB and Mongoose', use: 'Data storage, including the geographic search on coverage areas.' },
        { name: 'Mapbox', use: 'Maps, drawing coverage areas, and driving distances for travel costs.' },
        { name: 'Google Calendar API', use: 'Busy times in and confirmed bookings out.' },
        { name: 'Google Cloud Storage and sharp', use: 'Photo storage and resizing.' },
        { name: 'Upstash Redis', use: 'Shared rate limits for sign-up and log-in.' },
        { name: 'SendGrid', use: 'Booking and account emails.' },
        { name: 'Sentry', use: 'Error tracking on the app and the API.' },
        { name: 'Google Cloud Run and GitHub Actions', use: 'Hosting for the API, deployed automatically.' },
      ],
    },
    accent: '#f4f4f5',
    accentInk: '#0a0a0a',
    shots: {
      desktop: '/images/work/modelling-desktop.webp',
      mobile: '/images/work/modelling-mobile.webp',
    },
  },
]
