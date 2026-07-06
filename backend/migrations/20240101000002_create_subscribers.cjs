/**
 * @param {import('knex').Knex} knex
 */
exports.up = function (knex) {
  return knex.schema.createTable('subscribers', (t) => {
    t.bigIncrements('id').primary()
    t.string('email', 255).notNullable().unique()
    t.boolean('active').notNullable().defaultTo(true)
    t.datetime('subscribed_at').notNullable().defaultTo(knex.fn.now())
  })
}

/**
 * @param {import('knex').Knex} knex
 */
exports.down = function (knex) {
  return knex.schema.dropTableIfExists('subscribers')
}
