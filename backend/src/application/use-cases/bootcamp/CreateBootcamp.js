export class CreateBootcamp {
  constructor(bootcampRepository) {
    this.bootcampRepository = bootcampRepository
  }

  async execute({ title, type, duration, level, price, status, description, start_date, end_date }) {
    return this.bootcampRepository.save({ title, type, duration, level, price, status, description, start_date, end_date })
  }
}
