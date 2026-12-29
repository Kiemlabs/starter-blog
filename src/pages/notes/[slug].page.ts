import type { LoadContext } from 'kiem/types'
import { posts } from '../../posts.mjs'

const files = import.meta.glob<string>('../../content/*.md', { query: '?raw', import: 'default', eager: true })

export function paths() {
  return posts.map(({ slug }) => ({ slug }))
}

export function load({ params, markdown }: LoadContext) {
  const i = posts.findIndex(post => post.slug === params.slug)
  const source = files['../../content/' + params.slug + '.md']
  if (i < 0 || !source || !markdown) throw Error('Missing Markdown for ' + params.slug)
  return { post: posts[i], body: markdown(source), next: posts[(i + 1) % posts.length] }
}
