import { createContact } from '../../domain/entities/Contact.js'

export class InMemoryContactRepository {
  #items = []

  async findAll() {
    return [...this.#items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  async findById(id) {
    return this.#items.find(c => c.id === id) || null
  }

  async save(data) {
    const contact = createContact({ ...data, id: Date.now() })
    this.#items.push(contact)
    return contact
  }

  async markRead(id) {
    const contact = this.#items.find(c => c.id === id)
    if (!contact) return null
    contact.read = true
    return contact
  }

  async delete(id) {
    const idx = this.#items.findIndex(c => c.id === id)
    if (idx === -1) return false
    this.#items.splice(idx, 1)
    return true
  }

  async count() {
    return this.#items.length
  }

  async countUnread() {
    return this.#items.filter(c => !c.read).length
  }
}
