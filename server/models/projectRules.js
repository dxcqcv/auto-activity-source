const Model = require('objection').Model

class Rules extends Model {
  // Table name is the only required property.
  static get tableName () {
    return 'rules'
  }
}

const insertRules = async (pid, position, value) => {
  try {
    const result = await Rules 
      .query()
      .insert({pid, position, value})
    return result
  } catch (error) {
    console.log(error)
    return error
  }
}

const checkRulesExist = async (pid, rulesId) => {
  try {
    const result = await Rules 
      .query()
      .findOne({
        pid,
        position: rulesId 
      }) 
    return result 
  } catch (error) {
    console.log(error)
    return error
  }
}

const updateRules = async (pid, position, updateValue) => {
  try {
    const result = await Rules 
      .query()
      .patch({
        value: updateValue
      }) 
      .where({ pid, position })
    return result 
  } catch (error) {
    console.log(error)
    return error
  }
}

const fetchRulesByPid = async ({pid}) => {
  try {
    const result = await Rules 
      .query() 
      .where({pid}) 
    return result 
  } catch (error) {
    console.log(error) 
    return error
  }
}

module.exports = {
  insertRules,
  checkRulesExist,
  updateRules,
  fetchRulesByPid,
}