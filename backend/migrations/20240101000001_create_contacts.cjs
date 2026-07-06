/**
 * @param {import('knex').Knex} knex
 */
exports.up = function (knex) {
  return knex.schema.createTable('contacts', (t) => {
    t.bigIncrements('id').primary()
    t.string('name', 100).notNullable()
    t.string('email', 255).notNullable()
    t.string('phone', 50).defaultTo('')
    t.string('program', 100).defaultTo('')
    t.text('message').notNullable()
    t.boolean('read').notNullable().defaultTo(false)
    t.datetime('created_at').notNullable().defaultTo(knex.fn.now())
  })
}

/**
 * @param {import('knex').Knex} knex
 */
exports.down = function (knex) {
  return knex.schema.dropTableIfExists('contacts')
}
