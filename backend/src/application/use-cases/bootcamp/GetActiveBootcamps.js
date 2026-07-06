export class GetActiveBootcamps {
  constructor(bootcampRepository) {
    this.bootcampRepository = bootcampRepository
  }

  async execute() {
    return this.bootcampRepository.findActive()
  }
}
