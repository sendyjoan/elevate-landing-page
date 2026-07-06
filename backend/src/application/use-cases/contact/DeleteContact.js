export class DeleteContact {
  constructor(contactRepository) {
    this.contactRepository = contactRepository
  }

  async execute(id) {
    const deleted = await this.contactRepository.delete(id)
    if (!deleted) throw new Error('Contact not found')
  }
}
