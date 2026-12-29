/* Case studies. To add a client, append one object to CASE_STUDIES.
   quote: null hides the testimonial. A string shows it with quoteAttribution.
   Then add case-studies/<id>/index.html for that client's title and social tags.
   Use real, named clients only. */
(function () {
  var STUDIES = [
    {
      id: 'j15-tennis-academy',
      client: 'J15 Tennis Academy',
      location: 'Augusta, GA',
      liveUrl: 'https://j15tennisacademy.com',
      contactPath: '/contact',
      result: '10+ paying clients in 2 months',
      headline: 'From social-media-only to 10+ paying clients in 2 months.',
      cardLine: 'Augusta, GA. From a social media presence to a site for lesson requests and pre-order merch.',
      cardImage: {
        src: '/images/case-studies/j15-home-desktop.webp',
        alt: 'J15 Tennis Academy homepage on a desktop screen, with Request a Lesson on the first screen.',
        width: 1200,
        height: 678
      },
      lede: '10+ inquiries in the first 2 months, and all of them became paying customers, mostly for the youth clinic.',
      person: 'Coach Jordan Dingle, Head Coach and Founder, J15 Tennis Academy.',
      stats: [
        { value: '46', label: 'Search clicks at a 9.9% click rate' },
        { value: '98', label: 'Lighthouse performance, desktop' },
        { value: '21', label: 'Products in the shop' }
      ],
      statNote: '46 Google search clicks from 466 impressions, Aug 10 to Dec 3, 2026. Average search position 11.9.',
      problem: [
        'J15 Tennis Academy is in Augusta, GA. Coach Jordan Dingle, Head Coach and Founder, trains at Newman Tennis Center. He works with kids, juniors, high school players, tournament players, and adult learners. Programs include summer camp, youth development, private coaching, and group training.',
        'There was no website. Only a social media presence. There was no page to send people to, no way to collect inquiries, and no place to sell merch.',
        'Parents had to reach him directly to ask about clinics, meeting times, and his background and coaching. Merch orders were handled by hand.',
        'The goal was a site he could send people to. One that answers the common questions, collects inquiries, brings in inbound private lesson requests, and sells merch without him chasing people for sizes, names, and payment.'
      ],
      built: [
        {
          heading: 'The site',
          paragraphs: [
            'Request a Lesson is on the first screen. A Contact Coach link sits in the menu on every page.',
            'Pages for About, Programs, Gallery, and Contact. Program details a parent needs are on the page, including the summer weekly rate ($150) and drop-in ($35).',
            'The contact form sends lesson requests straight to Coach Jordan\u2019s business inbox.',
            'Lighthouse on Dec 2, 2026 scored desktop performance 98 and mobile 83. Accessibility, best practices, and SEO all scored 100 on mobile.'
          ]
        },
        {
          heading: 'The shop',
          paragraphs: [
            'The pre-order merch shop is at [j15tennisacademy.com/shop](https://j15tennisacademy.com/shop). Youth and adult tees, crewnecks, hoodies, and long sleeves, with sizes and a player-name field. 21 products.',
            'A real cart. Add several items and pay shipping once. Flat-rate shipping, or free local pickup in Augusta. Gear is made to order, so no stock sits on a shelf. Merch order alerts go to Coach Jordan\u2019s business inbox.'
          ]
        },
        {
          heading: 'The week',
          paragraphs: [
            'Orders close Sunday. Gear is ready for pickup or shipped about 7 days later. Most orders are ready by Friday. The goal: nobody waits two weeks.'
          ],
          list: [
            'Monday, buy blanks and place the transfer order.',
            'Wednesday, press.',
            'Thursday, pack, ship, and text pickup customers.',
            'Friday, hand out pickups.'
          ]
        },
        {
          heading: 'Timeline',
          timeline: [
            { when: 'May 2026', text: 'The site went live.' },
            { when: 'Aug 10, 2026', text: 'Google Search Console tracking began.' },
            { when: 'Nov 24 to 26, 2026', text: 'The shop was built out: weekly pre-order flow, cart, flat-rate shipping, and free Augusta pickup.' },
            { when: 'Nov 25, 2026', text: 'The first shop order came in.' },
            { when: 'Nov 29 to 30, 2026', text: 'Gallery photos were resized and cached for faster loads.' },
            { when: 'Dec 2, 2026', text: 'Google Analytics went live, and the cart got its prices and options.' }
          ],
          paragraphs: [
            'The shop took about 1 week from first work to a working cart.'
          ]
        },
        {
          heading: 'Care',
          paragraphs: [
            'J15 is on the [$35/month Luminate care plan](/pricing#website-care), which covers hosting, updates, and small edits.'
          ]
        }
      ],
      outcome: 'The site now answers the repeat questions about clinics, meeting times, and his coaching. The shop handles merch orders.',
      before: [
        'Social media only. No website.',
        'No inquiry form, and no page to send people to.',
        'Merch orders handled by hand.'
      ],
      after: [
        {
          src: '/images/case-studies/j15-home-desktop.webp',
          alt: 'J15 Tennis Academy homepage on a desktop screen, with Request a Lesson on the first screen.',
          width: 1200,
          height: 678,
          caption: 'Homepage, desktop'
        },
        {
          src: '/images/case-studies/j15-home-mobile.webp',
          alt: 'J15 Tennis Academy homepage on a phone, with Request a Lesson on the first screen.',
          width: 640,
          height: 1385,
          caption: 'Homepage, phone',
          phone: true
        },
        {
          src: '/images/case-studies/j15-shop-desktop.webp',
          alt: 'J15 Tennis Academy pre-order shop on a desktop screen, with youth tees, crewnecks, and a hoodie.',
          width: 1200,
          height: 940,
          caption: 'Shop, desktop'
        },
        {
          src: '/images/case-studies/j15-contact-desktop.webp',
          alt: 'J15 Tennis Academy contact form on a desktop screen, with name, email, phone, and a lesson request.',
          width: 752,
          height: 590,
          caption: 'Contact form, desktop'
        }
      ],
      quote: null,
      quoteAttribution: 'Coach Jordan Dingle, Head Coach and Founder, J15 Tennis Academy'
    },
    {
      id: 'mondi-outdoor-services',
      client: 'Mondi Outdoor Services',
      location: 'Athens and Augusta, GA',
      liveUrl: 'https://www.mondioutdoor.com/',
      contactPath: '/contact',
      result: '15+ quote requests since launch.',
      headline: '15+ quote requests since launch.',
      cardLine: 'Lawn care and landscaping in Athens and Augusta, GA, with no website before.',
      cardImage: {
        src: '/images/case-studies/mondi-home-desktop.webp',
        alt: 'Mondi Outdoor Services homepage on a desktop screen, with Get a free estimate on the first screen.',
        width: 1200,
        height: 844
      },
      lede: 'Mondi Outdoor Services is a lawn-care and landscaping company serving Athens and Augusta, GA. The site launched on Oct 25, 2026. As of December, it has brought in 15+ quote-form submissions.',
      person: 'Jacob Mondi, Owner. Live at mondioutdoor.com.',
      stats: [
        { value: '15+', label: 'Quote requests since launch' },
        { value: '26', label: 'Google search clicks from 304 impressions' },
        { value: 'Both', label: 'City pages already in Google results' }
      ],
      statNote: '26 clicks from 304 impressions, an 8.6% click rate, Oct 23 to Dec 2, 2026. Average search position 52.8. The Athens and Augusta pages are already in the results. Their totals are not added to the 26.',
      problemHeading: 'Nowhere to send a customer for a quote.',
      builtHeading: 'A site for estimates, in both cities.',
      beforeAfterHeading: 'No website, then a place to ask for an estimate.',
      ctaHeading: 'Want a site that brings in quote requests and shows up in the cities you serve?',
      ctaText: '',
      problem: [
        'Mondi Outdoor Services serves homeowners in Athens and Augusta, GA, with weekly property maintenance, cleanups, sod, irrigation, pressure washing, holiday lighting, and related outdoor work.',
        'They had no website. There was nowhere to send a customer for a quote, around the clock. Leads came only from social media, referrals, and word of mouth. Many of the same questions had to be answered over the phone, every time.',
        'The goal was a site people could use any time to request a quote, without phone tag. It needed to answer those questions, put a free-estimate call to action across the site, show finished work, introduce the company on video, and give each city its own page.'
      ],
      built: [
        {
          heading: 'The site',
          paragraphs: [
            'A "Get a free estimate" button sits in the header and on the first screen of the home page. The Athens page has "Get a Free Athens Estimate" and tap-to-call. The Augusta page has "Get a Free Augusta Estimate" and tap-to-call. The contact page is the estimate form itself.',
            'Dedicated location pages at [/athens-ga](https://www.mondioutdoor.com/athens-ga) and [/augusta-ga](https://www.mondioutdoor.com/augusta-ga), plus a Christmas Lighting page, a Services page, and city mentions in the header and footer.',
            'The Our Work page shows before-and-after photos from properties they have worked on.',
            'The home page has a short introduction video from the team, with Mondi explaining the company, the work, and where they serve.',
            'The site answers the questions that used to come in over the phone.'
          ]
        },
        {
          heading: 'Timeline',
          timeline: [
            { when: 'Oct 25, 2026', text: 'The site launched publicly at mondioutdoor.com. The sitemap was submitted to Google Search Console, and analytics was set up.' },
            { when: 'Nov 11, 2026', text: 'An Instagram launch post went out.' },
            { when: 'December 2026', text: '15+ quote-form submissions so far.' }
          ]
        }
      ],
      outcome: 'People can request an estimate any time, get the repeat answers on the site, and land on a page for the city they are in.',
      before: [
        'No website.',
        'Nowhere to send a customer for a quote, any time.',
        'Leads only from social media, referrals, and word of mouth.',
        'The same questions answered over the phone, every time.'
      ],
      after: [
        {
          src: '/images/case-studies/mondi-home-desktop.webp',
          alt: 'Mondi Outdoor Services homepage on a desktop screen, with Get a free estimate on the first screen.',
          width: 1200,
          height: 844,
          caption: 'Homepage, desktop'
        },
        {
          src: '/images/case-studies/mondi-home-mobile.webp',
          alt: 'Mondi Outdoor Services homepage on a phone, with Get a free estimate on the first screen.',
          width: 640,
          height: 1385,
          caption: 'Homepage, phone',
          phone: true
        },
        {
          src: '/images/case-studies/mondi-our-work-desktop.webp',
          alt: 'Mondi Outdoor Services Our Work page on a desktop screen, with before-and-after photos and Get a free estimate in the header.',
          width: 1200,
          height: 844,
          caption: 'Our Work, desktop'
        },
        {
          src: '/images/case-studies/mondi-our-work-mobile.webp',
          alt: 'Mondi Outdoor Services Our Work page on a phone, with before-and-after photos.',
          width: 640,
          height: 1385,
          caption: 'Our Work, phone',
          phone: true
        },
        {
          src: '/images/case-studies/mondi-video-desktop.webp',
          alt: 'Introduction video on the Mondi Outdoor Services home page, with the team outdoors.',
          width: 1200,
          height: 844,
          caption: 'Introduction video, desktop'
        },
        {
          src: '/images/case-studies/mondi-athens-desktop.webp',
          alt: 'Mondi Outdoor Services Athens page on a desktop screen, with Get a Free Athens Estimate and tap-to-call.',
          width: 1200,
          height: 844,
          caption: 'Athens page, desktop'
        },
        {
          src: '/images/case-studies/mondi-augusta-desktop.webp',
          alt: 'Mondi Outdoor Services Augusta page on a desktop screen, with Get a Free Augusta Estimate and tap-to-call.',
          width: 1200,
          height: 844,
          caption: 'Augusta page, desktop'
        }
      ],
      quote: null,
      quoteAttribution: 'Jacob Mondi, Owner, Mondi Outdoor Services'
    },
    {
      id: 'there-is-hope-ministries',
      client: 'There Is H.O.P.E. Ministries',
      location: '',
      liveUrl: 'https://www.thereishopeministries.org/',
      contactPath: '/contact',
      result: 'A ministry homepage that took 20.6 seconds to show on a phone now shows in 1.2.',
      headline: 'A ministry homepage that took 20.6 seconds to show on a phone now shows in 1.2.',
      cardLine: 'A ministry with no website before. The homepage that followed took 20.6 seconds on a phone and now shows in 1.2.',
      cardImage: {
        src: '/images/case-studies/hope-home-desktop.webp',
        alt: 'There Is H.O.P.E. Ministries homepage on a desktop screen.',
        width: 1200,
        height: 844
      },
      lede: 'A clear path to understand the ministry, join, and get in contact.',
      person: 'There Is H.O.P.E. Ministries, led by Sis Tahalia. Live at thereishopeministries.org.',
      stats: [
        { value: '1.2s', label: 'Mobile Largest Contentful Paint, down from 20.6 seconds' },
        { value: '100', label: 'Mobile performance score, up from 67' },
        { value: '100', label: 'Desktop performance score' }
      ],
      statNote: 'Lighthouse. The before numbers are from the speed fix, about Nov 11, 2026. The after numbers are from Dec 2, 2026.',
      problemHeading: 'No website, then a homepage too heavy for a phone.',
      builtHeading: 'Pages to understand, join, and get in contact. And a faster homepage.',
      beforeAfterHeading: 'Social media only, then a site that loads.',
      ctaHeading: 'Want a ministry site that loads on a phone and makes it clear how to understand, join, and get in contact?',
      ctaText: '',
      problem: [
        'There was no website. The ministry was only on social media and through word of mouth, so there was no single place to send someone who wanted to understand the work, join, or get in touch.',
        'When a homepage was in place, it was too heavy to use well on a phone. A measured Lighthouse run put mobile Largest Contentful Paint at 20.6 seconds and the mobile performance score at 67.',
        'The biggest causes were a 1.7 MB hero image and a 1.4 MB seal shown at about 50 pixels.',
        'The goal was a site that helps anyone understand the ministry, its purpose, how to join, or how to get in contact, with Our Heart, Tea & Chat, the H.O.P.E. Journey, and contact easy to find, and a homepage that loads on a phone.'
      ],
      built: [
        {
          heading: 'The site',
          paragraphs: [
            'Pages for Our Heart, Tea & Chat, the H.O.P.E. Journey, and Contact, so someone can understand the ministry, its purpose, how to join, and how to get in touch.',
            'There is a public contact path. The live site is [thereishopeministries.org](https://www.thereishopeministries.org/).'
          ]
        },
        {
          heading: 'The speed rebuild',
          paragraphs: [
            'About Nov 11, 2026, the oversized hero and seal were fixed.',
            'A Dec 2, 2026 Lighthouse run scored mobile and desktop performance at 100, with mobile Largest Contentful Paint of 1.2 seconds.'
          ]
        },
        {
          heading: 'Care',
          paragraphs: [
            'There Is H.O.P.E. Ministries is on a Luminate care plan. Care covers hosting, updates, and small edits.'
          ]
        },
        {
          heading: 'Timeline',
          timeline: [
            { when: 'About Nov 11, 2026', text: 'Speed rebuild. Mobile Largest Contentful Paint was 20.6 seconds before the fix, and the mobile performance score was 67.' },
            { when: 'Dec 2, 2026', text: 'Follow-up Lighthouse run: mobile Largest Contentful Paint 1.2 seconds, performance 100 on mobile and desktop.' },
            { when: 'December 2026', text: 'After the latest updates, the site is just now launching in a real way.' }
          ]
        }
      ],
      outcome: 'The homepage now shows in 1.2 seconds on a phone, with a clear path to understand the ministry, join, and get in contact.',
      before: [
        'No website. Only social media and word of mouth.',
        'No single place to understand the work, join, or get in touch.',
        'The homepage that followed was too heavy on a phone: a 1.7 MB hero image and a 1.4 MB seal shown at about 50 pixels.',
        'Mobile Largest Contentful Paint was 20.6 seconds. The mobile performance score was 67.'
      ],
      after: [
        {
          src: '/images/case-studies/hope-home-desktop.webp',
          alt: 'There Is H.O.P.E. Ministries homepage on a desktop screen.',
          width: 1200,
          height: 844,
          caption: 'Homepage, desktop'
        },
        {
          src: '/images/case-studies/hope-home-mobile.webp',
          alt: 'There Is H.O.P.E. Ministries homepage on a phone.',
          width: 640,
          height: 1385,
          caption: 'Homepage, phone',
          phone: true
        },
        {
          src: '/images/case-studies/hope-contact-desktop.webp',
          alt: 'There Is H.O.P.E. Ministries contact page on a desktop screen.',
          width: 1200,
          height: 844,
          caption: 'Contact page, desktop'
        }
      ],
      quote: null,
      quoteAttribution: 'Sis Tahalia, There Is H.O.P.E. Ministries'
    },
    {
      id: 'odell-cleveland',
      client: 'Odell Cleveland',
      location: 'Greensboro, NC, and Rock Hill, SC',
      liveUrl: 'https://odellcleveland.com/',
      contactPath: '/contact',
      result: 'A site for faith leaders to start a strategy session and pay for coaching online.',
      headline: 'A site for faith leaders to start a strategy session and pay for coaching online.',
      cardLine: 'Greensboro, NC, and Rock Hill, SC. No website before, now a public home for the practice.',
      cardImage: {
        src: '/images/case-studies/odell-cleveland-home-desktop.webp',
        alt: 'Odell Cleveland homepage on a desktop screen, with Schedule a Strategy Session on the first screen.',
        width: 1200,
        height: 844
      },
      lede: 'Odell Cleveland is a strategic-growth practice for faith leaders and organizations. Before the site, there was no website. odellcleveland.com launched publicly on Jul 13, 2026.',
      person: 'Odell Cleveland. Live at odellcleveland.com. Offices in Greensboro, NC, and Rock Hill, SC, with clients nationwide virtually.',
      stats: [
        { value: '97', label: 'Mobile Lighthouse performance' },
        { value: '154', label: 'Google search clicks, Mar 1 to Dec 3, 2026' },
        { value: 'Path', label: 'Schedule a Strategy Session' }
      ],
      statNote: '154 clicks from 2,354 impressions, Mar 1 to Dec 3, 2026, on the non-www property. Average position 11.5. Recent days in that window may still change. Most of the clearly labeled search traffic is the brand name. This is not a search-traffic lift. Schedule a Strategy Session leads to the contact form.',
      problemHeading: 'No website before.',
      builtHeading: 'A site to start a strategy session and pay for coaching.',
      beforeAfterHeading: 'No website, then a public home for the practice.',
      ctaHeading: 'Want a site that makes starting a conversation and paying online the obvious next step?',
      ctaText: '',
      problem: [
        'Odell Cleveland works with pastors, churches, and faith-based organizations on strategic partnerships, fractional executive leadership, and leadership coaching. He works in person from offices in North Carolina and South Carolina, and with clients across the country virtually.',
        'There was no website. The practice needed a public site that presented the work and made it possible to start a strategy session and pay for coaching online.',
        'A visitor should be able to understand the work, start a strategy session, and pay for a coaching plan without a long email chain.'
      ],
      built: [
        {
          heading: 'The site',
          paragraphs: [
            'Pages for About, Services, Pricing, Resources, and Contact, plus related public paths.',
            'A "Schedule a Strategy Session" call to action sits in the header and on the first screen of the home, services, and contact pages. That button leads to the contact form, where a visitor can describe the organization and the service they want.',
            'Online payment for coaching plans is on the pricing page. The live site is [odellcleveland.com](https://odellcleveland.com/).'
          ]
        },
        {
          heading: 'Care',
          paragraphs: [
            'Odell Cleveland is on a Luminate care plan. Care covers hosting, updates, and small edits.'
          ]
        },
        {
          heading: 'Timeline',
          timeline: [
            { when: 'Jul 13, 2026', text: 'The site launched publicly at odellcleveland.com.' },
            { when: 'Dec 2, 2026', text: 'Lighthouse run: mobile performance 97, desktop 89, mobile Largest Contentful Paint 2.3 seconds.' }
          ],
          paragraphs: [
            'The work came as a referral from Alicia Fitts.',
            'This study does not claim a count of booked strategy sessions or payments. Schedule a Strategy Session goes to the contact form.'
          ]
        }
      ],
      outcome: 'The site presents the practice, puts Schedule a Strategy Session on the first screen, and lets someone pay for a coaching plan online.',
      before: [
        'No website.',
        'No public page to start a strategy session.',
        'No way to pay for a coaching plan online.'
      ],
      after: [
        {
          src: '/images/case-studies/odell-cleveland-home-desktop.webp',
          alt: 'Odell Cleveland homepage on a desktop screen, with Schedule a Strategy Session on the first screen.',
          width: 1200,
          height: 844,
          caption: 'Homepage, desktop'
        },
        {
          src: '/images/case-studies/odell-cleveland-home-mobile.webp',
          alt: 'Odell Cleveland homepage on a phone, with Schedule a Strategy Session on the first screen.',
          width: 640,
          height: 1385,
          caption: 'Homepage, phone',
          phone: true
        },
        {
          src: '/images/case-studies/odell-cleveland-services-desktop.webp',
          alt: 'Odell Cleveland services page on a desktop screen, with the same strategy-session path.',
          width: 1200,
          height: 844,
          caption: 'Services, desktop'
        },
        {
          src: '/images/case-studies/odell-cleveland-contact-form-desktop.webp',
          alt: 'Odell Cleveland contact form on a desktop screen, the form Schedule a Strategy Session leads to.',
          width: 1200,
          height: 844,
          caption: 'Contact form, desktop'
        }
      ],
      quote: null,
      quoteAttribution: 'Odell Cleveland, odellcleveland.com'
    },
    {
      id: 'florida-tennis-family',
      client: 'Florida Tennis Family',
      location: 'Florida',
      liveUrl: 'https://www.floridatennisfamily.org/',
      contactPath: '/contact',
      result: '10+ club signups.',
      headline: '10+ club signups.',
      cardLine: 'The official Florida Section of the American Tennis Association. A public home for clubs, players, and events.',
      cardImage: {
        src: '/images/case-studies/florida-tennis-family-home-desktop.webp',
        alt: 'Florida Tennis Family homepage on a desktop screen, with paths to find a club or register a club.',
        width: 1200,
        height: 844
      },
      lede: 'Florida Tennis Family needed a redesigned public home for clubs, players, events, and the community. The family approved the direction on the first pitch, and the site was live on a temporary link about two days later. As of December 2026, it has brought in 10+ club signups.',
      person: 'Florida Tennis Family, the official Florida Section of the American Tennis Association. Live at floridatennisfamily.org.',
      stats: [
        { value: '10+', label: 'Club signups' },
        { value: 'First', label: 'Approved on the first pitch' },
        { value: '2 days', label: 'To a temporary link' }
      ],
      statNote: '10+ club signups as of December 2026, not an exact count. Four design directions went out on Jun 21, 2026, a clickable prototype on Jun 22, and the site was live on a temporary link on Jun 23. It launched publicly at floridatennisfamily.org on Oct 23, 2026.',
      problemHeading: 'The organization needed one public home.',
      builtHeading: 'A site for clubs, events, and the community.',
      beforeAfterHeading: 'A redesign, then one place for clubs and events.',
      ctaHeading: 'Want a community site that can be approved quickly and go live fast?',
      ctaText: '',
      problem: [
        'Florida Tennis Family is a statewide tennis organization, the official Florida Section of the American Tennis Association. It was established in January 2026 by co-founders James Leggett, Christina Turner, and George Henry.',
        'The site is a hub for clubs, players, events, a magazine, lessons, volunteering, and club registration. People need one place to find those things and get involved.',
        'They had a website, but it needed a redesign. The organization needed a public home that could hold clubs, events, and community information in one place.',
        'The goal was a site that feels like the organization\'s public home, makes events, clubs, registration, and contact easy to find, and can be approved quickly.'
      ],
      built: [
        {
          heading: 'The site',
          paragraphs: [
            'Pages for Clubs, Events, Magazine, Shop, Gallery, Lessons, Register, Volunteer, About, Board, FAQ, Donate, and Contact.',
            'A club directory with a statewide map. As of Dec 3, 2026, the live site shows 9 member clubs. That is what the directory lists, not a separate count on top of the 10+ club signups.',
            'An events calendar with registration links. As of Dec 3, 2026, the live site lists 3 upcoming tournaments.',
            'Calls to action on the first screen to find a club or register a club.',
            'Four design directions, then a clickable prototype, before build-out. The live site is [floridatennisfamily.org](https://www.floridatennisfamily.org/).'
          ]
        },
        {
          heading: 'Care',
          paragraphs: [
            'Florida Tennis Family is on a Luminate care plan. Care covers hosting, updates, and small edits.'
          ]
        },
        {
          heading: 'Timeline',
          timeline: [
            { when: 'Jun 21, 2026', text: 'Four design directions sent.' },
            { when: 'Jun 22, 2026', text: 'Clickable prototype sent. The family approved the direction on the first pitch.' },
            { when: 'Jun 23, 2026', text: 'The site was live on a temporary link, about two days after the first design directions.' },
            { when: 'Oct 23, 2026', text: 'The site launched publicly at floridatennisfamily.org.' },
            { when: 'December 2026', text: '10+ club signups so far.' }
          ]
        }
      ],
      outcome: 'The site is the organization\'s public home. As of December 2026 it has brought in 10+ club signups. Membership sign-ups beyond those clubs, event registrations, and contact counts from the site are not known yet, so they are not claimed.',
      before: [
        'They had a website, and it needed a redesign.',
        'Clubs, events, and community information were not in one public home.',
        'No approved direction, and no temporary link yet.'
      ],
      after: [
        {
          src: '/images/case-studies/florida-tennis-family-home-desktop.webp',
          alt: 'Florida Tennis Family homepage on a desktop screen, with paths to find a club or register a club.',
          width: 1200,
          height: 844,
          caption: 'Homepage, desktop'
        },
        {
          src: '/images/case-studies/florida-tennis-family-home-mobile.webp',
          alt: 'Florida Tennis Family homepage on a phone.',
          width: 640,
          height: 1385,
          caption: 'Homepage, phone',
          phone: true
        },
        {
          src: '/images/case-studies/florida-tennis-family-events-desktop.webp',
          alt: 'Florida Tennis Family events calendar on a desktop screen, with upcoming tournaments and registration links.',
          width: 1200,
          height: 844,
          caption: 'Events calendar, desktop'
        },
        {
          src: '/images/case-studies/florida-tennis-family-clubs-desktop.webp',
          alt: 'Florida Tennis Family club directory on a desktop screen, with a statewide map and a list of member clubs.',
          width: 1200,
          height: 844,
          caption: 'Club directory, desktop'
        }
      ],
      quote: 'Luminate web design is an outstanding company that truly exemplifies professionalism, organization, and exceptional customer service. Their team is extremely responsive, attentive to questions and requests, and committed to ensuring customer satisfaction. They design my website, and I couldn\'t be happier with the results! Their attention to detail, creativity, and dedication to delivering a quality product made the entire experience a pleasure. I highly recommend luminate web design to anyone looking for a reliable, professional, and talented web design company. I would give them a 10 out of 10 without hesitation.',
      quoteAttribution: 'Christina Turner, Co-Founder, Florida Tennis Family. Google review.'
    },
    {
      id: 'realistic-impressions',
      client: 'Realistic Impressions',
      location: 'Atlanta, GA',
      liveUrl: 'https://www.realisticimpressions.com/',
      contactPath: '/contact',
      result: 'A custom apparel shop site with a working quote request, a work gallery, and a clear path from services to pricing.',
      headline: 'A custom apparel shop site with a working quote request, a work gallery, and a clear path from services to pricing.',
      cardLine: 'Atlanta custom apparel print shop. No website before. A quote form, a work gallery, and pricing.',
      cardImage: {
        src: '/images/case-studies/realistic-impressions-home-desktop.webp',
        alt: 'Realistic Impressions homepage on a desktop screen, with Get a Free Quote and See Our Work on the first screen.',
        width: 1200,
        height: 844
      },
      lede: 'Realistic Impressions had no website before. Customers needed a place to see the work, understand the services, and request a quote. The site launched publicly on Mar 8, 2026. The quote form is working. This study does not claim a quote-submission count.',
      person: 'Rashad Baker\'s custom apparel print shop. Live at realisticimpressions.com.',
      stats: [
        { value: 'Working', label: 'Quote form' },
        { value: '100', label: 'Desktop Lighthouse performance' },
        { value: 'Mar 8', label: 'Launched in 2026' }
      ],
      statNote: 'The quote form is working as of Dec 3, 2026. A quote-submission count is not confirmed, so it is not claimed. Desktop Lighthouse performance is 100, with accessibility and SEO at 100, from a Dec 2, 2026 run. The site launched publicly on Mar 8, 2026.',
      problemHeading: 'No website, and no place to request a quote.',
      builtHeading: 'Services, a work gallery, and a working quote form.',
      beforeAfterHeading: 'No website, then a shop site with a quote path.',
      ctaHeading: 'Want a shop site that makes the quote the obvious next step?',
      ctaText: '',
      problem: [
        'Realistic Impressions is a custom apparel print shop in Atlanta. Customers need to see finished work, understand the services, and request a quote for business and workwear, events, teams and schools, or personal brands.',
        'There was no website. The shop needed a public site with a clear quote path, a place to show the work, and a way to explain services and pricing.',
        'The goal was a site that shows services and finished work, explains pricing at a high level, and makes it easy to request a quote.'
      ],
      built: [
        {
          heading: 'The site',
          paragraphs: [
            'Pages for Services, Work, Pricing, FAQ, and Quote, plus privacy.',
            'Sections for business and workwear, events, teams and schools, and personal brands.',
            'A work gallery of printed pieces for real clients, events, and ideas, organized by those categories.',
            'A "Get a Quote" call to action, also written "Get a Free Quote," sits in the header and on the first screen of the home page.',
            'The quote form asks for name, email, project type, quantity, timeline, and details. It is working as of Dec 3, 2026. The live site is [realisticimpressions.com](https://www.realisticimpressions.com/).'
          ]
        },
        {
          heading: 'Care',
          paragraphs: [
            'Realistic Impressions is on a Luminate care plan, the longest-running care subscription on file. Care covers hosting, updates, and small edits.'
          ]
        },
        {
          heading: 'Timeline',
          timeline: [
            { when: 'Mar 8, 2026', text: 'The site launched publicly at realisticimpressions.com.' },
            { when: 'Nov 29, 2026', text: 'The quote form went live in production.' },
            { when: 'Dec 2, 2026', text: 'Lighthouse run: desktop performance 100, with accessibility and SEO at 100.' },
            { when: 'Dec 3, 2026', text: 'The quote form is working.' }
          ]
        }
      ],
      outcome: 'Customers can see the services and the work, read pricing at a high level, and request a quote.',
      before: [
        'No website.',
        'No public place to see the work or the services.',
        'No quote form.'
      ],
      after: [
        {
          src: '/images/case-studies/realistic-impressions-home-desktop.webp',
          alt: 'Realistic Impressions homepage on a desktop screen, with Get a Free Quote and See Our Work on the first screen.',
          width: 1200,
          height: 844,
          caption: 'Homepage, desktop'
        },
        {
          src: '/images/case-studies/realistic-impressions-home-mobile.webp',
          alt: 'Realistic Impressions homepage on a phone.',
          width: 640,
          height: 1385,
          caption: 'Homepage, phone',
          phone: true
        },
        {
          src: '/images/case-studies/realistic-impressions-work-desktop.webp',
          alt: 'Realistic Impressions Our Work gallery on a desktop screen, organized by business and workwear, schools and teams, events, and personal brands.',
          width: 1200,
          height: 844,
          caption: 'Our Work, desktop'
        },
        {
          src: '/images/case-studies/realistic-impressions-quote-desktop.webp',
          alt: 'Realistic Impressions Get a Quote page on a desktop screen, with the quote request form.',
          width: 1200,
          height: 844,
          caption: 'Quote form, desktop'
        }
      ],
      quote: 'This was the easiest website-creation experience I have ever had. I appreciate how quickly it provides results and how accurately it responds to my requests.',
      quoteAttribution: 'Rashad Baker, Realistic Impressions. Google review.'
    }
  ];

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function appendRich(parent, text) {
    var re = /\[([^\]]+)\]\(([^)]+)\)/g;
    var last = 0;
    var match;
    while ((match = re.exec(text))) {
      if (match.index > last) parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      var href = match[2];
      if (!/^(https?:\/\/|\/)/.test(href)) href = '/';
      var link = el('a', 'textlink');
      link.href = href;
      link.textContent = match[1];
      if (/^https?:\/\//.test(href)) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      parent.appendChild(link);
      last = match.index + match[0].length;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  function paragraph(text, className) {
    var p = el('p', className || 'cs-copy');
    appendRich(p, text);
    return p;
  }

  function shot(image, lazy) {
    var figure = el('figure', 'cs-shot' + (image.phone ? ' is-phone' : ''));
    var img = el('img');
    img.src = image.src;
    img.alt = image.alt;
    img.width = image.width;
    img.height = image.height;
    img.decoding = 'async';
    if (lazy) img.loading = 'lazy';
    figure.appendChild(img);
    if (image.caption) figure.appendChild(el('figcaption', 'cs-cap')).textContent = image.caption;
    return figure;
  }

  function renderIndex(root) {
    if (!root) return;
    STUDIES.forEach(function (study, index) {
      var card = el('a', 'cs-card');
      card.href = '/case-studies/' + study.id;

      var result = el('p', 'cs-result');
      result.textContent = study.result;
      card.appendChild(result);

      var client = el('p', 'cs-client');
      client.textContent = study.client;
      card.appendChild(client);

      var media = el('figure', 'cs-card-media');
      var img = el('img');
      img.src = study.cardImage.src;
      img.alt = study.cardImage.alt;
      img.width = study.cardImage.width;
      img.height = study.cardImage.height;
      img.decoding = 'async';
      if (index === 0) img.setAttribute('fetchpriority', 'high');
      else img.loading = 'lazy';
      media.appendChild(img);
      card.appendChild(media);

      card.appendChild(paragraph(study.cardLine, 'cs-line'));

      var more = el('span', 'cs-more');
      more.appendChild(document.createTextNode('Read the case study'));
      var arrow = el('span', 'cs-more-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = '\u2192';
      more.appendChild(arrow);
      card.appendChild(more);

      root.appendChild(card);
    });
  }

  function renderStudy(root, id) {
    if (!root) return;
    var study = null;
    for (var i = 0; i < STUDIES.length; i++) {
      if (STUDIES[i].id === id) study = STUDIES[i];
    }
    if (!study) {
      root.appendChild(paragraph('That case study is not on this page.', 'cs-copy'));
      var back = el('a', 'textlink');
      back.href = '/case-studies';
      back.textContent = 'All case studies';
      root.appendChild(back);
      return;
    }

    var kicker = el('p', 'cs-kicker cs-hero-bit');
    var backLink = el('a', 'textlink');
    backLink.href = '/case-studies';
    backLink.textContent = 'Case studies';
    kicker.appendChild(backLink);
    kicker.appendChild(document.createTextNode(' \u00b7 ' + study.client));
    if (study.location) kicker.appendChild(document.createTextNode(' \u00b7 ' + study.location));
    root.appendChild(kicker);

    var h1 = el('h1', 'serif cs-headline cs-hero-bit');
    h1.textContent = study.headline;
    root.appendChild(h1);

    root.appendChild(paragraph(study.lede, 'cs-lede cs-hero-bit'));
    root.appendChild(paragraph(study.person, 'cs-person cs-hero-bit'));

    var stats = el('div', 'cs-stats cs-hero-bit');
    study.stats.forEach(function (item) {
      var stat = el('div', 'cs-stat');
      var value = el('p', 'cs-stat-value');
      value.textContent = item.value;
      var label = el('p', 'cs-stat-label');
      label.textContent = item.label;
      stat.appendChild(value);
      stat.appendChild(label);
      stats.appendChild(stat);
    });
    root.appendChild(stats);
    if (study.statNote) root.appendChild(paragraph(study.statNote, 'cs-note cs-hero-bit'));

    var problem = el('section', 'cs-block');
    problem.setAttribute('aria-labelledby', 'problem-heading');
    var problemKicker = el('p', 'cs-eyebrow');
    problemKicker.textContent = 'The problem';
    var problemH = el('h2', 'serif cs-h2');
    problemH.id = 'problem-heading';
    problemH.textContent = study.problemHeading || 'No site to send people to.';
    problem.appendChild(problemKicker);
    problem.appendChild(problemH);
    study.problem.forEach(function (text) { problem.appendChild(paragraph(text)); });
    root.appendChild(problem);

    var built = el('section', 'cs-block');
    built.setAttribute('aria-labelledby', 'built-heading');
    var builtKicker = el('p', 'cs-eyebrow');
    builtKicker.textContent = 'What we built';
    var builtH = el('h2', 'serif cs-h2');
    builtH.id = 'built-heading';
    builtH.textContent = study.builtHeading || 'A site for lessons, and a shop that takes the order.';
    built.appendChild(builtKicker);
    built.appendChild(builtH);

    study.built.forEach(function (block) {
      var piece = el('div', 'cs-piece');
      var h3 = el('h3', 'cs-h3');
      h3.textContent = block.heading;
      piece.appendChild(h3);
      if (block.timeline) {
        var time = el('ol', 'cs-time');
        block.timeline.forEach(function (item) {
          var li = el('li');
          var when = el('span', 'cs-when');
          when.textContent = item.when;
          var what = el('span', 'cs-what');
          what.textContent = item.text;
          li.appendChild(when);
          li.appendChild(what);
          time.appendChild(li);
        });
        piece.appendChild(time);
      }
      (block.paragraphs || []).forEach(function (text) { piece.appendChild(paragraph(text)); });
      if (block.list) {
        var list = el('ul', 'cs-list');
        block.list.forEach(function (item) {
          var li = el('li');
          li.textContent = item;
          list.appendChild(li);
        });
        piece.appendChild(list);
      }
      built.appendChild(piece);
    });
    if (study.outcome) built.appendChild(paragraph(study.outcome));
    root.appendChild(built);

    var ba = el('section', 'cs-block');
    ba.setAttribute('aria-labelledby', 'ba-heading');
    var baKicker = el('p', 'cs-eyebrow');
    baKicker.textContent = 'Before and after';
    var baH = el('h2', 'serif cs-h2');
    baH.id = 'ba-heading';
    baH.textContent = study.beforeAfterHeading || 'Social media only, then a site people can use.';
    ba.appendChild(baKicker);
    ba.appendChild(baH);

    var cols = el('div', 'cs-ba');
    var before = el('div', 'cs-before');
    var beforeLabel = el('p', 'cs-eyebrow');
    beforeLabel.textContent = 'Before';
    before.appendChild(beforeLabel);
    var beforeList = el('ul', 'cs-list');
    study.before.forEach(function (item) {
      var li = el('li');
      li.textContent = item;
      beforeList.appendChild(li);
    });
    before.appendChild(beforeList);
    cols.appendChild(before);

    var after = el('div', 'cs-after');
    var afterLabel = el('p', 'cs-eyebrow');
    afterLabel.textContent = 'After';
    after.appendChild(afterLabel);
    var shots = el('div', 'cs-shots');
    study.after.forEach(function (image) { shots.appendChild(shot(image, true)); });
    after.appendChild(shots);
    cols.appendChild(after);
    ba.appendChild(cols);
    root.appendChild(ba);

    if (study.quote) {
      var quoteWrap = el('section', 'cs-block');
      quoteWrap.setAttribute('aria-label', 'Client quote');
      var quote = el('blockquote', 'cs-quote');
      var quoteText = el('p');
      quoteText.textContent = study.quote;
      var cite = el('footer');
      cite.textContent = study.quoteAttribution;
      quote.appendChild(quoteText);
      quote.appendChild(cite);
      quoteWrap.appendChild(quote);
      root.appendChild(quoteWrap);
    }

    var cta = el('section', 'cs-cta');
    cta.setAttribute('aria-labelledby', 'cta-heading');
    var ctaH = el('h2', 'serif cs-h2');
    ctaH.id = 'cta-heading';
    ctaH.textContent = study.ctaHeading || 'Want a site that does this job?';
    var ctaCopy = study.ctaText === undefined
      ? 'Tell us what people ask you over and over, and what you want the site to take off your plate.'
      : study.ctaText;
    var ctaP = ctaCopy ? el('p', 'cs-copy') : null;
    if (ctaP) ctaP.textContent = ctaCopy;
    var actions = el('div', 'cs-actions');
    var live = el('a', 'btn btn-ghost');
    live.href = study.liveUrl;
    live.target = '_blank';
    live.rel = 'noopener noreferrer';
    live.textContent = 'View the live site';
    var contact = el('a', 'btn btn-primary');
    contact.href = study.contactPath;
    contact.textContent = 'Contact Luminate';
    actions.appendChild(live);
    actions.appendChild(contact);
    cta.appendChild(ctaH);
    if (ctaP) cta.appendChild(ctaP);
    cta.appendChild(actions);
    root.appendChild(cta);
  }

  var indexRoot = document.getElementById('case-grid');
  if (indexRoot) renderIndex(indexRoot);

  var studyRoot = document.getElementById('case-study');
  var studyId = document.body.getAttribute('data-study');
  if (studyRoot && studyId) {
    renderStudy(studyRoot, studyId);
    var hero = document.getElementById('case-hero');
    var body = document.getElementById('case-body');
    if (hero && body) {
      hero.textContent = ''; // remove the static H1 served for crawlers; the rendered hero replaces it
      Array.prototype.slice.call(studyRoot.querySelectorAll(':scope > .cs-hero-bit')).forEach(function (node) {
        hero.appendChild(node);
      });
      while (studyRoot.firstChild) body.appendChild(studyRoot.firstChild);
    }
  }
})();
