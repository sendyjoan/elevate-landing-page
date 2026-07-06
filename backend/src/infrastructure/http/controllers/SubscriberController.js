export class SubscriberController {
  constructor({ addSubscriber, listSubscribers, toggleSubscriber, deleteSubscriber }) {
    this.addSubscriber = addSubscriber
    this.listSubscribers = listSubscribers
    this.toggleSubscriber = toggleSubscriber
    this.deleteSubscriber = deleteSubscriber
  }

  async subscribe(req, res) {
    try {
      await this.addSubscriber.execute({ email: req.body.email })
      res.status(201).json({ success: true, message: 'Berhasil berlangganan newsletter.' })
    } catch (err) {
      const status = err.code === 'DUPLICATE' ? 409 : 400
      res.status(status).json({ message: err.message })
    }
  }

  async list(req, res) {
    const data = await this.listSubscribers.execute()
    res.json(data)
  }

  async toggle(req, res) {
    try {
      const sub = await this.toggleSubscriber.execute(Number(req.params.id))
      res.json(sub)
    } catch (err) {
      res.status(404).json({ error: err.message })
    }
  }

  async remove(req, res) {
    try {
      await this.deleteSubscriber.execute(Number(req.params.id))
      res.json({ success: true })
    } catch (err) {
      res.status(404).json({ error: err.message })
    }
  }
}
