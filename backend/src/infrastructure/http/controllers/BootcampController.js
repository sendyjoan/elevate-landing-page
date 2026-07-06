export class BootcampController {
  constructor({ getActiveBootcamps, listBootcamps, createBootcamp, updateBootcamp, deleteBootcamp }) {
    this.getActiveBootcamps = getActiveBootcamps
    this.listBootcamps = listBootcamps
    this.createBootcamp = createBootcamp
    this.updateBootcamp = updateBootcamp
    this.deleteBootcamp = deleteBootcamp
  }

  async getActive(req, res) {
    const data = await this.getActiveBootcamps.execute()
    res.json(data)
  }

  async list(req, res) {
    const data = await this.listBootcamps.execute()
    res.json(data)
  }

  async create(req, res) {
    try {
      const bootcamp = await this.createBootcamp.execute(req.body)
      res.status(201).json(bootcamp)
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }

  async update(req, res) {
    try {
      const bootcamp = await this.updateBootcamp.execute(Number(req.params.id), req.body)
      res.json(bootcamp)
    } catch (err) {
      res.status(404).json({ error: err.message })
    }
  }

  async remove(req, res) {
    try {
      await this.deleteBootcamp.execute(Number(req.params.id))
      res.json({ success: true })
    } catch (err) {
      res.status(404).json({ error: err.message })
    }
  }
}
