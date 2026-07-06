export class DeleteBootcamp {
  constructor(bootcampRepository) {
    this.bootcampRepository = bootcampRepository
  }

  async execute(id) {
    const deleted = await this.bootcampRepository.delete(id)
    if (!deleted) throw new Error('Bootcamp not found')
  }
}
