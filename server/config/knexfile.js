// Update with your config settings.
// connect mysql db

module.exports = {

  client: 'mysql',
  connection: {
    host: '127.0.0.1',
    user: 'root',
    // 产线 4155
    // password: 'admin',
    // database: 'autoactivity'
    // 产线 6155
    // database: 'testautoactivity'

    // dev mode
    password: 'admin',
    database: 'testautoactivity'
  },
  // to make connections fast
  pool: { min: 0, max: 7 },
  migrations: {
    directory: '../migrations'
  }

};
