export function createEnrollment({ id, name, email, phone, bootcamp_id, bootcamp_title, createdAt = new Date() }) {
  return { id, name, email, phone, bootcamp_id, bootcamp_title, createdAt }
}
