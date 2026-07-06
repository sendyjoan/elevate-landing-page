export class UpdateBootcamp {
  constructor(bootcampRepository) {
    this.bootcampRepository = bootcampRepository
  }

  async execute(id, { title, type, duration, level, price, status, description, start_date, end_date }) {
    const existing = await this.bootcampRepository.findById(id)
    if (!existing) throw new Error('Bootcamp not found')
    return this.bootcampRepository.update(id, { title, type, duration, level, price: Number(price), status, description, start_date: start_date || null, end_date: end_date || null })
  }
}
