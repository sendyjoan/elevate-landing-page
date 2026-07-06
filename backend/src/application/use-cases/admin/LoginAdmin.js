import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export class LoginAdmin {
  constructor(adminUserRepository, jwtSecret) {
    this.adminUserRepository = adminUserRepository
    this.jwtSecret = jwtSecret
  }

  async execute({ username, password }) {
    const admin = await this.adminUserRepository.findByUsername(username)
    if (!admin) throw Object.assign(new Error('Kredensial tidak valid.'), { code: 'INVALID_CREDENTIALS' })

    const valid = await bcrypt.compare(password, admin.password_hash)
    if (!valid) throw Object.assign(new Error('Kredensial tidak valid.'), { code: 'INVALID_CREDENTIALS' })

    await this.adminUserRepository.updateLastLogin(admin.id)

    const token = jwt.sign({ id: admin.id, username: admin.username, role: admin.role }, this.jwtSecret, { expiresIn: '8h' })
    return { token, expiresIn: 28800 }
  }
}
