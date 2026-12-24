// ---------------------------------------------------------------------------
// Default content of the site. Everything here can be changed from the admin
// page (/admin); saved changes are stored in DATA_DIR/content.json.
// ---------------------------------------------------------------------------
import type { Img } from '@/cms/types'

const U = (id: string, w = 1200) => `https://images.unsplash.com/${id}?w=${w}&q=80`
const im = (src: string, alt = '', pos = 'center'): Img => ({ src, pos, alt })
const PETROL = 'photo-1586528116311-ad8dd3c8310d', SOLAR = 'photo-1509391366360-2e959784a276', GRID = 'photo-1473341304170-971dccb5ac1e', WIND = 'photo-1532601224476-15c79f2f7a51', DESK = 'photo-1454165804606-c3d57bc86b40'
type ITD = { icon: string; title: string; desc: string }

export const DEFAULT_CONTENT = {
  site: {
    name: 'Barombi Energies',
    legalName: 'Barombi Energies Corporation',
    logoMark: 'BEC',
    logoSub: 'BAROMBI ENERGIES',
    footerText: 'Energy solutions for Africa: petroleum products, domestic gas and renewable energy that power homes, businesses and communities.',
    footerTagline: 'Powering Africa sustainably',
    email: 'info@barombienergies.com',
    phone: '+7 950 229-46-42',
    whatsapp: '+237 676 331 878',
    address: '',
    hours: 'Mon – Fri: 9:00 AM – 6:00 PM',
    coverage: 'Cameroon and across Africa',
    ctaLabel: 'Get Quote',
    url: 'https://barombienergies.com',
    seoTitle: 'Barombi Energies | Petroleum, Domestic Gas and Renewable Energy in Africa',
    seoDescription: 'Barombi Energies Corporation supplies petroleum products, BEC domestic gas (LPG) and renewable energy solutions across Cameroon and Africa.',
    social: { facebook: '', x: '', youtube: '', instagram: '', linkedin: '' },
  },

  home: {
    hero: {
      image: im(U(PETROL, 1920), 'Fuel storage terminal'),
      badge: 'Barombi Energie Corporation',
      title: 'Powering Africa’s Future',
      highlight: 'with Sustainable Energy',
      subtitle: 'Provider of petroleum products and renewable energy resources driving economic growth across the African continent',
      primary: 'Request a Quote',
      secondary: 'Explore Our Solutions',
    },
    stats: [] as { value: string; label: string }[],
    gas: {
      tag: 'Featured Service',
      title: 'BEC Domestic Gas — LPG Solutions',
      text: 'Your neighbourhood energy partner. BEC branded LPG cylinders in five sizes, delivered directly to your home or business across Cameroon.',
      cards: [
        { image: im('/images/bec-gas-cylinders.jpg', 'BEC LPG gas cylinders 3kg to 50kg'), title: 'All Sizes Available', text: '3kg | 6kg | 12.5kg | 25kg | 50kg' },
        { image: im('/images/bec-delivery.jpg', 'BEC gas delivery'), title: 'Door-to-Door Delivery', text: 'Your neighbourhood energy partner' },
        { image: im('/images/bec-facility.jpg', 'BEC LPG distribution centre'), title: 'BEC Distribution Centre', text: 'Professional LPG handling and storage' },
      ],
      orderButton: 'Order LPG Now',
    },
    about: {
      image: im(U(GRID, 900), 'Power lines at sunset'),
      badgeValue: 'BEC',
      badgeLabel: 'Energy for Africa',
      tag: 'Who We Are',
      title: 'Energising Growth Across Africa',
      paragraphs: [
        'Barombi Energies is your partner in Africa’s energy transformation. We bridge the gap between traditional energy needs and sustainable future solutions, delivering reliable petroleum products and domestic gas while developing renewable energy solutions.',
        'Our dual expertise in conventional and renewable energy positions us to support Africa’s growing energy demand while contributing to a cleaner, more sustainable future.',
      ],
      checklist: ['Diesel and Gasoline Supply', 'Commercial Solar Installations', 'Domestic Gas (LPG) Solutions', 'Energy Audits and Assessments', 'Regulatory Compliance', 'Renewable Energy Systems'],
    },
    servicesTag: 'What We Offer',
    servicesTitle: 'Our Core Energy Services',
    servicesText: 'Energy solutions designed for Africa’s growing and evolving energy landscape.',
    whyTag: 'Our Advantages',
    whyTitle: 'Why Choose Barombi Energies',
    whyText: 'A deep understanding of local markets and regulatory requirements.',
    why: [
      { icon: 'award', title: 'Quality Products', desc: 'Products that meet international standards, with quality control at every stage of delivery.' },
      { icon: 'coins', title: 'Competitive Pricing', desc: 'Direct sourcing and efficient logistics let us offer fair prices without compromising quality.' },
      { icon: 'wrench', title: 'Technical Expertise', desc: 'Engineers and energy specialists who know African markets and conditions.' },
      { icon: 'leaf', title: 'Sustainability', desc: 'Committed to reducing carbon footprint through renewable energy solutions and responsible practices.' },
      { icon: 'globe', title: 'Local Knowledge', desc: 'A deep understanding of local markets, regulations and business practices.' },
      { icon: 'handshake', title: 'Trusted Partnership', desc: 'Dedicated support from the first enquiry to delivery and after-sales service.' },
    ] as ITD[],
    projectsTag: 'Our Work',
    projectsTitle: 'Featured Projects',
  },

  services: {
    headerImage: im(U(PETROL, 1920)),
    tag: 'What We Offer',
    title: 'Our Services',
    items: [
      { icon: 'fuel', image: im(U(PETROL, 900), 'Fuel storage'), title: 'Petroleum Products', short: 'Diesel, gasoline, aviation fuel and industrial lubricants with consistent quality and timely delivery.', desc: 'Supply of diesel, gasoline, aviation fuel and industrial lubricants with consistent quality and timely delivery.', points: ['Diesel and Gasoline Supply', 'Aviation Fuel (Jet A-1)', 'Industrial Lubricants', 'Fuel Additive Solutions', 'Bulk Storage and Distribution', 'Emergency Fuel Supply'] },
      { icon: 'sun', image: im(U(SOLAR, 900), 'Solar panels'), title: 'Solar Energy', short: 'Solar systems designed for African conditions, from homes to large commercial installations.', desc: 'Solar systems designed for African conditions, from residential rooftop installations to commercial and industrial solar farms.', points: ['Residential Solar Panels', 'Commercial Solar Farms', 'Solar Water Heating', 'Battery Storage Systems', 'Solar Street Lighting', 'Off-Grid Solar Solutions'] },
      { icon: 'flame', image: im('/images/bec-gas-cylinders.jpg', 'BEC gas cylinders'), title: 'Domestic Gas (LPG)', short: 'BEC LPG cylinders in 3kg, 6kg, 12.5kg, 25kg and 50kg, delivered to your door across Cameroon.', desc: 'BEC branded LPG cylinders for homes, restaurants and businesses. Available in 3kg, 6kg, 12.5kg, 25kg and 50kg sizes with door-to-door delivery across Cameroon.', points: ['LPG Cylinders: 3kg, 6kg, 12.5kg, 25kg, 50kg', 'Home Delivery Service', 'Commercial Kitchen Solutions', 'Restaurant and Hotel Supply', 'Safety Inspections and Maintenance', 'Industrial Gas Supply'] },
      { icon: 'zap', image: im(U(GRID, 900), 'Power lines'), title: 'Electric Power', short: 'Grid and off-grid power solutions engineered for reliability in demanding environments.', desc: 'Grid and off-grid electric power solutions engineered for reliability in demanding environments and remote locations.', points: ['Grid Connection Services', 'Off-Grid Power Systems', 'Backup Power Solutions', 'Generator Supply and Maintenance', 'Power Distribution Networks', 'Smart Metering Solutions'] },
      { icon: 'wind', image: im(U(WIND, 900), 'Wind turbines'), title: 'Aero Power Plant', short: 'Wind energy systems harnessing Africa’s wind resources for sustainable power.', desc: 'Wind energy systems harnessing Africa’s wind resources for sustainable, cost-effective power generation.', points: ['Wind Turbine Installation', 'Wind Resource Assessment', 'Hybrid Wind-Solar Systems', 'Wind Farm Development', 'Operation and Maintenance', 'Performance Monitoring'] },
      { icon: 'chart', image: im(U(DESK, 900), 'Energy consulting meeting'), title: 'Energy Consulting', short: 'Energy audits, market analysis and regulatory guidance to optimise energy use and costs.', desc: 'Energy audits, market analysis and regulatory compliance guidance to help businesses optimise their energy use and costs.', points: ['Energy Audits and Assessments', 'Regulatory Compliance Guidance', 'Market Analysis Reports', 'Investment Advisory', 'Project Feasibility Studies', 'Carbon Footprint Analysis'] },
    ],
    ctaTitle: 'Ready to Transform Your Energy Future?',
    ctaText: 'Contact our experts for an energy solution tailored to your needs.',
  },

  projects: {
    headerImage: im(U(PETROL, 1920)),
    tag: 'Our Work',
    title: 'Projects',
    intro: 'A selection of our work. More projects are added as they are completed.',
    items: [
      { image: im('/images/bec-facility.jpg', 'BEC LPG distribution centre'), title: 'BEC LPG Distribution Centre', category: 'Domestic Gas', location: 'Cameroon', desc: 'Storage and distribution of BEC branded LPG cylinders.' },
      { image: im('/images/bec-delivery.jpg', 'BEC gas delivery'), title: 'Door-to-Door Gas Delivery', category: 'Domestic Gas', location: 'Cameroon', desc: 'Delivery of BEC gas cylinders to homes, restaurants and businesses.' },
    ],
  },

  market: {
    headerImage: im(U(GRID, 1920)),
    tag: 'Energy Intelligence',
    title: 'Energy Market',
    sectionTag: 'Market Intelligence',
    sectionTitle: 'Energy Made Available Across Africa',
    items: [
      { icon: 'trending', title: 'Power Market Prices', desc: 'Up-to-date energy price information across African markets, to support better business decisions.' },
      { icon: 'zap', title: 'Optimised Energy Trading', desc: 'Energy trading support for buyers and sellers, helping you navigate price volatility and secure good rates.' },
      { icon: 'line', title: 'Energy Market Forecast', desc: 'Market outlooks to help you plan your energy procurement with confidence.' },
      { icon: 'coins', title: 'Wholesale Energy Prices', desc: 'Competitive wholesale pricing for large consumers through direct supplier relationships.' },
    ] as ITD[],
    ctaTitle: 'Get Market Intelligence Today',
    ctaText: 'Contact our energy market team for personalised insights and pricing.',
  },

  about: {
    headerImage: im(U(DESK, 1920)),
    storyTag: 'Our Story',
    storyTitle: 'Powering Africa’s Growth',
    story: [
      'Barombi Energies Corporation was founded with a clear mission: to bridge the energy gap in Africa by providing reliable, affordable and sustainable energy solutions.',
      'Our engineers and energy specialists combine technical knowledge with a close understanding of African markets, regulatory environments and community needs.',
    ],
    gallery: [
      im(U(SOLAR, 800), 'Solar panels'),
      im(U(GRID, 800), 'Power lines'),
      im('/images/bec-delivery.jpg', 'BEC gas delivery'),
      im(U(WIND, 800), 'Wind turbines'),
    ] as Img[],
    stats: [] as { value: string; label: string }[],
    valuesTag: 'What Drives Us',
    valuesTitle: 'Our Core Values',
    values: [
      { icon: 'target', title: 'Mission', desc: 'To provide reliable, affordable and sustainable energy solutions that power Africa’s economic growth and improve quality of life.' },
      { icon: 'eye', title: 'Vision', desc: 'To be a leading energy solutions provider in Africa, recognised for innovation, reliability and commitment to sustainability.' },
      { icon: 'leaf', title: 'Sustainability', desc: 'We integrate environmental responsibility into every aspect of our operations, from sourcing to delivery.' },
      { icon: 'users', title: 'Community', desc: 'Energy access transforms communities. Our work creates jobs and drives local economic development.' },
    ] as ITD[],
  },

  contact: {
    headerImage: im(U(GRID, 1920)),
    tag: 'Get In Touch',
    formTag: 'Send Us a Message',
    formTitle: 'We Would Love to Hear From You',
    success: 'Message sent. Our team will get back to you within 24 hours.',
  },

  quote: {
    tag: 'Start Today',
    title: 'Get a Free Quote',
    text: 'Fill out the form below and our energy experts will get back to you within 24 hours.',
    success: 'Quote request received. Our energy experts will review your requirements and get back to you within 24 hours.',
  },

  cta: {
    tag: 'Start Your Energy Journey',
    title: 'Ready to Power Your Business?',
    text: 'Petroleum products, solar energy, domestic gas or any energy solution: tell us what you need.',
  },
}

export type Content = typeof DEFAULT_CONTENT
