export class ListBootcamps {
  constructor(bootcampRepository) {
    this.bootcampRepository = bootcampRepository
  }

  async execute() {
    return this.bootcampRepository.findAll()
  }
}
