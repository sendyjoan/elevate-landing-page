export class ContactController {
  constructor({ submitContact, listContacts, markContactRead, deleteContact }) {
    this.submitContact = submitContact
    this.listContacts = listContacts
    this.markContactRead = markContactRead
    this.deleteContact = deleteContact
  }

  async submit(req, res) {
    try {
      const { name, email, phone, program, message } = req.body
      await this.submitContact.execute({ name, email, phone, program, message })
      res.status(201).json({ success: true, message: 'Pesan berhasil dikirim.' })
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }

  async list(req, res) {
    const data = await this.listContacts.execute()
    res.json(data)
  }

  async markRead(req, res) {
    try {
      const contact = await this.markContactRead.execute(Number(req.params.id))
      res.json(contact)
    } catch (err) {
      res.status(404).json({ error: err.message })
    }
  }

  async remove(req, res) {
    try {
      await this.deleteContact.execute(Number(req.params.id))
      res.json({ success: true })
    } catch (err) {
      res.status(404).json({ error: err.message })
    }
  }
}
