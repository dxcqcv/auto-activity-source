const users = require('../models/users')
const jwt = require('jsonwebtoken')

global.userTokenObj = {};

const getUserInfo = async ctx => {
  try {
    const id = ctx.params.id
    const result = await users.getUserById(id)
    ctx.body = result
  } catch (error) {
    console.log(error)
    ctx.body = `error is ${error} when get user info`
  }
}

const postUserAuth = async ctx => {
  try {
    const data = ctx.request.body // post data from request.body
    const userInfo = await users.getUserByName(data.name)

    if (userInfo != null) {
      if (userInfo.password != data.password) {
        ctx.body = {
          success: false,
          code: 2,
          info: '密码错误！'
        }
      } else {
        const userToken = {
          name: userInfo.username,
          id: userInfo.id
        }
        const secret = 'autoactivity'
        const token = jwt.sign(userToken, secret)
        global.userTokenObj[token] = userInfo.id
        const rs = await users.setTokenById(userInfo.id, token)

        ctx.body = {
          success: true,
          code: 0,
          info: '登陆成功！',
          token
        }
      }
    } else {
      ctx.body = {
        success: false,
        code: 1,
        info: '用户不存在！'
      }
    }
  } catch (error) {
    console.log(error)  
    ctx.body = `error is ${error} when post user auth`
  }
}

module.exports = {
  getUserInfo,
  postUserAuth,
}
