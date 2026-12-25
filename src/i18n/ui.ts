import type { Lang } from './config';

/**
 * Every user-facing string that lives in markup rather than in `projects.ts`.
 *
 * Rules for adding to this file:
 *  - `en` is the source of truth; `nl` must mirror its shape exactly.
 *  - Quotations from real people are translated but the citation carries
 *    "(vertaald uit het Engels)" — a translated quote is no longer verbatim
 *    and should never be presented as if it were.
 *  - Anything with inline emphasis is stored as `…Html` and rendered with
 *    `set:html`, so the markup can sit in a different place per language.
 */
export const ui = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      ariaMain: 'Main navigation',
      ariaLanguage: 'Language',
      switchTo: 'Bekijk deze pagina in het Nederlands',
    },

    // Shown on ENGLISH pages to a visitor whose browser asks for Dutch — so
    // the copy is Dutch on purpose. Same inversion as notFound.crossLangHtml.
    langHint: {
      aria: 'Taalkeuze',
      text: 'Deze site is ook in het Nederlands beschikbaar.',
      link: 'Ga naar de Nederlandse site',
      dismiss: 'Melding sluiten',
    },

    // The Google Analytics consent notice (CookieConsent.astro).
    consent: {
      aria: 'Cookie choice',
      text: 'This site would like to use Google Analytics to count visits and see which pages are read. If you accept, Google receives data about your visit and sets cookies. You can change your choice at any time with Cookie settings at the foot of the page.',
      more: 'Privacy policy',
      accept: 'Accept',
      decline: 'Decline',
    },

    footer: {
      kicker: 'Get in touch',
      headingLead: 'Have a project that needs clarity?',
      headingLink: 'Let’s talk.',
      availability:
        'Available for freelance projects in the Netherlands and remote.',
      portfolioPdf: 'Portfolio (PDF)',
      terms: 'Terms & Conditions',
      privacy: 'Privacy',
      cookies: 'Cookie settings',
    },

    marquee: {
      kicker: 'Tools of the trade',
      aria: 'Software I work with',
    },

    numbers: {
      aria: 'Studio numbers',
      yearsExperience: 'years experience',
      industries: 'industries',
      toolsInUse: 'tools in daily use',
    },

    card: {
      /** `${title}` is substituted at the call site. */
      ariaProject: (title: string) => `View ${title} project`,
      ariaCollection: (title: string, count: number) => `View ${title}, ${count} projects`,
    },

    home: {
      title: 'Sam Lepley, SL3D | 3D Visualisation & CAD',
      description:
        'Sam Lepley: 3D visualisation, photorealistic rendering, CAD floor plans and product animation from Delft, the Netherlands. Clarity you can build from.',
      ariaIntro: 'Introduction',
      kicker: 'Sam Lepley, 3D visualisation and CAD specialist',
      tagline: 'Clarity you can build from.',
      ariaCarousel: 'carousel',
      ariaSlideshow: 'Selected work in pictures',
      ariaPrev: 'Previous picture',
      ariaNext: 'Next picture',
      ariaPause: 'Pause the slideshow',
      ariaSlide: (n: number, total: number) => `Picture ${n} of ${total}`,
      // One entry per slide of HeroSlideshow.astro, in the same order.
      heroSlides: [
        {
          cap: 'Outdoor Life Group, black garden screen',
          alt: 'Black timber garden screen behind a border with grasses and a large planter, shown in summer, autumn and winter',
        },
        {
          cap: '5 Apple Road, drawing and render',
          alt: 'Drawing sheet A101 with the east and north elevations of 5 Apple Road',
        },
        {
          cap: 'Window opener, product renders',
          alt: 'Black spring-loaded window opener on a white background, shown open from both sides and closed from the front',
        },
        {
          cap: 'Winter canal street, night renders',
          alt: 'Two night renders of a snow-covered canal street: a tree wrapped in lights beside a lit street lamp and a bench, and a bicycle against the railing with canal houses behind',
        },
        {
          cap: 'BCD Travel, office layout drawing',
          alt: 'Drawing sheet A101 with the colour-coded office layout of BCD Travel',
        },
        {
          cap: 'Outdoor Life Group, arched garden screen',
          alt: 'Arched timber garden screen along a lawn border at golden hour, with two close-ups of its boards',
        },
        {
          cap: 'Park 24, kitchen render',
          alt: 'Kitchen with dark cabinets, a marble breakfast bar with stools and a lit ceiling bulkhead',
        },
        {
          cap: 'South African Business Coach, training room',
          alt: 'Training room with red wall graphics, tables, a flip chart and blue chairs',
        },
        {
          cap: 'Nubuiten, garden room and verandas',
          alt: 'Timber garden room with a covered terrace beside the water, a veranda on a white house at sunset and a timber lean-to canopy with a sofa',
        },
        {
          cap: 'Old Mutual Box, drawing and render',
          alt: 'Drawing sheet A101 with the floor plan, an elevation and two 3D views of the Old Mutual Box',
        },
        {
          cap: '5 Apple Road, render and drawings',
          alt: 'Glazed building beside a road with a red cycle lane, parked bicycles and a passing car, next to drawing sheets with its factory floor layout and its west and south elevations',
        },
        {
          cap: 'Outdoor Life Group, deck tiles',
          alt: 'Timber deck tiles leading to a pergola with a corner sofa at sunset, with a closer view of the tiles by the sofa and a close-up of a tile edge',
        },
        {
          cap: 'Park 24, bulkhead drawing and render',
          alt: 'Drawing sheet BH-001 with the ceiling bulkhead plans for Park 24',
        },
        {
          cap: 'Schultz Mmuoe Inc, boardroom',
          alt: 'Boardroom with a long table, black chairs and a wall of bookshelves',
        },
        {
          cap: 'Outdoor Life Group, bin store',
          alt: 'Double timber bin store against a brick wall, shown closed, with a door and a lid open, and with both lids up',
        },
      ],

      showcaseHeading: 'Measured, modelled, marketable',
      showcaseLede:
        'A cross-section of the work: drawings measured for approval, a 3D model built for future reference, and the renders and content that make it sellable.',

      ariaPair: 'One model, two deliverables',
      seamPair: 'one model<br />two deliverables',
      seamMotion: 'giving life to the product<br />through basic animation',

      capApple: '5 Apple Road',
      capLife: 'Giving the product life',
      capAtmosphere: 'Adapting products to different atmospheric environments',
      capPaint: 'Testing a paint scheme before a wall is painted',
      capAiEnhance: 'AI enhancements',
      capAiUpgrade: 'AI upgrades for past projects',

      disciplines: {
        drawing: 'Drawing',
        render: 'Render',
        animation: 'Animation',
        aiRegrade: 'AI regrade',
        aiUpgrade: 'AI upgrade',
      },

      tiles: {
        sheet: {
          title: 'Technical drawing sheet',
          alt: 'Ground floor plan, 3D study and stair section on a technical sheet for 5 Apple Road',
          note: 'Ground floor plan, a 3D study and a stair section on one sheet: accurate technical drawings a contractor can build from.',
        },
        street: {
          title: 'Photoreal street view',
          alt: 'Photorealistic street-view render of the same 5 Apple Road building',
          note: 'The same model rendered as a photorealistic street view, adapted for a typical European setting.',
        },
        veranda: {
          title: 'Lakeside veranda, afternoon',
          alt: 'Afternoon render of a wooden veranda beside a pond with a swan',
          note: 'A webshop product staged in a garden scene by the water: a marketing-ready shot without the photography budget behind it.',
        },
        verandaMotion: {
          title: 'Lakeside veranda, reveal',
          note: 'The same scene as a short selling film, from the timber joints to the whole veranda, then on into the evening with the lanterns lit.',
        },
        norway: {
          title: 'Norwegian terrace at night',
          alt: 'Night render of an aluminium pergola with LED lighting on a timber deck, fjord and mountains behind',
          note: 'An imported aluminium pergola, with the content adapted for the Norwegian market.',
        },
        coaching: {
          title: 'Coaching corner, yellow-green scheme',
          alt: 'Office coaching corner with two armchairs at a round table by a corner window, a yellow-green colour block across the walls and dark green carpet',
          note: 'A 2018 office restoration. The paint schemes were tested on screen so the client could choose before a wall was painted; in 2026 the model was furnished and rendered.',
        },
        pergola: {
          title: 'Pergola courtyard, overcast',
          alt: 'AI-regraded render of a timber pergola with a lounge set against a brick wall in a courtyard garden',
          note: "A webshop pergola render taken through the studio's AI regrade: CGI daylight traded for soft overcast light and weathered timber.",
        },
        bedroom: {
          title: 'Bedroom, refreshed with AI',
          alt: 'AI-upgraded render of a bedroom with a recessed LED ceiling cove and open wardrobe',
          note: 'The same old work, pushed to a modern standard through AI, without starting over.',
        },
      },

      workHeading: 'Selected work',

      ariaReference: 'Reference',
      pullQuote:
        '“Bringing new services to the company such as <em>2D and 3D CAD drawings and designs</em>, which have improved communication and understanding of certain contracts tremendously.”',
      pullQuoteCite: 'Employer’s reference, Fixed Cost Property Maintenance, Johannesburg',
      pullQuoteTwo:
        '“I was simply blown away by the workload that Mr Lepley was able to handle yet remaining perfectly pleasant. We were <em>kept well informed throughout and felt extremely valued</em>.”',
      pullQuoteTwoCite:
        'Corporate guest, in a letter to the General Manager of Sheraton Heathrow, London',
      allReferences: 'All references',

      processHeading: 'How I work',
      steps: [
        {
          title: 'Measured',
          text: 'It starts with a brief. I visit the site and take the measurements myself, or work from drawings supplied by the client, supplier, architect or interior designer, whatever gets the dimensions right.',
        },
        {
          title: 'Modelled',
          text: 'I build everything myself: the 3D models, the 2D plans, all the geometry a project needs, drawn accurately and ready to generate content from.',
        },
        {
          title: 'Marketable',
          text: 'Photorealistic renders and animation from the same 3D model, for webshops, showrooms and marketing.',
        },
      ],

      ariaAbout: 'About Sam Lepley',
      aboutQuote:
        'From construction management and design in South Africa to CAD mastery in the Netherlands. A leap most people wouldn’t take. <em>He who dares, wins.</em>',
      aboutLink: 'Read the full story',
      portraitAlt: 'Portrait of Sam Lepley',
    },

    about: {
      title: 'About Sam Lepley | SL3D',
      description:
        'About Sam Lepley: from construction management and design in South Africa to CAD mastery in the Netherlands.',
      kicker: 'About',
      heading: 'He who dares, wins.',
      portraitCaption: 'Sam Lepley, Delft',
      prose: [
        'I’ve been drawn to design for as long as I can remember, first with LEGO and later through building real projects as a <strong>construction company manager</strong>.',
        'In South Africa, I realised we were spending unnecessary time and money outsourcing floor plans. I was the middleman, coordinating architects for drawings I knew I could learn to produce myself. So I did. I brought CAD drawings in-house, reduced costs for clients, and improved our tender success rate.',
        'That’s when I caught the <strong>“CAD bug”</strong>. What started as a practical solution became a passion, because CAD sits at the crossroads of two things I love: technology and understanding how things are built.',
        'So I bet on it. I sold everything I had, moved to Europe and enrolled in a hospitality design school in Switzerland, committing fully to the work I wanted to master.',
        'It paid off. Today I live in Delft with more than ten years of experience behind me: from construction and property projects in Johannesburg to product design and 3D visualisation in the Netherlands. A career, and a life, that feels genuinely mine.',
      ],
      skillsKicker: 'My skills',
      skills: [
        {
          title: '3D Rendering',
          text: 'Photorealistic 3D renders and 360° panoramic views, created with 3D modelling software and render engines.',
        },
        {
          title: '2D / 3D Floor Plans',
          text: 'Simple and clear bird’s-eye-view floor plans, furniture layouts and space planning, as well as technical drawings and elevations.',
        },
        {
          title: 'Product Animations',
          text: 'From a virtual 3D product to motion: turntables, walkthroughs, assembly sequences and product reveals.',
        },
      ],
      referencesKicker: 'References',
      ariaReferences: 'References',
      testimonials: [
        {
          quote:
            'He seized the tasks that were put before him … bringing new services to the company such as <em>2D and 3D CAD drawings and designs</em>, which have improved communication and understanding of certain contracts tremendously. … I believe he would be an asset to any organisation who employs him.',
          cite: 'Employer’s reference, Fixed Cost Property Maintenance (Pty) Ltd, Johannesburg',
        },
        {
          quote:
            'I was simply blown away by the workload that Mr Lepley was able to handle yet remaining perfectly pleasant. … We were <em>kept well informed throughout and felt extremely valued</em>. … I really struggle to think of when I’ve enjoyed such a fine example of excellence.',
          cite: 'Corporate guest, in a letter to the General Manager of Sheraton Heathrow, London',
        },
      ],
    },

    contact: {
      title: 'Contact Sam Lepley | SL3D',
      description:
        'Get in touch with Sam Lepley (SL3D) for 3D visualisation, CAD floor plans and product animation.',
      kicker: 'Contact',
      headingHtml: 'Tell me what you’re building.',
      intro: 'Send a message or email directly. I usually reply within one working day.',
      emailAria: 'Email Sam Lepley',
      whatsappAria: 'Sam Lepley on WhatsApp',
      phoneLabel: 'Phone:',
      linkedinAria: 'Sam Lepley on LinkedIn',
      based: 'Based in Delft, the Netherlands, and working remotely across Europe.',
      formSubject: 'New enquiry via sl3d portfolio (EN)',
      labelName: 'Name',
      labelEmail: 'Email',
      labelProject: 'Project',
      submit: 'Send message',
    },

    hub: {
      ariaFacets: 'What this collection covers',
      ariaPipeline: 'Production pipeline',
      ariaBack: 'Back to work',
      backName: 'Selected work',
      ariaProjects: (title: string) => `${title} projects`,
      aiStageNotes: [
        'What the image has to say, and for whom.',
        'Every scene starts from geometry built to real product dimensions.',
        'Light, atmosphere and grade are pushed in short, directed passes.',
        'Most iterations are discarded. The keepers are corrected by hand.',
        'The result is checked against the source model before it ships.',
      ],
    },

    project: {
      briefLabel: 'Brief',
      approachLabel: 'Approach',
      drawn: 'Drawn',
      rendered: 'Rendered',
      still: 'Still',
      motion: 'Motion',
      prev: 'Previous',
      next: 'Next',
      ariaCase: 'Case study',
      ariaBeforeAfter: 'Before and after comparison',
      ariaDrawingSet: 'Drawing set',
      ariaStillMotion: 'Still and the clip generated from it',
      ariaNav: 'Project navigation',
      ariaShowreel: (title: string) => `${title} showreel`,
      ariaSheets: (title: string) => `${title} drawing set`,
      ariaGallery: (title: string) => `${title} gallery`,
      ariaVideos: (title: string) => `${title} videos`,
      altGallery: (title: string, i: number) => `${title} visualisation ${i}`,
      altSheet: (title: string, i: number) => `${title} drawing ${i}`,
      altSourceStill: (title: string) => `${title}, the source still`,
      altMotionClip: (title: string) => `${title}, the clip generated from the still`,
      titleSuffix: 'by Sam Lepley | SL3D',
    },

    scrollScrub: {
      kicker: 'Assembly, step by step',
    },

    terms: {
      title: 'General Terms & Conditions | SL3D',
      description:
        'The general terms and conditions that apply to every SL3D quotation, offer and agreement.',
      kicker: 'Legal',
      heading: 'General Terms & Conditions',
      lede:
        'These terms apply to every quotation, offer and agreement of SL3D. By accepting a quotation you accept these terms.',
      versionLabel: 'Version',
      entity: 'SL3D — eenmanszaak of Sam Lepley · KVK 42131264 · BTW NL005520384B17',
      download: 'Download as PDF',
      downloadFile: '/SL3D-Terms-EN.pdf',
      onRequestHtml:
        'A copy is sent free of charge on request — <a href="mailto:sam@sl3d.net">sam@sl3d.net</a>.',
      tocAria: 'Clause index',
      tocLabel: 'Contents',
      crossLangHtml:
        'Deze voorwaarden zijn ook <a href="/nl/terms/">in het Nederlands</a> beschikbaar.',
    },

    privacy: {
      title: 'Privacy Policy | SL3D',
      description:
        'How sl3d.net handles personal data: contact form, hosting, visitor statistics by consent.',
      kicker: 'Legal',
      heading: 'Privacy Policy',
      lede:
        'What this website does — and deliberately does not do — with your data. Visitor statistics only with your consent, and no advertising.',
      versionLabel: 'Version',
      entity: 'SL3D — eenmanszaak of Sam Lepley · KVK 42131264',
      crossLangHtml:
        'Dit privacybeleid is ook <a href="/nl/privacy/">in het Nederlands</a> beschikbaar.',
    },

    notFound: {
      title: 'Page not found, Sam Lepley | SL3D',
      description: 'Page not found. Back to SL3D.',
      kicker: '404',
      heading: 'Nothing drawn here.',
      lede: 'This page doesn’t exist, or it moved. The work is still where it should be.',
      ariaLinks: 'Recovery links',
      linkWork: 'Selected work',
      linkAbout: 'About',
      linkContact: 'Contact',
      // Written in the OTHER language on purpose: GitHub Pages serves this one
      // 404 for every unknown path, including Dutch ones, so the way out has
      // to be readable by the reader who is lost.
      crossLangHtml: 'Liever Nederlands? Ga naar de <a href="/nl/">Nederlandse site</a>.',
    },
  },

  nl: {
    nav: {
      work: 'Werk',
      about: 'Over',
      contact: 'Contact',
      ariaMain: 'Hoofdnavigatie',
      ariaLanguage: 'Taal',
      switchTo: 'View this page in English',
    },

    langHint: {
      aria: 'Language choice',
      text: 'This site is also available in English.',
      link: 'Go to the English site',
      dismiss: 'Dismiss',
    },

    consent: {
      aria: 'Cookiekeuze',
      text: 'Deze site wil Google Analytics gebruiken om bezoeken te tellen en te zien welke pagina’s worden gelezen. Als je akkoord gaat, ontvangt Google gegevens over je bezoek en worden er cookies geplaatst. Je kunt je keuze altijd wijzigen via Cookie-instellingen onderaan de pagina.',
      more: 'Privacybeleid',
      accept: 'Akkoord',
      decline: 'Weigeren',
    },

    footer: {
      kicker: 'Neem contact op',
      headingLead: 'Heb je een project dat helderheid nodig heeft?',
      headingLink: 'Laten we praten.',
      availability:
        'Beschikbaar voor freelanceopdrachten in Nederland en op afstand.',
      portfolioPdf: 'Portfolio (pdf)',
      terms: 'Algemene voorwaarden',
      privacy: 'Privacy',
      cookies: 'Cookie-instellingen',
    },

    marquee: {
      kicker: 'Software die ik gebruik',
      aria: 'Software waarmee ik werk',
    },

    numbers: {
      aria: 'Cijfers van de studio',
      yearsExperience: 'jaar ervaring',
      industries: 'branches',
      toolsInUse: 'tools in dagelijks gebruik',
    },

    card: {
      ariaProject: (title: string) => `Bekijk project ${title}`,
      ariaCollection: (title: string, count: number) => `Bekijk ${title}, ${count} projecten`,
    },

    home: {
      title: 'Sam Lepley, SL3D | 3D-visualisatie & CAD',
      description:
        'Sam Lepley (SL3D): 3D-visualisatie, fotorealistisch renderen, CAD-plattegronden en productanimatie vanuit Delft. Helderheid waarop je kunt bouwen.',
      ariaIntro: 'Introductie',
      kicker: 'Sam Lepley, specialist in 3D-visualisatie en CAD',
      tagline: 'Helderheid waarop je kunt bouwen.',
      ariaCarousel: 'carrousel',
      ariaSlideshow: 'Geselecteerd werk in beelden',
      ariaPrev: 'Vorige afbeelding',
      ariaNext: 'Volgende afbeelding',
      ariaPause: 'Diavoorstelling pauzeren',
      ariaSlide: (n: number, total: number) => `Afbeelding ${n} van ${total}`,
      // Eén regel per dia van HeroSlideshow.astro, in dezelfde volgorde.
      heroSlides: [
        {
          cap: 'Outdoor Life Group, zwart tuinscherm',
          alt: 'Zwart houten tuinscherm achter een border met siergrassen en een grote plantenbak, in de zomer, de herfst en de winter',
        },
        {
          cap: '5 Apple Road, tekening en render',
          alt: 'Blad A101 met de oost- en noordgevel van 5 Apple Road',
        },
        {
          cap: 'Raamopener, productrenders',
          alt: 'Zwarte raamopener met veer op een witte achtergrond, geopend van beide kanten en gesloten van voren',
        },
        {
          cap: 'Gracht in de winter, nachtrenders',
          alt: 'Twee nachtrenders van een besneeuwde gracht: een boom vol lichtjes naast een brandende straatlantaarn en een bank, en een fiets tegen de reling met grachtenpanden erachter',
        },
        {
          cap: 'BCD Travel, tekening kantoorindeling',
          alt: 'Blad A101 met de kleurgecodeerde kantoorindeling van BCD Travel',
        },
        {
          cap: 'Outdoor Life Group, tuinscherm met toog',
          alt: 'Houten tuinscherm met toog langs een gazonborder in het gouden uur, met twee close-ups van de planken',
        },
        {
          cap: 'Park 24, keukenrender',
          alt: 'Keuken met donkere kasten, een marmeren bar met barkrukken en een verlichte koof in het plafond',
        },
        {
          cap: 'South African Business Coach, trainingsruimte',
          alt: 'Trainingsruimte met rode wandvlakken, tafels, een flip-over en blauwe stoelen',
        },
        {
          cap: 'Nubuiten, tuinkamer en veranda’s',
          alt: 'Houten tuinkamer met overkapping aan het water, een veranda aan een wit huis bij zonsondergang en een houten aanbouwoverkapping met een loungebank',
        },
        {
          cap: 'Old Mutual Box, tekening en render',
          alt: 'Blad A101 met de plattegrond, een gevelaanzicht en twee 3D-aanzichten van de Old Mutual Box',
        },
        {
          cap: '5 Apple Road, render en tekeningen',
          alt: 'Glazen gebouw langs een weg met een rood fietspad, geparkeerde fietsen en een passerende auto, naast tekenbladen met de plattegrond van de fabrieksvloer en de west- en zuidgevel',
        },
        {
          cap: 'Outdoor Life Group, vlondertegels',
          alt: 'Houten vlondertegels voor een pergola met een loungebank bij zonsondergang, met de tegels bij de bank van dichterbij en een close-up van een tegelrand',
        },
        {
          cap: 'Park 24, koofdetailblad en render',
          alt: 'Koofdetailblad BH-001 met de plafondkoven van Park 24',
        },
        {
          cap: 'Schultz Mmuoe Inc, bestuurskamer',
          alt: 'Bestuurskamer met een lange tafel, zwarte stoelen en een wand vol boekenkasten',
        },
        {
          cap: 'Outdoor Life Group, containerberging',
          alt: 'Dubbele houten containerberging tegen een bakstenen muur: gesloten, met een deur en een klep open, en met beide kleppen omhoog',
        },
      ],

      showcaseHeading: 'Ingemeten, gemodelleerd, verkoopbaar',
      showcaseLede:
        'Een dwarsdoorsnede van het werk: tekeningen ingemeten voor goedkeuring, een 3D-model gebouwd voor toekomstig gebruik, en de renders en content die het verkoopbaar maken.',

      ariaPair: 'Eén model, twee eindproducten',
      seamPair: 'één model<br />twee eindproducten',
      seamMotion: 'het product tot leven brengen<br />met eenvoudige animatie',

      capApple: '5 Apple Road',
      capLife: 'Het product tot leven brengen',
      capAtmosphere: 'Producten aanpassen aan verschillende sferen en omgevingen',
      capPaint: 'Een schilderschema testen voordat er een wand geschilderd wordt',
      capAiEnhance: 'AI-verbeteringen',
      capAiUpgrade: 'AI-upgrades voor eerder werk',

      disciplines: {
        drawing: 'Tekening',
        render: 'Render',
        animation: 'Animatie',
        aiRegrade: 'AI-regrade',
        aiUpgrade: 'AI-upgrade',
      },

      tiles: {
        sheet: {
          title: 'Technisch tekenblad',
          alt: 'Begane-grondplattegrond, 3D-studie en trapdoorsnede op een technisch blad voor 5 Apple Road',
          note: 'Begane-grondplattegrond, een 3D-studie en een trapdoorsnede op één blad: nauwkeurige technische tekeningen waarmee een aannemer kan bouwen.',
        },
        street: {
          title: 'Fotorealistisch straatbeeld',
          alt: 'Fotorealistische straatbeeldrender van hetzelfde gebouw aan 5 Apple Road',
          note: 'Hetzelfde model gerenderd als fotorealistisch straatbeeld, aangepast aan een typisch Europese omgeving.',
        },
        veranda: {
          title: 'Veranda aan het water, middag',
          alt: 'Middagrender van een houten veranda aan een vijver met een zwaan',
          note: 'Een webshopproduct geënsceneerd in een tuinscène aan het water: een marketingklare opname zonder het fotografiebudget erachter.',
        },
        verandaMotion: {
          title: 'Veranda aan het water, reveal',
          note: 'Dezelfde scène als korte verkoopfilm: van de houtverbindingen naar de hele veranda, en dan de avond in met brandende lantaarns.',
        },
        norway: {
          title: 'Noors terras bij nacht',
          alt: 'Nachtrender van een aluminium pergola met ledverlichting op een houten terras, met fjord en bergen erachter',
          note: 'Een geïmporteerde aluminium pergola, met de content aangepast aan de Noorse markt.',
        },
        coaching: {
          title: 'Coachinghoek, geelgroen schema',
          alt: 'Coachinghoek van een kantoor met twee fauteuils aan een ronde tafel bij een hoekraam, een geelgroen kleurvlak over de wanden en donkergroen tapijt',
          note: 'Een kantoorrestauratie uit 2018. De schilderschema’s zijn op het scherm getest, zodat de klant kon kiezen voordat er een wand geschilderd werd; in 2026 is het model ingericht en gerenderd.',
        },
        pergola: {
          title: 'Pergola op een binnenplaats, bewolkt',
          alt: 'Met AI geregradeerde render van een houten pergola met loungeset tegen een bakstenen muur in een binnentuin',
          note: 'Een webshop-pergolarender door de AI-regrade van de studio: CGI-daglicht ingeruild voor zacht bewolkt licht en verweerd hout.',
        },
        bedroom: {
          title: 'Slaapkamer, opgefrist met AI',
          alt: 'Met AI opgewaardeerde render van een slaapkamer met een verlaagde ledkoof en open kledingkast',
          note: 'Hetzelfde oude werk, met AI naar een moderne standaard getild, zonder opnieuw te beginnen.',
        },
      },

      workHeading: 'Geselecteerd werk',

      ariaReference: 'Referentie',
      pullQuote:
        '“Hij bracht nieuwe diensten naar het bedrijf, zoals <em>2D- en 3D-CAD-tekeningen en -ontwerpen</em>, die de communicatie over en het begrip van bepaalde contracten enorm hebben verbeterd.”',
      pullQuoteCite:
        'Referentie van werkgever, Fixed Cost Property Maintenance, Johannesburg (vertaald uit het Engels)',
      pullQuoteTwo:
        '“Ik was simpelweg overdonderd door de hoeveelheid werk die de heer Lepley aankon, terwijl hij volstrekt aangenaam bleef. We werden gedurende het hele traject <em>goed geïnformeerd en voelden ons enorm gewaardeerd</em>.”',
      pullQuoteTwoCite:
        'Zakelijke gast, in een brief aan de General Manager van Sheraton Heathrow, Londen (vertaald uit het Engels)',
      allReferences: 'Alle referenties',

      processHeading: 'Hoe ik werk',
      steps: [
        {
          title: 'Ingemeten',
          text: 'Het begint met een briefing. Ik kom zelf ter plaatse en meet in, of werk vanuit tekeningen die de klant, leverancier, architect of interieurontwerper aanlevert, zolang de maten kloppen.',
        },
        {
          title: 'Gemodelleerd',
          text: 'Ik bouw alles zelf: de 3D-modellen, de 2D-plattegronden, alle geometrie die een project nodig heeft, nauwkeurig getekend en klaar om er content uit te genereren.',
        },
        {
          title: 'Verkoopbaar',
          text: 'Fotorealistische renders en animaties uit hetzelfde 3D-model, voor webshops, showrooms en marketing.',
        },
      ],

      ariaAbout: 'Over Sam Lepley',
      aboutQuote:
        'Van bouwmanagement en ontwerp in Zuid-Afrika tot CAD-vakmanschap in Nederland. Een sprong die de meeste mensen niet zouden wagen. <em>Wie durft, wint.</em>',
      aboutLink: 'Lees het hele verhaal',
      portraitAlt: 'Portret van Sam Lepley',
    },

    about: {
      title: 'Over Sam Lepley | SL3D',
      description:
        'Over Sam Lepley: van bouwmanagement en ontwerp in Zuid-Afrika tot CAD-vakmanschap in Nederland.',
      kicker: 'Over',
      heading: 'Wie durft, wint.',
      portraitCaption: 'Sam Lepley, Delft',
      prose: [
        'Ontwerpen trekt me al zolang ik me kan herinneren, eerst met LEGO en later door het bouwen van echte projecten als <strong>manager van een bouwbedrijf</strong>.',
        'In Zuid-Afrika merkte ik dat we onnodig veel tijd en geld kwijt waren aan het uitbesteden van plattegronden. Ik was de tussenpersoon die architecten aanstuurde voor tekeningen waarvan ik wist dat ik ze zelf kon leren maken. Dus deed ik dat. Ik haalde het CAD-tekenwerk in huis, verlaagde de kosten voor klanten en verhoogde onze slagingskans bij aanbestedingen.',
        'Toen kreeg ik de <strong>“CAD-bug”</strong> te pakken. Wat begon als een praktische oplossing werd een passie, want CAD ligt precies op het snijvlak van twee dingen waar ik van hou: technologie en begrijpen hoe dingen gebouwd worden.',
        'Dus zette ik erop in. Ik verkocht alles wat ik had, verhuisde naar Europa en schreef me in bij een hospitality-designopleiding in Zwitserland, volledig toegewijd aan het vak dat ik wilde beheersen.',
        'Het heeft zich uitbetaald. Vandaag woon ik in Delft met ruim tien jaar ervaring achter me: van bouw- en vastgoedprojecten in Johannesburg tot productontwerp en 3D-visualisatie in Nederland. Een carrière, en een leven, die echt van mij voelen.',
      ],
      skillsKicker: 'Mijn vaardigheden',
      skills: [
        {
          title: '3D-rendering',
          text: 'Fotorealistische 3D-renders en 360°-panorama’s, gemaakt met 3D-modelleersoftware en renderengines.',
        },
        {
          title: '2D / 3D plattegronden',
          text: 'Heldere plattegronden in vogelvlucht, meubelindelingen en ruimte-indeling, plus technische tekeningen en aanzichten.',
        },
        {
          title: 'Productanimaties',
          text: 'Van een virtueel 3D-product naar beweging: turntables, walkthroughs, montagevolgordes en productreveals.',
        },
      ],
      referencesKicker: 'Referenties',
      ariaReferences: 'Referenties',
      testimonials: [
        {
          quote:
            'Hij pakte elke taak aan die op zijn pad kwam … en bracht nieuwe diensten naar het bedrijf, zoals <em>2D- en 3D-CAD-tekeningen en -ontwerpen</em>, die de communicatie over en het begrip van bepaalde contracten enorm hebben verbeterd. … Ik denk dat hij een aanwinst zou zijn voor elke organisatie die hem in dienst neemt.',
          cite: 'Referentie van werkgever, Fixed Cost Property Maintenance (Pty) Ltd, Johannesburg (vertaald uit het Engels)',
        },
        {
          quote:
            'Ik was simpelweg overdonderd door de hoeveelheid werk die de heer Lepley aankon, terwijl hij volstrekt aangenaam bleef. … We werden gedurende het hele traject <em>goed geïnformeerd en voelden ons enorm gewaardeerd</em>. … Ik kan me nauwelijks herinneren wanneer ik zo’n mooi voorbeeld van uitmuntendheid heb meegemaakt.',
          cite: 'Zakelijke gast, in een brief aan de General Manager van Sheraton Heathrow, Londen (vertaald uit het Engels)',
        },
      ],
    },

    contact: {
      title: 'Contact met Sam Lepley | SL3D',
      description:
        'Neem contact op met Sam Lepley (SL3D) voor 3D-visualisatie, CAD-plattegronden en productanimatie.',
      kicker: 'Contact',
      headingHtml: 'Vertel me wat je bouwt.',
      intro: 'Stuur een bericht of mail direct. Ik reageer meestal binnen één werkdag.',
      emailAria: 'E-mail Sam Lepley',
      whatsappAria: 'Sam Lepley op WhatsApp',
      phoneLabel: 'Telefoon:',
      linkedinAria: 'Sam Lepley op LinkedIn',
      based: 'Gevestigd in Delft en op afstand werkzaam door heel Europa.',
      formSubject: 'Nieuwe aanvraag via sl3d portfolio (NL)',
      labelName: 'Naam',
      labelEmail: 'E-mail',
      labelProject: 'Project',
      submit: 'Bericht versturen',
    },

    hub: {
      ariaFacets: 'Wat deze collectie omvat',
      ariaPipeline: 'Productiepijplijn',
      ariaBack: 'Terug naar werk',
      backName: 'Geselecteerd werk',
      ariaProjects: (title: string) => `Projecten in ${title}`,
      aiStageNotes: [
        'Wat het beeld moet vertellen, en voor wie.',
        'Elke scène begint met geometrie gebouwd op echte productafmetingen.',
        'Licht, sfeer en grade worden in korte, geregisseerde passes opgevoerd.',
        'De meeste iteraties gaan de prullenbak in. Wat blijft, wordt met de hand gecorrigeerd.',
        'Het resultaat wordt tegen het bronmodel gecontroleerd voordat het de deur uit gaat.',
      ],
    },

    project: {
      briefLabel: 'Opdracht',
      approachLabel: 'Aanpak',
      drawn: 'Getekend',
      rendered: 'Gerenderd',
      still: 'Still',
      motion: 'Beweging',
      prev: 'Vorige',
      next: 'Volgende',
      ariaCase: 'Case study',
      ariaBeforeAfter: 'Voor-en-na-vergelijking',
      ariaDrawingSet: 'Tekeningenset',
      ariaStillMotion: 'Still en de clip die eruit is gegenereerd',
      ariaNav: 'Projectnavigatie',
      ariaShowreel: (title: string) => `Showreel van ${title}`,
      ariaSheets: (title: string) => `Tekeningenset van ${title}`,
      ariaGallery: (title: string) => `Galerij van ${title}`,
      ariaVideos: (title: string) => `Video’s van ${title}`,
      altGallery: (title: string, i: number) => `${title} visualisatie ${i}`,
      altSheet: (title: string, i: number) => `${title} tekening ${i}`,
      altSourceStill: (title: string) => `${title}, de bronstill`,
      altMotionClip: (title: string) => `${title}, de clip gegenereerd uit de still`,
      titleSuffix: 'door Sam Lepley | SL3D',
    },

    scrollScrub: {
      kicker: 'Montage, stap voor stap',
    },

    terms: {
      title: 'Algemene Voorwaarden | SL3D',
      description:
        'De algemene voorwaarden die van toepassing zijn op elke offerte, aanbieding en overeenkomst van SL3D.',
      kicker: 'Juridisch',
      heading: 'Algemene Voorwaarden',
      lede:
        'Deze voorwaarden zijn van toepassing op elke offerte, aanbieding en overeenkomst van SL3D. Door een offerte te aanvaarden aanvaardt u deze voorwaarden.',
      versionLabel: 'Versie',
      entity: 'SL3D — eenmanszaak van Sam Lepley · KVK 42131264 · BTW NL005520384B17',
      download: 'Download als pdf',
      downloadFile: '/SL3D-Terms-NL.pdf',
      onRequestHtml:
        'Op verzoek sturen wij u kosteloos een exemplaar toe — <a href="mailto:sam@sl3d.net">sam@sl3d.net</a>.',
      tocAria: 'Artikelindex',
      tocLabel: 'Inhoud',
      crossLangHtml:
        'These terms are also available <a href="/terms/">in English</a>.',
    },

    privacy: {
      title: 'Privacybeleid | SL3D',
      description:
        'Hoe sl3d.net met persoonsgegevens omgaat: contactformulier, hosting, bezoekstatistieken met toestemming.',
      kicker: 'Juridisch',
      heading: 'Privacybeleid',
      lede:
        'Wat deze website wel — en bewust niet — met uw gegevens doet. Bezoekstatistieken alleen met uw toestemming, en geen advertenties.',
      versionLabel: 'Versie',
      entity: 'SL3D — eenmanszaak van Sam Lepley · KVK 42131264',
      crossLangHtml:
        'This privacy policy is also available <a href="/privacy/">in English</a>.',
    },

    notFound: {
      title: 'Pagina niet gevonden, Sam Lepley | SL3D',
      description: 'Pagina niet gevonden. Terug naar SL3D.',
      kicker: '404',
      heading: 'Hier is niets getekend.',
      lede: 'Deze pagina bestaat niet, of is verplaatst. Het werk staat nog gewoon waar het hoort.',
      ariaLinks: 'Herstelkoppelingen',
      linkWork: 'Geselecteerd werk',
      linkAbout: 'Over',
      linkContact: 'Contact',
      crossLangHtml: 'Prefer English? Go to the <a href="/">English site</a>.',
    },
  },
} as const;

export type UI = (typeof ui)['en'];

export function t(lang: Lang): UI {
  return ui[lang] as UI;
}
