export class ListEnrollments {
  constructor(enrollmentRepository) {
    this.enrollmentRepository = enrollmentRepository
  }

  async execute({ bootcamp_id } = {}) {
    return this.enrollmentRepository.findAll({ bootcamp_id: bootcamp_id ? Number(bootcamp_id) : undefined })
  }
}
