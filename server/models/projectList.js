
const Model = require('objection').Model

class Projects extends Model {
  // Table name is the only required property.
  static get tableName () {
    return 'projects'
  }
}

const fetchProjectsId = async ({limit}) => {
  try {
    const results = await Projects
      .query()
      .select('id')
      .orderBy('id', 'desc')
      .limit(limit)
    return results
  }
  catch (error) {
    console.log(error)
    return error
  }
}

const fetchAllProjects = async ({limit, start, isCount}) => {
  try {
    // isCount is start
    if (isCount === '1') {
      const queryFirstProjects = Projects.query().orderBy('id', 'desc').limit(limit)
      const queryCount = Projects.query().count('id')
      const allQueries = [queryFirstProjects]
      allQueries.push(queryCount)
      const results = await Promise.all(allQueries)
      return results
    }
    else {
      const results = []
      const data = await Projects.query().orderBy('id', 'desc').limit(limit).where('id', '<', start)
      results.push(data)
      return results
    }
  }
  catch (error) {
    console.log(error)
    return error
  }
}

const insertProject = async (name, type, password) => {
  try {
    const result = await Projects
      .query()
      .insert({name, type, password})
    return result
  }
  catch (error) {
    console.log(error)
    return error
  }
}

const getPassword = async (id) => {
  try {
    const result = await Projects
      .query()
      .select('password')
      .findOne({
        id
      })
    return result
  }
  catch (error) {
    console.log(error)
    return error
  }
}

const getCreatedTime = async (id) => {
  try {
    const result = await Projects
      .query()
      .select('created_at')
      .findOne({
        id
      })
    return result
  }
  catch (error) {
    console.log(error)
    return error
  }
}

module.exports = {
  fetchProjectsId,
  fetchAllProjects,
  insertProject,
  getPassword,
  getCreatedTime 
}
