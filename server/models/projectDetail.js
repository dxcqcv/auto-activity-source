
const Model = require('objection').Model

class Attributes extends Model {
  // Table name is the only required property.
  static get tableName () {
    return 'attributes'
  }
}

const insertAttributes = async (pid, position, value) => {
  try {
    const result = await Attributes
      .query()
      .insert({pid, position, value})
    return result
  }
 catch (error) {
    console.log(error)
    return error
  }
}

const checkAttributesExist = async (pid, attrId) => {
  try {
    const attributes = await Attributes
      .query()
      .findOne({
        pid,
        position: attrId
      })
    return attributes
  }
 catch (error) {
    console.log(error)
    return error
  }
}

const updateAttributes = async (pid, position, updateValue) => {
  try {
    const attributes = await Attributes
      .query()
      .patch({
        value: updateValue
      })
      .where({ pid, position })
    return attributes
  }
 catch (error) {
    console.log(error)
    return error
  }
}

const fetchAttributesByPid = async ({pid}) => {
  try {
    const attributes = await Attributes
      .query()
      .where({pid})
    return attributes
  }
 catch (error) {
    console.log(error)
    return error
  }
}

module.exports = {
  insertAttributes,
  checkAttributesExist,
  updateAttributes,
  fetchAttributesByPid
}
