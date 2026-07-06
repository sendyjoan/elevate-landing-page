export class RegisterEnrollment {
  constructor(enrollmentRepository, bootcampRepository) {
    this.enrollmentRepository = enrollmentRepository
    this.bootcampRepository = bootcampRepository
  }

  async execute({ name, email, phone, bootcamp_id }) {
    const bootcamp = await this.bootcampRepository.findById(Number(bootcamp_id))
    if (!bootcamp || bootcamp.status !== 'active') throw new Error('Program tidak ditemukan atau tidak aktif.')

    const enrollment = await this.enrollmentRepository.save({ name, email, phone, bootcamp_id: bootcamp.id, bootcamp_title: bootcamp.title })
    await this.bootcampRepository.incrementEnrollments(bootcamp.id)
    return enrollment
  }
}
