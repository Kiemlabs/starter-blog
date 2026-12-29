import config from '../kiem.config.json' with { type: 'json' }

// The route list and the RSS feed share this one editorial index.
const entries = [
  {
    "slug": "paper",
    "title": "Testing a page with paper",
    "date": "2026-12-16",
    "category": "Interfaces",
    "description": "A printer caught a menu bug that three screen sizes missed."
  },
  {
    "slug": "static",
    "title": "What survives a lost signal?",
    "date": "2026-11-08",
    "category": "HTML",
    "description": "On a train between two tunnels, the order of the markup suddenly mattered."
  },
  {
    "slug": "names",
    "title": "The names we keep",
    "date": "2026-10-23",
    "category": "Design systems",
    "description": "How changing a field label made a small publishing tool easier to use."
  }
]

export const posts = entries.filter(post => !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date))
  .map(post => {
    const href = '/notes/' + post.slug + '/'
    return {
      ...post, href,
      url: new URL(href, config.site).href,
      image: new URL('/' + post.slug + '.svg', config.site).href,
      cover: '/' + post.slug + '.svg',
      published: new Date(post.date).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })
    }
  })
