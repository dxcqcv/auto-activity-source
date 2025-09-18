
exports.up = function(knex, Promise) {
  return knex.schema.table('projects', function(table) {
    table.string('password', 32)
  })
};

exports.down = function(knex, Promise) {
  return knex.schema.table('projects', function(table) {
    table.dropColumn('password', 32)
  })
};
