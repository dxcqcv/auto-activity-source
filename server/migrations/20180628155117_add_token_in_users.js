
exports.up = function(knex, Promise) {
    return knex.schema.table('users', function(table) {
        table.string('token', 512)
      })
};

exports.down = function(knex, Promise) {
    return knex.schema.table('users', function(table) {
        table.dropColumn('token', 512)
      })
    
};
