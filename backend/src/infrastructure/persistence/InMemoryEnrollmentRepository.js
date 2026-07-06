import { createEnrollment } from '../../domain/entities/Enrollment.js'

export class InMemoryEnrollmentRepository {
  #items = []

  async findAll({ bootcamp_id } = {}) {
    let list = this.#items
    if (bootcamp_id) list = list.filter(e => e.bootcamp_id === bootcamp_id)
    return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  async save(data) {
    const enrollment = createEnrollment({ ...data, id: Date.now() })
    this.#items.push(enrollment)
    return enrollment
  }

  async count() {
    return this.#items.length
  }
}
