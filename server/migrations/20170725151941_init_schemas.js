
exports.up = function (knex, Promise) {
  return knex.schema
    .createTable('users', function (table) {
      table.increments('id').primary().notNullable()
      table.string('username', 50).notNullable()
      table.string('password', 32).notNullable()
    })
}

exports.down = function (knex, Promise) {
  return knex.schema
    .dropTableIfExists('users')
}
