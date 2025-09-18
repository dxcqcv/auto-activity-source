

exports.up = function(knex, Promise) {
  return knex.schema.table('attributes', function(table) {
    table.text('value').notNullable().alter()
  })
};

exports.down = function(knex, Promise) {
    return knex.schema.table('attributes', function(table) {
      table.dropColumn('value')
    })
};