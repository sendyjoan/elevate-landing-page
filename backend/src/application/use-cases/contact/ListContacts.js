export class ListContacts {
  constructor(contactRepository) {
    this.contactRepository = contactRepository
  }

  async execute() {
    return this.contactRepository.findAll()
  }
}
