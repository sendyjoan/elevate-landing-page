/**
 * @typedef {Object} Enrollment
 * @property {number} id
 * @property {string} name
 * @property {string} email
 * @property {string} phone
 * @property {number} bootcamp_id
 * @property {string} bootcamp_title
 * @property {string} createdAt
 */

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
