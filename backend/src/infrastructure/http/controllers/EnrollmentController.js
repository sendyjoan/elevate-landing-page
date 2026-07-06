export class EnrollmentController {
  constructor({ registerEnrollment, listEnrollments }) {
    this.registerEnrollment = registerEnrollment
    this.listEnrollments = listEnrollments
  }

  async register(req, res) {
    try {
      const { name, email, phone, bootcamp_id } = req.body
      const enrollment = await this.registerEnrollment.execute({ name, email, phone, bootcamp_id })
      res.status(201).json({ success: true, message: 'Pendaftaran berhasil dikirim.', enrollment })
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }

  async list(req, res) {
    const data = await this.listEnrollments.execute({ bootcamp_id: req.query.bootcamp_id })
    res.json(data)
  }
}
