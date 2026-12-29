import { posts } from '../posts.mjs'
import config from '../../kiem.config.json'

export function load() {
  const [feature, ...archive] = posts
  return {
    feature, archive,
    meta: {
      title: 'Loose Leaf · Robin Wells',
      url: new URL('/', config.site).href,
      image: new URL('/paper.svg', config.site).href,
      description: 'Robin Wells writes short notes on HTML, design systems and the everyday web.'
    }
  }
}
