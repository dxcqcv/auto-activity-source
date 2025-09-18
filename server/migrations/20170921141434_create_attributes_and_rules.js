

exports.up = function(knex, Promise) {
  return knex.schema
    .createTable('attributes', function (table) {
      table.increments('id').primary().notNullable()
      table.integer('pid').unsigned().notNullable()
      table.string('position').notNullable()
      table.string('value').notNullable()
      table.foreign('pid').references('id').inTable('projects').onDelete('CASCADE').onUpdate('RESTRICT')
    })
    .createTable('rules', function (table) {
      table.increments('id').primary().notNullable()
      table.integer('pid').unsigned().notNullable()
      table.string('position').notNullable()
      table.text('value').notNullable()
      table.foreign('pid').references('id').inTable('projects').onDelete('CASCADE').onUpdate('RESTRICT')
    })
};

exports.down = function(knex, Promise) {
  return knex.schema
    .dropTableIfExists('attributes')
    .dropTableIfExists('rules')
};

