// Writes the rendered page into dist/index.html, so crawlers that don't run JavaScript can read it,
// and dist/404.html, which Vercel serves with a real 404 status for unknown addresses.
import { readFile, rm, writeFile } from 'node:fs/promises'

const { render } = await import('../dist-ssr/entry-server.js')

const ROOT = '<div id="root"></div>'
const IDENTITY = /[ \t]*<!-- identity:start -->[\s\S]*?<!-- identity:end -->\n?/

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes(ROOT) || !IDENTITY.test(template)) {
  throw new Error('index.html is missing the root element or the identity block')
}

const page = (html, location) => html.replace(ROOT, () => `<div id="root">${render(location)}</div>`)

const notFound = template.replace(
  IDENTITY,
  '    <title>Page not found | Rifqi Adrianto</title>\n    <meta name="robots" content="noindex" />\n',
)

await writeFile('dist/index.html', page(template, '/'))
await writeFile('dist/404.html', page(notFound, '/404'))
await rm('dist-ssr', { recursive: true })
