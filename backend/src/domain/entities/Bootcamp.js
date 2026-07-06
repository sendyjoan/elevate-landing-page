export function createBootcamp({ id, title, type, duration = '', level = '', price = 0, status = 'draft', description = '', enrollments = 0, start_date = null, end_date = null, createdAt = new Date() }) {
  return { id, title, type, duration, level, price: Number(price), status, description, enrollments, start_date, end_date, createdAt }
}

export function isActive(bootcamp) {
  return bootcamp.status === 'active'
}
