import {defineField, type StringRule} from 'sanity'

const LOCAL = /^(https?:\/\/)?(localhost|127\.|\[::1\])/i

// Same formats as the website's lib/links.ts, which turns them into real links.
function checkLink(value: string | undefined, webOnly: boolean): true | string {
  const text = value?.trim()
  if (!text) return true
  if (/\s/.test(text)) return 'Links can’t have spaces in them.'
  if (LOCAL.test(text))
    return 'This address only works on your own computer. For a page on our site, type just the page, e.g. /about.'

  const web = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?([/?#].*)?$/i.test(text)
  if (webOnly) return web || 'Type a web address, e.g. instagram.com/momentum.healthclub.'

  const ours = /^#[\w-]+$/.test(text) || /^\/(?![/\\])/.test(text) || /^[\w-]+(#[\w-]+)?$/.test(text)
  const contact = /^[^\s@/:]+@[^\s@/:]+\.[^\s@/:]+$/.test(text) || /^(mailto|tel):./i.test(text)
  return web || ours || contact || 'That doesn’t look like a link. Try /about, or a site like instagram.com/momentum.'
}

// A link an editor can type the short way. Kept as plain text, so it needs no
// https:// or www, and our own pages keep working wherever the site is hosted.
export function linkField({
  name,
  title,
  group,
  description,
  required = false,
  webOnly = false,
}: {
  name: string
  title: string
  group?: string
  description?: string
  required?: boolean
  /** Only another website makes sense here, e.g. WhatsApp. */
  webOnly?: boolean
}) {
  const how = webOnly
    ? 'https:// and www are optional.'
    : 'For our own pages type just the page, e.g. /about, /vault or /collab#pitch. For other sites, https:// and www are optional.'
  return defineField({
    name,
    title,
    group,
    type: 'string',
    description: [description, how].filter(Boolean).join(' '),
    validation: (Rule: StringRule) => {
      const rule = Rule.custom((value) => checkLink(value, webOnly))
      return required ? rule.required() : rule
    },
  })
}
