const Model = require('objection').Model

class Users extends Model {
  // Table name is the only required property.
  static get tableName () {
    return 'users'
  }
}

const u = new Users()

const getUserById = async id => {
  try {
    const userInfo = await Users.query().findById(id)
    // const userInfo = await u.query().findById(id)
    return userInfo
  } catch (error) {
    console.log(error)
    return error
  }
}

const getUserByName = async name => {
  try {
    const userInfo = await Users
    // const userInfo = await u
      .query()
      .findOne({
        username: name
      })
    return userInfo
  } catch (error) {
    console.log(error)
    return error
  }
}

const setTokenById = async (id, token) => {
    try {
        const result = Users
        // const result = u
            .query()
            .update({token})
            .where('id', id)
        return result
    } catch(error) {
        return error
    }
}
const findToken = async (token) => {
    try {
        const result = Users
        // const result = u
            .query()
            .select()
            .where('token', token)
        return result
    } catch(error) {
        return error
    }
}
module.exports = {
  getUserById,
  getUserByName,
  setTokenById,
  findToken
}
