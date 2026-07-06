export class AddSubscriber {
  constructor(subscriberRepository) {
    this.subscriberRepository = subscriberRepository
  }

  async execute({ email }) {
    const existing = await this.subscriberRepository.findByEmail(email)
    if (existing) throw Object.assign(new Error('Email sudah terdaftar.'), { code: 'DUPLICATE' })
    return this.subscriberRepository.save({ email })
  }
}
