import DOMPurify from 'dompurify'

export function sanitizeHTML(html) {
  if (typeof window === 'undefined') {
    return ''
  }

  return DOMPurify.sanitize(html)
}
