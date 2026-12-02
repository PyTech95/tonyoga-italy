// Links, lists and gallery photos used by the page.
// Change words and links here; the components in ./components only lay them out.
import standingDeepBreathing from './assets/g-standing-deep-breathing.jpg'
import tree from './assets/g-tree.jpg'
import balancingStick from './assets/g-balancing-stick.jpg'
import warrior from './assets/g-warrior.jpg'
import bow from './assets/g-bow.jpg'
import locust from './assets/g-locust.jpg'

export const links = {
  site: 'https://www.tonyoga.com',
  programs: 'https://www.tonyoga.com/programs',
  schedule: 'https://www.tonyoga.com/schedule',
  privateSessions: 'https://www.tonyoga.com/private-sessions',
  privacy: 'https://tonyoga.com/privacy',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.tonyoga.app',
  federation: 'https://www.iysf.org',
  // Same address as the main site's own setting (Admin > Settings > social links).
  instagram: 'https://www.instagram.com/tonyoga_school/',
}

export const contactEmail = 'tony@tonysanchezyoga.com'

export const facts = [
  { label: 'Champion', text: 'World Yoga Champion, with titles won in Brazil and Argentina' },
  { label: 'Lineage', text: "Trained at Ghosh's College of Physical Education, Kolkata" },
  { label: 'Systems', text: 'Creator of Core 26, Core 40 and Core 84' },
]

export const postures = [
  {
    name: 'Standing Deep Breathing',
    group: 'Pranayama',
    image: standingDeepBreathing,
    alt: 'Tony Sanchez standing upright with feet together',
  },
  {
    name: 'Tree',
    group: 'Balance',
    image: tree,
    alt: 'Tony Sanchez balancing on one leg with palms together in Tree pose',
  },
  {
    name: 'Balancing Stick',
    group: 'Balance',
    image: balancingStick,
    alt: 'Tony Sanchez in Balancing Stick, body and one leg level with the floor',
  },
  {
    name: 'Warrior',
    group: 'Virabhadrasana',
    image: warrior,
    alt: 'Tony Sanchez in a wide Warrior stance with arms stretched overhead',
  },
  {
    name: 'Bow',
    group: 'Cobra series',
    image: bow,
    alt: 'Tony Sanchez lying on his front, holding both feet in Bow pose',
  },
  {
    name: 'Locust',
    group: 'Cobra series',
    image: locust,
    alt: 'Tony Sanchez lying on his front with both legs lifted in Locust pose',
  },
]

export const offers = [
  {
    title: 'Core 26 2.0',
    text: 'The new video series, with one lesson for each series of the practice.',
    linkText: 'See the videos',
    href: links.programs,
  },
  {
    title: 'Live classes online',
    text: "Join Tony's classes on Zoom from your home.",
    linkText: 'See the schedule',
    href: links.schedule,
  },
  {
    title: 'Private sessions',
    text: 'One-to-one sessions with Tony, online.',
    linkText: 'Book a session',
    href: links.privateSessions,
  },
]
