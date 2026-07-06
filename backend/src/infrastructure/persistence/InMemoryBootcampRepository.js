import { createBootcamp } from '../../domain/entities/Bootcamp.js'

const SEED = [
  { id: 1, title: 'Full Stack Web Development', type: 'Bootcamp', duration: '3 Bulan', level: 'Beginner – Intermediate', price: 2500000, status: 'active', enrollments: 42, start_date: '2024-02-01', end_date: '2024-05-01', createdAt: new Date('2024-01-10') },
  { id: 2, title: 'Mobile App Development', type: 'Bootcamp', duration: '3 Bulan', level: 'Beginner – Intermediate', price: 2800000, status: 'active', enrollments: 28, start_date: '2024-03-01', end_date: '2024-06-01', createdAt: new Date('2024-02-15') },
  { id: 3, title: 'Data Science & AI', type: 'Bootcamp', duration: '4 Bulan', level: 'Intermediate', price: 3200000, status: 'active', enrollments: 19, start_date: '2024-04-01', end_date: '2024-08-01', createdAt: new Date('2024-03-01') },
  { id: 4, title: 'UI/UX Design Fundamentals', type: 'Online Course', duration: '6 Minggu', level: 'Beginner', price: 499000, status: 'active', enrollments: 87, start_date: '2024-02-05', end_date: '2024-03-18', createdAt: new Date('2024-01-20') },
  { id: 5, title: 'Cloud Computing (AWS)', type: 'Online Course', duration: '8 Minggu', level: 'Beginner – Intermediate', price: 699000, status: 'draft', enrollments: 0, start_date: null, end_date: null, createdAt: new Date('2024-04-05') },
  { id: 6, title: 'Cybersecurity Essentials', type: 'Online Course', duration: '5 Minggu', level: 'Beginner', price: 599000, status: 'active', enrollments: 34, start_date: '2024-03-04', end_date: '2024-04-08', createdAt: new Date('2024-02-28') },
]

export class InMemoryBootcampRepository {
  #items = SEED.map(createBootcamp)
  #nextId = 7

  async findAll() {
    return [...this.#items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }

  async findActive() {
    return this.#items.filter(b => b.status === 'active')
  }

  async findById(id) {
    return this.#items.find(b => b.id === id) || null
  }

  async save(data) {
    const bootcamp = createBootcamp({ ...data, id: this.#nextId++ })
    this.#items.push(bootcamp)
    return bootcamp
  }

  async update(id, changes) {
    const idx = this.#items.findIndex(b => b.id === id)
    if (idx === -1) return null
    Object.assign(this.#items[idx], changes)
    return this.#items[idx]
  }

  async delete(id) {
    const idx = this.#items.findIndex(b => b.id === id)
    if (idx === -1) return false
    this.#items.splice(idx, 1)
    return true
  }

  async incrementEnrollments(id) {
    const bootcamp = this.#items.find(b => b.id === id)
    if (bootcamp) bootcamp.enrollments += 1
  }

  async countActive() {
    return this.#items.filter(b => b.status === 'active').length
  }

  async sumEnrollments() {
    return this.#items.reduce((sum, b) => sum + b.enrollments, 0)
  }
}
