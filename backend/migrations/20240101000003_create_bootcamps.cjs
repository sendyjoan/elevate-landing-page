/**
 * @param {import('knex').Knex} knex
 */
exports.up = function (knex) {
  return knex.schema.createTable('bootcamps', (t) => {
    t.increments('id').primary()
    t.string('title', 200).notNullable()
    t.enu('type', ['Bootcamp', 'Online Course']).notNullable()
    t.string('duration', 50).defaultTo('')
    t.string('level', 100).defaultTo('')
    t.decimal('price', 12, 2).notNullable().defaultTo(0)
    t.enu('status', ['active', 'draft']).notNullable().defaultTo('draft')
    t.text('description').defaultTo('')
    t.integer('enrollments').unsigned().notNullable().defaultTo(0)
    t.datetime('created_at').notNullable().defaultTo(knex.fn.now())
  })
}

/**
 * @param {import('knex').Knex} knex
 */
exports.down = function (knex) {
  return knex.schema.dropTableIfExists('bootcamps')
}
