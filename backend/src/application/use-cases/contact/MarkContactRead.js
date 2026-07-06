export class MarkContactRead {
  constructor(contactRepository) {
    this.contactRepository = contactRepository
  }

  async execute(id) {
    const contact = await this.contactRepository.markRead(id)
    if (!contact) throw new Error('Contact not found')
    return contact
  }
}
