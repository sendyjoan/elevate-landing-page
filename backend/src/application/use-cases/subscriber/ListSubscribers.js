export class ListSubscribers {
  constructor(subscriberRepository) {
    this.subscriberRepository = subscriberRepository
  }

  async execute() {
    return this.subscriberRepository.findAll()
  }
}
