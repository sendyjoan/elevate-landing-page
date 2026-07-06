export class KnexAdminUserRepository {
  constructor(db) {
    this.db = db
  }

  async findByUsername(username) {
    return this.db('admin_users').where({ username, active: true }).first()
  }

  async findById(id) {
    return this.db('admin_users').where({ id }).first()
  }

  async findAll() {
    return this.db('admin_users')
      .select('id', 'username', 'role', 'active', 'last_login_at', 'created_at')
      .orderBy('created_at', 'asc')
  }

  async create({ username, password_hash, role }) {
    const [id] = await this.db('admin_users').insert({ username, password_hash, role, active: true })
    return this.db('admin_users').select('id', 'username', 'role', 'active', 'created_at').where({ id }).first()
  }

  async updateLastLogin(id) {
    return this.db('admin_users').where({ id }).update({ last_login_at: new Date() })
  }

  async updatePassword(id, password_hash) {
    return this.db('admin_users').where({ id }).update({ password_hash, updated_at: new Date() })
  }

  async toggleActive(id) {
    const user = await this.db('admin_users').where({ id }).first()
    if (!user) return null
    await this.db('admin_users').where({ id }).update({ active: !user.active, updated_at: new Date() })
    return { ...user, active: !user.active }
  }

  async delete(id) {
    return this.db('admin_users').where({ id }).del()
  }
}
