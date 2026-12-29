import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const output = file => readFileSync('dist/client/' + file, 'utf8')
const page = (path = '') => output(path + 'index.html')
const sitemap = output('sitemap.xml')

import { posts } from './src/posts.mjs'
const feed = output('feed.xml')
assert.equal(feed.match(/<item>/g)?.length, posts.length)
for (const post of posts) {
  const html = page(post.href.slice(1))
  assert.ok(html.includes('<h1>' + post.title.replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '</h1>'))
  assert.ok(html.includes('<p>'))
  assert.ok(page().includes(post.href))
  assert.ok(sitemap.includes(post.url))
  assert.ok(feed.includes('<guid>' + post.url + '</guid>'))
  assert.ok(output(post.cover.slice(1)))
}
