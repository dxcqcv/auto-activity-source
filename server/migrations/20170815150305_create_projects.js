
exports.up = function (knex, Promise) {
  return knex.schema
    .createTable('projects', function (table) {
      table.increments('id').primary().notNullable()
    })
}

exports.down = function (knex, Promise) {
  return knex.schema
    .dropTableIfExists('projects')
}