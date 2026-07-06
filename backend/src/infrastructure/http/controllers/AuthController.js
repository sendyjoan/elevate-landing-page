import bcrypt from 'bcryptjs'

export class AuthController {
  constructor({ loginAdmin, adminUserRepository, getDashboardStats }) {
    this.loginAdmin = loginAdmin
    this.adminUserRepository = adminUserRepository
    this.getDashboardStats = getDashboardStats
  }

  async login(req, res) {
    const { username, password } = req.body
    if (!username || !password) return res.status(400).json({ error: 'Username dan password wajib diisi.' })
    try {
      const result = await this.loginAdmin.execute({ username, password })
      res.json(result)
    } catch (err) {
      res.status(401).json({ error: err.message })
    }
  }

  async getStats(req, res) {
    const stats = await this.getDashboardStats.execute()
    res.json(stats)
  }

  async listUsers(req, res) {
    const users = await this.adminUserRepository.findAll()
    res.json(users)
  }

  async createUser(req, res) {
    try {
      const { username, password, role } = req.body
      const existing = await this.adminUserRepository.findByUsername(username)
      if (existing) return res.status(409).json({ error: 'Username sudah digunakan.' })
      const password_hash = await bcrypt.hash(password, 12)
      const user = await this.adminUserRepository.create({ username, password_hash, role })
      res.status(201).json(user)
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }

  async toggleUser(req, res) {
    try {
      const user = await this.adminUserRepository.findById(req.params.id)
      if (!user) return res.status(404).json({ error: 'Not found' })
      if (user.id === req.admin.id) return res.status(400).json({ error: 'Tidak bisa menonaktifkan akun sendiri.' })
      const updated = await this.adminUserRepository.toggleActive(req.params.id)
      res.json(updated)
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }

  async changePassword(req, res) {
    try {
      const user = await this.adminUserRepository.findById(req.params.id)
      if (!user) return res.status(404).json({ error: 'Not found' })
      const password_hash = await bcrypt.hash(req.body.password, 12)
      await this.adminUserRepository.updatePassword(req.params.id, password_hash)
      res.json({ success: true })
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }

  async deleteUser(req, res) {
    try {
      const user = await this.adminUserRepository.findById(req.params.id)
      if (!user) return res.status(404).json({ error: 'Not found' })
      if (user.id === req.admin.id) return res.status(400).json({ error: 'Tidak bisa menghapus akun sendiri.' })
      await this.adminUserRepository.delete(req.params.id)
      res.json({ success: true })
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }
}
