import { writeFileSync } from 'node:fs'
import { posts } from './src/posts.mjs'
import config from './kiem.config.json' with { type: 'json' }

function escape(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
const items = posts.map(post => [
  '<item>',
  '  <title>' + escape(post.title) + '</title>',
  '  <description>' + escape(post.description) + '</description>',
  '  <category>' + escape(post.category) + '</category>',
  '  <link>' + escape(post.url) + '</link>',
  '  <guid>' + escape(post.url) + '</guid>',
  '  <pubDate>' + new Date(post.date).toUTCString() + '</pubDate>',
  '</item>'
].join('\n'))

writeFileSync(new URL('./public/feed.xml', import.meta.url), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0"><channel>',
  '<title>Loose Leaf</title>',
  '<link>' + escape(config.site) + '/</link>',
  '<description>A notebook about the everyday web</description>',
  ...items,
  '</channel></rss>', ''
].join('\n'))
