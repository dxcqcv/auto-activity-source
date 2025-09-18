
exports.up = function(knex, Promise) {
  return knex.schema.table('projects', function(table) {
    table.string('name', 150).notNullable()
    table.timestamps(true, true)
    table.integer('type').notNullable()
  })
};

exports.down = function(knex, Promise) {
  return knex.schema.table('projects', function(table) {
    table.string('bg_img')
    table.dropColumn('name', 150)
    table.dropTimestamps(true, true)
    table.dropColumn('type')
  })
};
