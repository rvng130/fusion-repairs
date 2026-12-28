/**
 * ============================================================
 *  FUSION REPAIR — SITE SETTINGS
 *  Everything you'd normally want to change lives in this file:
 *  business number, services, prices, photos, promos, payment
 *  methods, team, and the prefilled text messages.
 *
 *  After editing, run `npm run dev` to preview or `npm run build`
 *  to make a deployable copy. See README.md.
 * ============================================================
 */

export type Service = {
  /** Unique id, used in links like /services#console-cleaning */
  id: string
  name: string
  /** One-line description */
  description: string
  /** Optional short list of what's included, shown under the description */
  includes?: string[]
  /** Price for each line in `includes`, same order, e.g. '$40 + parts' */
  itemPrices?: string[]
  /** true = show "From $X" instead of "$X" */
  priceFrom?: boolean
  /** Spanish version (shown when the site is switched to Español). Anything left out falls back to English. */
  es?: { name?: string; description?: string; includes?: string[]; itemPrices?: string[]; priceNote?: string; message?: string }
  /** Number in dollars, or null to show "Request a quote" */
  price: number | null
  /** Optional small note shown next to the price, e.g. "local house call" */
  priceNote?: string
  /**
   * Prefilled email message for this service's button.
   * Use {price} to insert the price automatically.
   */
  message: string
  /** false = hidden from the site (kept here so you can turn it on later) */
  visible: boolean
}

export type Photo = {
  /** Path to the image, e.g. '/photos/build-1.jpg' (file goes in /public/photos). Leave '' for an empty slot. */
  src: string
  /** Describe the photo for screen readers, e.g. 'White mini-ITX build with RTX 4070' */
  alt: string
  /** Optional caption shown under the photo */
  caption?: string
}

export type Promo = {
  id: string
  /** Short headline shown in the banner */
  title: string
  /** One extra line of detail */
  details: string
  /** Who qualifies. Shown in the banner's fine print. */
  eligibility: string
  /** e.g. "Valid student ID required". Leave "" if none. */
  idVerification: string
  /** e.g. "Ends Dec 31". Leave "" if no end date. */
  ends: string
  /** Prefilled email when someone taps the banner */
  message: string
}

export const site = {
  name: 'Fusion Repairs',

  /**
   * BOOKING EMAIL — every "Email Us to Book" button opens a draft to this address.
   */
  email: 'fusionrepairshelp@gmail.com',

  /**
   * Optional business phone, e.g. "203-555-0123". If set, it's shown on the
   * Contact page as another way to reach you. Leave '' to hide it.
   */
  phone: '',

  /** Towns where pickup / drop-off happens */
  serviceArea: ['Norwalk', 'Stamford'] as const,
  /** Shown wherever the site describes where you work, e.g. "Serving the Fairfield County area" */
  serviceAreaText: 'the Fairfield County area',
  serviceAreaTextEs: 'el área del condado de Fairfield',
  state: 'CT',

  /** Show "Se habla español" and the EN | ES language switch */
  spanish: true,

  /** Your bio copy */
  bio: {
    headline: 'Your local solution for all things tech.',
    intro: 'We specialize in computer repair, troubleshooting, upgrades, and custom PC builds.',
    tagline: ['Reliable Service.', 'Affordable Solutions.', 'Technology Made Simple.'],
    closing: 'Message us today for questions, service inquiries, or a quote!',
    es: {
      headline: 'Tu solución local para todo lo relacionado con la tecnología.',
      intro:
        'Nos especializamos en reparación de computadoras, diagnóstico de fallas, mejoras de hardware y computadoras personalizadas.',
      tagline: ['Servicio confiable.', 'Soluciones accesibles.', 'Tecnología simplificada.'],
      closing: '¡Escríbenos hoy para preguntas, consultas de servicio o una cotización!',
    },
  },

  /**
   * GOOGLE REVIEWS
   * writeUrl: your "leave a review" link from Google Business Profile.
   * readUrl:  your Google Business Profile link (where people read reviews).
   * featured: optionally paste a few real reviews from Google here to show them on the site, e.g.
   *   { name: 'Maria G.', rating: 5, text: 'Fixed my laptop in a day!' }
   * Only use real reviews, copied word for word.
   */
  reviews: {
    writeUrl: 'https://g.page/r/CXFQnjK-1VagEAI/review',
    readUrl: 'https://g.page/r/CXFQnjK-1VagEAI',
    featured: [] as { name: string; rating: number; text: string }[],
  },

  /**
   * PHOTOS — put image files in /public/photos and enter the path, e.g. '/photos/hero.jpg'.
   * Empty slots ('') show a labeled placeholder box while showPhotoPlaceholders is true.
   * Set showPhotoPlaceholders: false to hide any slots you haven't filled before launch.
   * Tip: square-ish photos (around 1600px wide) look best. Phone photos work fine.
   */
  showPhotoPlaceholders: true,
  photos: {
    hero: { src: '/photos/hero-open-pc.jpg', alt: 'A PC open on our workbench with the side panel off', caption: '' } as Photo,
    builds: [
      { src: '/photos/build-white.jpg', alt: 'White PC build with purple RGB lighting and a liquid cooler', caption: '' },
      { src: '/photos/build-open-air.jpg', alt: 'Open-air PC build with an RGB CPU cooler', caption: '' },
      { src: '/photos/build-black.jpg', alt: 'Black PC build with a tempered glass side panel', caption: '' },
    ] as Photo[],
    /** Parts boxes, the bench, tools, consoles — "tech stuff" */
    bench: [
      { src: '/photos/bench-parts.jpg', alt: 'PC parts boxes lined up on a desk before a build', caption: '' },
      { src: '/photos/bench-gpu.jpg', alt: 'Installing a graphics card into a PC case', caption: '' },
      { src: '/photos/bench-teardown.jpg', alt: 'A device taken apart for repair', caption: '' },
    ] as Photo[],
    /** Short looping clip (muted, no sound). Set src: '' to hide it. */
    video: {
      src: '/photos/opening-pc.mp4',
      poster: '/photos/opening-pc-poster.jpg',
      label: 'Video: opening up a PC on the bench',
      labelEs: 'Video: abriendo una computadora en el taller',
    },
  },

  /** Email subject lines for the main buttons */
  subjects: {
    default: 'Repair request',
    spanish: 'Solicitud de reparación',
    buyback: 'Selling a device',
    buybackSpanish: 'Venta de un dispositivo',
  },

  /**
   * YOUTUBE VIDEO — paste the link to your PC build video, e.g.
   * 'https://www.youtube.com/watch?v=XXXXXXXXXXX' or 'https://youtu.be/XXXXXXXXXXX'.
   * Leave '' to hide the section.
   */
  youtube: {
    url: '',
    title: 'Watch us build a PC',
    /** Optional line under the title, e.g. 'Ryzen 7 + RTX 4070 build, start to finish.' */
    description: '',
  },

  /** Prefilled email drafts. Brackets are for the customer to fill in. */
  messages: {
    default:
      "Hi Fusion Repairs, I'd like help with my [device/model]. The issue is [short description]. I'm in [town].",
    spanish:
      'Hola Fusion Repairs, me gustaría ayuda con mi [dispositivo/modelo]. El problema es [descripción breve]. Estoy en [ciudad].',
    buyback:
      "Hi Fusion Repairs, I have a [device/model] I'd like to sell. Condition: [condition]. I've attached a few photos.",
    buybackSpanish:
      'Hola Fusion Repairs, tengo un [dispositivo/modelo] que me gustaría vender. Estado: [estado]. Adjunto algunas fotos.',
  },

  payments: ['Cash', 'Venmo', 'Zelle', 'PayPal'],

  /** id of the service featured on the home page */
  featuredServiceId: 'console-cleaning',

  services: [
    {
      id: 'computer-repair',
      name: 'Computer repair & troubleshooting',
      description: "PC or laptop acting up? Tell us what's going on and we'll find the cause and fix it.",
      includes: [
        'Diagnostic (credited toward the repair if you go ahead)',
        "Won't turn on / won't boot",
        'Virus & malware removal',
        'Windows install or reinstall',
        'Laptop or PC repaste & cleaning',
        'Antivirus install',
        'New laptop setup',
      ],
      itemPrices: ['$30', 'from $60 + parts', '$70', '$60', '$50', '$30', '$50'],
      price: 30,
      priceFrom: true,
      message:
        "Hi Fusion Repairs, I need help with my [PC/laptop model]. The issue is [short description]. I'm in [town].",
      es: {
        name: 'Reparación y diagnóstico de computadoras',
        description: '¿Tu computadora o laptop está fallando? Cuéntanos qué pasa y encontramos la causa para repararla.',
        includes: [
          'Diagnóstico (se descuenta de la reparación si decides hacerla)',
          'No enciende / no arranca',
          'Eliminación de virus y malware',
          'Instalación o reinstalación de Windows',
          'Cambio de pasta térmica y limpieza de laptop o PC',
          'Instalación de antivirus',
          'Configuración de laptop nueva',
        ],
        itemPrices: ['$30', 'desde $60 + piezas', '$70', '$60', '$50', '$30', '$50'],
        message:
          'Hola Fusion Repairs, necesito ayuda con mi [modelo de PC/laptop]. El problema es [descripción breve]. Estoy en [ciudad].',
      },
      visible: true,
    },
    {
      id: 'remote-quick-assist',
      name: 'Remote Quick Assist computer help',
      description:
        "Quick fixes without leaving home. We connect to your Windows PC with Microsoft's built-in Quick Assist and fix it while you watch. You start the session, and we'll never call you first asking to connect.",
      includes: ['Quick fix, up to 30 minutes', 'Longer session, up to 1 hour'],
      itemPrices: ['$30', '$50'],
      price: 30,
      priceFrom: true,
      message:
        "Hi Fusion Repairs, I'd like remote help with my Windows [PC/laptop]. The issue is [short description]. Good times to connect: [days/times].",
      es: {
        name: 'Ayuda remota con Quick Assist',
        description:
          'Arreglos rápidos sin salir de casa. Nos conectamos a tu PC con Windows usando Quick Assist, la herramienta integrada de Microsoft, y la reparamos mientras miras. Tú inicias la sesión; nunca te llamaremos primero para pedirte que nos conectes.',
        includes: ['Arreglo rápido, hasta 30 minutos', 'Sesión más larga, hasta 1 hora'],
        itemPrices: ['$30', '$50'],
        message:
          'Hola Fusion Repairs, me gustaría ayuda remota con mi [PC/laptop] con Windows. El problema es [descripción breve]. Buenos horarios para conectarnos: [días/horas].',
      },
      visible: true,
    },
    {
      id: 'upgrades-builds',
      name: 'Upgrades & custom PC builds',
      description: 'Speed up what you have or get a new build. Tell us your budget and what you want to run.',
      includes: [
        'RAM, SSD or GPU install',
        'SSD upgrade with your data copied over',
        'Motherboard swap',
        'Part picking for your budget (free if we build it)',
        'Custom PC build',
      ],
      itemPrices: ['$40 + parts', '$80 + parts', '$100 + parts', '$20', '$150 + parts'],
      price: 40,
      priceFrom: true,
      message:
        "Hi Fusion Repairs, I'm interested in [an upgrade/a custom PC build]. Budget: [budget]. I'll mainly use it for [gaming/work/streaming]. I'm in [town].",
      es: {
        name: 'Mejoras y computadoras personalizadas',
        description: 'Mejora la que tienes o arma una nueva. Dinos tu presupuesto y para qué la vas a usar.',
        includes: [
          'Instalación de RAM, SSD o tarjeta gráfica',
          'Cambio a SSD pasando tu información',
          'Cambio de tarjeta madre',
          'Selección de piezas según tu presupuesto (gratis si la armamos)',
          'Armado de PC personalizada',
        ],
        itemPrices: ['$40 + piezas', '$80 + piezas', '$100 + piezas', '$20', '$150 + piezas'],
        message:
          'Hola Fusion Repairs, me interesa [una mejora/una PC personalizada]. Presupuesto: [presupuesto]. La usaré principalmente para [juegos/trabajo/streaming]. Estoy en [ciudad].',
      },
      visible: true,
    },
    {
      id: 'phone-help',
      name: 'Phone & data help',
      description: 'New phone, a phone acting weird, or files to back up, we can help.',
      includes: ['Data transfer to a new phone, computer, or hard drive (photos, contacts, messages, files)', 'Phone troubleshooting'],
      itemPrices: ['from $60', '$40'],
      price: 40,
      priceFrom: true,
      message:
        "Hi Fusion Repairs, I'd like help with my [phone/computer/hard drive]. I need [data transfer/troubleshooting]: [short description]. I'm in [town].",
      es: {
        name: 'Ayuda con teléfonos y datos',
        description: '¿Teléfono nuevo, uno que está fallando o archivos que respaldar? Te ayudamos.',
        includes: ['Transferencia de datos a un teléfono nuevo, computadora o disco duro (fotos, contactos, mensajes, archivos)', 'Diagnóstico de problemas del teléfono'],
        itemPrices: ['desde $60', '$40'],
        message:
          'Hola Fusion Repairs, me gustaría ayuda con mi [teléfono/computadora/disco duro]. Necesito [transferencia de datos/diagnóstico]: [descripción breve]. Estoy en [ciudad].',
      },
      visible: true,
    },
    {
      id: 'console-cleaning',
      name: 'PS5 & Xbox cleaning',
      description: 'Dust buildup makes consoles run hot and loud. We open it up and clean it out.',
      includes: ['PS5 or Xbox, opened up and fully cleaned'],
      itemPrices: ['$50'],
      price: 50,
      message:
        "Hi Fusion Repairs, I'd like to book a ${price} console cleaning for my [PS5/Xbox model]. I'm in [town].",
      es: {
        name: 'Limpieza de PS5 y Xbox',
        description: 'El polvo hace que las consolas se calienten y hagan ruido. La abrimos y la limpiamos por dentro.',
        includes: ['PS5 o Xbox, abierta y limpiada por completo'],
        itemPrices: ['$50'],
        message:
          'Hola Fusion Repairs, me gustaría reservar una limpieza de consola de ${price} para mi [modelo de PS5/Xbox]. Estoy en [ciudad].',
      },
      visible: true,
    },

    // ---- Potential services: hidden until you set visible: true ----
    {
      id: 'wifi-printer',
      name: 'Wi-Fi or printer setup',
      description: 'We come to you and get your Wi-Fi or printer working.',
      price: 75,
      priceNote: 'local house call',
      message:
        "Hi Fusion Repairs, I'd like a house call for [Wi-Fi/printer] setup. I'm in [town].",
      visible: false,
    },
    {
      id: 'ps5-hdmi',
      name: 'PS5 HDMI port repair',
      description: "No picture? A damaged HDMI port is a common cause. Email us and we'll take a look.",
      price: 120,
      priceNote: 'plus parts',
      message:
        "Hi Fusion Repairs, I think my PS5 HDMI port needs repair. Model: [disc/digital/slim]. What's happening: [short description]. I'm in [town].",
      visible: false,
    },
    {
      id: 'phone-repair',
      name: 'Phone repair',
      description: "Tell us the model and what's broken.",
      price: null,
      message:
        "Hi Fusion Repairs, I need my [phone model] repaired. The issue is [short description]. I'm in [town].",
      visible: false,
    },
  ] satisfies Service[] as Service[],

  /**
   * PROMO BANNER — off by default.
   * To publish: fill in the [EDIT …] fields of a draft, set activeId to its id,
   * and set enabled: true. The banner refuses to show while any field
   * still contains "[EDIT", so a half-finished promo can't go live by accident.
   */
  promo: {
    enabled: false,
    activeId: 'first-service',
    drafts: [
      {
        id: 'first-service',
        title: '10% off your first service',
        details: 'Mention this offer when you email us to book.',
        eligibility: '[EDIT: e.g. New customers only. One per customer. Not combinable with other offers.]',
        idVerification: '[EDIT: e.g. "No ID needed" or "Valid ID required at pickup" — or leave empty]',
        ends: '',
        message:
          "Hi Fusion Repairs, I'd like to use the 10% off first service offer. I need help with my [device/model]. The issue is [short description]. I'm in [town].",
      },
      {
        id: 'holiday',
        title: 'Holiday deal: [EDIT: amount] off custom PCs & console cleaning',
        details: 'Email us before [EDIT: end date] to lock it in.',
        eligibility: '[EDIT: who qualifies]',
        idVerification: '',
        ends: '[EDIT: e.g. Ends Dec 31]',
        message:
          "Hi Fusion Repairs, I saw the holiday deal. I'm interested in [custom PC build/console cleaning]. I'm in [town].",
      },
    ] satisfies Promo[] as Promo[],
  },

  team: [
    // role: optional title shown under the name (leave '' for none)
    // Photo: put the file in /public/photos (e.g. public/photos/andrew.jpg) and set photo: '/photos/andrew.jpg'
    { name: 'Andrew', role: '', photo: '/photos/andrew.jpg?v=2' },
    { name: 'Daniel', role: '', photo: '/photos/daniel.jpg' },
  ],
}

export type Site = typeof site
