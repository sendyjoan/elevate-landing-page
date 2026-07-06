export class DeleteSubscriber {
  constructor(subscriberRepository) {
    this.subscriberRepository = subscriberRepository
  }

  async execute(id) {
    const deleted = await this.subscriberRepository.delete(id)
    if (!deleted) throw new Error('Subscriber not found')
  }
}
