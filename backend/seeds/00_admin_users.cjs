const bcrypt = require('bcryptjs')
require('dotenv').config()

/**
 * @param {import('knex').Knex} knex
 */
exports.seed = async function (knex) {
  await knex('admin_users').del()

  const username = process.env.ADMIN_USER || 'admin'
  const password = process.env.ADMIN_PASS || 'evaluate2024'
  const passwordHash = await bcrypt.hash(password, 12)

  await knex('admin_users').insert([
    {
      username,
      password_hash: passwordHash,
      role: 'superadmin',
      active: true,
    },
  ])

  console.log(`[Seed] Admin "${username}" berhasil dibuat.`)
}
