export class SubmitContact {
  constructor(contactRepository) {
    this.contactRepository = contactRepository
  }

  async execute({ name, email, phone, program, message }) {
    return this.contactRepository.save({ name, email, phone, program, message })
  }
}
