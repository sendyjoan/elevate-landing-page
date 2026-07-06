import { createSubscriber } from '../../domain/entities/Subscriber.js'

export class InMemorySubscriberRepository {
  #items = []

  async findAll() {
    return [...this.#items].sort((a, b) => new Date(b.subscribedAt) - new Date(a.subscribedAt))
  }

  async findByEmail(email) {
    return this.#items.find(s => s.email === email) || null
  }

  async findById(id) {
    return this.#items.find(s => s.id === id) || null
  }

  async save(data) {
    const subscriber = createSubscriber({ ...data, id: Date.now() })
    this.#items.push(subscriber)
    return subscriber
  }

  async toggle(id) {
    const sub = this.#items.find(s => s.id === id)
    if (!sub) return null
    sub.active = !sub.active
    return sub
  }

  async delete(id) {
    const idx = this.#items.findIndex(s => s.id === id)
    if (idx === -1) return false
    this.#items.splice(idx, 1)
    return true
  }

  async count() {
    return this.#items.length
  }

  async countActive() {
    return this.#items.filter(s => s.active).length
  }
}
