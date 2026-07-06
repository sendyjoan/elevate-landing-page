/**
 * @typedef {Object} Bootcamp
 * @property {number} id
 * @property {string} title
 * @property {'Bootcamp'|'Online Course'} type
 * @property {string} duration
 * @property {string} level
 * @property {number} price
 * @property {'active'|'draft'} status
 * @property {string} description
 * @property {number} enrollments
 * @property {string|null} start_date
 * @property {string|null} end_date
 */

export function formatPrice(price) {
  return 'Rp ' + Number(price).toLocaleString('id-ID')
}

export function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}
