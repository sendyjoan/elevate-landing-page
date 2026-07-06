export function createContact({ id, name, email, phone = '', program = '', message, createdAt = new Date() }) {
  return { id, name, email, phone, program, message, read: false, createdAt }
}
