/**
 * @typedef {Object} Contact
 * @property {number} id
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {string} program
 * @property {string} message
 * @property {boolean} read
 * @property {string} createdAt
 */

export function formatDate(dateStr, full = false) {
  const d = new Date(dateStr)
  if (full) return d.toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}
