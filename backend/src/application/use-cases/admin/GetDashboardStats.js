export class GetDashboardStats {
  constructor(bootcampRepository, contactRepository, subscriberRepository) {
    this.bootcampRepository = bootcampRepository
    this.contactRepository = contactRepository
    this.subscriberRepository = subscriberRepository
  }

  async execute() {
    const [allBootcamps, activeBootcamps, totalEnrollments, totalContacts, unreadContacts, totalSubscribers, activeSubscribers] = await Promise.all([
      this.bootcampRepository.findAll(),
      this.bootcampRepository.countActive(),
      this.bootcampRepository.sumEnrollments(),
      this.contactRepository.count(),
      this.contactRepository.countUnread(),
      this.subscriberRepository.count(),
      this.subscriberRepository.countActive(),
    ])

    return {
      totalBootcamps: allBootcamps.length,
      activeBootcamps,
      totalEnrollments,
      totalContacts,
      unreadContacts,
      totalSubscribers,
      activeSubscribers,
    }
  }
}
