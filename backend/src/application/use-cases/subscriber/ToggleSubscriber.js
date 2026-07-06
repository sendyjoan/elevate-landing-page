export class ToggleSubscriber {
  constructor(subscriberRepository) {
    this.subscriberRepository = subscriberRepository
  }

  async execute(id) {
    const sub = await this.subscriberRepository.toggle(id)
    if (!sub) throw new Error('Subscriber not found')
    return sub
  }
}
