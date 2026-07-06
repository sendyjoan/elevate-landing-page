export function createSubscriber({ id, email, subscribedAt = new Date() }) {
  return { id, email, active: true, subscribedAt }
}
