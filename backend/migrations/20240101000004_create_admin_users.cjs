/**
 * @param {import('knex').Knex} knex
 */
exports.up = function (knex) {
  return knex.schema.createTable('admin_users', (t) => {
    t.increments('id').primary()
    t.string('username', 50).notNullable().unique()
    t.string('password_hash', 255).notNullable()
    t.enu('role', ['superadmin', 'admin', 'editor']).notNullable().defaultTo('admin')
    t.boolean('active').notNullable().defaultTo(true)
    t.datetime('last_login_at').nullable()
    t.datetime('created_at').notNullable().defaultTo(knex.fn.now())
    t.datetime('updated_at').notNullable().defaultTo(knex.fn.now())
  })
}

/**
 * @param {import('knex').Knex} knex
 */
exports.down = function (knex) {
  return knex.schema.dropTableIfExists('admin_users')
}
