// Admin page forms: which fields can be edited, with labels and help texts.
import { type Section, img, text, area, url, email, strings, list, at } from '@/cms/types'

const ICON_HINT = 'One of: fuel, sun, flame, zap, wind, chart, award, coins, wrench, leaf, globe, handshake, target, eye, users, trending, line, shield, truck, factory, battery, droplet.'
const itd = [text('icon', 'Icon', ICON_HINT), text('title', 'Title'), area('desc', 'Description')]
const stats = (k: string) => list(k, 'Figures', 'figure', [text('value', 'Figure', 'e.g. 12'), text('label', 'Label', 'e.g. Cities served')], { titleKey: 'label', hint: 'Only real, verifiable figures. Hidden while empty.' })

export const ITEM_TEMPLATES: Record<string, unknown> = {
  'home.stats': { value: '', label: '' },
  'about.stats': { value: '', label: '' },
}

export const SECTIONS: Section[] = [
  {
    id: 'site', label: 'Company & contact', page: '/contact',
    intro: 'Name, phone, WhatsApp, email and social links. They appear in the top bar, footer and contact page.',
    fields: [
      text('site.name', 'Company name'),
      text('site.legalName', 'Legal name', 'Used in the copyright line.'),
      text('site.logoMark', 'Logo: big letters', 'e.g. BEC'),
      text('site.logoSub', 'Logo: small line'),
      email('site.email', 'Email', 'Shown on the site. Form messages are also sent here when email is set up.'),
      text('site.phone', 'Phone'),
      text('site.whatsapp', 'WhatsApp number', 'With country code, e.g. +237 676 331 878. Leave empty to hide the WhatsApp buttons.'),
      area('site.address', 'Address (optional)'),
      text('site.hours', 'Business hours'),
      text('site.coverage', 'Coverage', 'e.g. Cameroon and across Africa'),
      area('site.footerText', 'Footer description'),
      text('site.footerTagline', 'Footer tagline'),
      text('site.ctaLabel', 'Main button text'),
      url('site.social.facebook', 'Facebook link', 'Full address starting with https://. Leave empty to hide.'),
      url('site.social.instagram', 'Instagram link'),
      url('site.social.linkedin', 'LinkedIn link'),
      url('site.social.x', 'X (Twitter) link'),
      url('site.social.youtube', 'YouTube link'),
      text('site.seoTitle', 'Title in Google'),
      area('site.seoDescription', 'Description in Google'),
      url('site.url', 'Website address'),
    ],
  },
  {
    id: 'home', label: 'Home page', page: '/',
    fields: [
      ...at('home.hero', [img('image', 'Banner photo', 'Wide photo, at least 1920 px.'), text('badge', 'Banner: small badge'), text('title', 'Banner: title'), text('highlight', 'Banner: highlighted line'), area('subtitle', 'Banner: text'), text('primary', 'Banner: main button'), text('secondary', 'Banner: second button')]),
      stats('home.stats'),
      ...at('home.gas', [text('tag', 'Gas section: small line'), text('title', 'Gas section: title'), area('text', 'Gas section: text')]),
      list('home.gas.cards', 'Gas section: photos', 'photo', [img('image', 'Photo'), text('title', 'Title'), text('text', 'Text')]),
      text('home.gas.orderButton', 'Gas section: order button'),
      ...at('home.about', [img('image', 'About: photo'), text('badgeValue', 'About: badge big text'), text('badgeLabel', 'About: badge small text'), text('tag', 'About: small line'), text('title', 'About: title'), strings('paragraphs', 'About: paragraphs', 'paragraph'), strings('checklist', 'About: check list', 'point')]),
      text('home.servicesTag', 'Services: small line'), text('home.servicesTitle', 'Services: title', 'The services themselves are in the "Services" tab.'), area('home.servicesText', 'Services: text'),
      text('home.whyTag', '"Why us": small line'), text('home.whyTitle', '"Why us": title'), area('home.whyText', '"Why us": text'),
      list('home.why', '"Why us" points', 'point', itd),
      text('home.projectsTag', 'Projects: small line'), text('home.projectsTitle', 'Projects: title', 'The first three projects of the "Projects" tab appear here.'),
    ],
  },
  {
    id: 'services', label: 'Services', page: '/services',
    intro: 'Each service appears on the home page (photo card) and on the Services page (full description).',
    fields: [
      list('services.items', 'Services', 'service', [text('title', 'Name'), text('icon', 'Icon', ICON_HINT), img('image', 'Photo'), area('short', 'Short description (home page)'), area('desc', 'Full description (Services page)'), strings('points', 'What’s included', 'item')]),
      img('services.headerImage', 'Services page: top photo'),
      text('services.tag', 'Services page: small line'), text('services.title', 'Services page: title'),
      text('services.ctaTitle', 'Services page: final title'), area('services.ctaText', 'Services page: final text'),
    ],
  },
  {
    id: 'projects', label: 'Projects', page: '/projects',
    fields: [
      list('projects.items', 'Projects', 'project', [img('image', 'Photo'), text('title', 'Project name'), text('category', 'Category'), text('location', 'Location'), area('desc', 'Description')], { hint: 'Only real projects. Newest first.' }),
      img('projects.headerImage', 'Top photo'), text('projects.tag', 'Small line'), text('projects.title', 'Title'), area('projects.intro', 'Introduction'),
    ],
  },
  {
    id: 'market', label: 'Market page', page: '/market',
    fields: [
      img('market.headerImage', 'Top photo'), text('market.tag', 'Small line'), text('market.title', 'Title'),
      text('market.sectionTag', 'Section: small line'), text('market.sectionTitle', 'Section: title'),
      list('market.items', 'Market services', 'item', itd),
      text('market.ctaTitle', 'Final title'), area('market.ctaText', 'Final text'),
    ],
  },
  {
    id: 'about', label: 'About page', page: '/about',
    fields: [
      img('about.headerImage', 'Top photo'),
      text('about.storyTag', 'Story: small line'), text('about.storyTitle', 'Story: title'), strings('about.story', 'Story: paragraphs', 'paragraph'),
      list('about.gallery', 'Photos next to the story', 'photo', [img('', 'Photo')], { titleKey: 'alt' }),
      stats('about.stats'),
      text('about.valuesTag', 'Values: small line'), text('about.valuesTitle', 'Values: title'),
      list('about.values', 'Values', 'value', itd),
    ],
  },
  {
    id: 'contact', label: 'Contact & quote pages', page: '/contact',
    intro: 'The email, phone and hours are in "Company & contact".',
    fields: [
      img('contact.headerImage', 'Contact page: top photo'), text('contact.tag', 'Contact page: small line'),
      text('contact.formTag', 'Contact form: small line'), text('contact.formTitle', 'Contact form: title'), area('contact.success', 'Message after sending (contact)'),
      text('quote.tag', 'Quote page: small line'), text('quote.title', 'Quote page: title'), area('quote.text', 'Quote page: text'), area('quote.success', 'Message after sending (quote)'),
      text('cta.tag', 'Blue band (all pages): small line'), text('cta.title', 'Blue band: title'), area('cta.text', 'Blue band: text'),
    ],
  },
]
