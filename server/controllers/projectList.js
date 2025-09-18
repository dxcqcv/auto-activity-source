const {  getCreatedTime  ,fetchProjectsId, fetchAllProjects, insertProject, getPassword} = require('../models/projectList')
const copy = require('recursive-copy')

const getProjectsId = async ctx => {
  try {
    const {limit} = ctx.params
    const result = await fetchProjectsId({limit})
    ctx.body = result
  }
  catch (error) {
    console.log(error)
    ctx.throw(500, `The error is ${error} when get projects id`)
  }
}

const getAllProjects = async ctx => {
  try {
    const {limit, start, isCount} = ctx.params
    const result = await fetchAllProjects({limit, start, isCount})

    ctx.body = result
  }
  catch (error) {
    console.log(error)
    ctx.throw(500, `The error is ${error} when get all projects`)
  }
}

const checkPassword = async ctx => {
  try {
    const {DBid, password} = ctx.request.body
    const {password: result} = await getPassword(DBid)
    if (result == password) {
      ctx.body = {
        success: true,
        code: 0,
        info: '密码正确'
      }
    }
    else {
      ctx.body = {
        success: false,
        code: 1,
        info: '密码错误'
      }
    }
  }
  catch (error) {
    console.log(error)
    ctx.throw(500, `The error is ${error} when check password`)
  }
}

const postCreateProject = async ctx => {
  try {
    let dest, src
    const {name, type, password} = ctx.request.body // post data from request.body

    const result = await insertProject(name, type, password)
    const { id } = result

    const {created_at: projectCreatedTime } = await getCreatedTime(id)
    const projectCreatedTimeCat = time2cat(projectCreatedTime)
    result.pid = projectCreatedTimeCat

    const options = {
      dot: true,
      filter(f) {
        // if(f.indexOf('node_modules') === -1 && f.indexOf('package.json') === -1) return f
        if(f.indexOf('node_modules') === -1 ) return f
      }
    }
    // 新增添加模板路径处
    switch (type) {
      case 0:
        src = './templates/lotteryNine'
        // dest = `./static/projects/lotteryNine-home/list/lotteryNine-${id}`
        dest = `./static/projects/lotteryNine-home/list/lotteryNine-${projectCreatedTimeCat}`

        break
      case 1:
        src = './templates/register'
        dest = `./static/projects/register-home/list/register-${projectCreatedTimeCat}`
        break
      case 2:
        src = './templates/getPrize'
        dest = `./static/projects/getPrize-home/list/getPrize-${projectCreatedTimeCat}`
        break
      case 3:
        src = './templates/pureOTP'
        dest = `./static/projects/pureOTP-home/list/pureOTP-${projectCreatedTimeCat}`
        break
      case 4:
        src = './templates/lego'
        dest = `./static/projects/lego-home/list/lego-${projectCreatedTimeCat}`
        break
      case 66:
        src = './templates/demos'
        // dest = `./static/projects/demos-home/list/demos-${id}`
        dest = `./static/projects/demos-home/list/demos-${projectCreatedTimeCat}`
        break
    }
    const a = await copy(src, dest, options)
    // const a = await copy(src, dest)
    console.info('Copy done when creating')

    // response {name, type, id}
    ctx.body = result
  }
  catch (error) {
    console.log(error)
    ctx.throw(500, `error is ${error} when post create project`)
  }
}

module.exports = {
  getProjectsId,
  getAllProjects,
  postCreateProject,
  checkPassword
}

function time2cat(time) {
  const projectCreatedTimeDate = new Date(time)
  const projectCreatedTimeCat = projectCreatedTimeDate.getTime()
  return projectCreatedTimeCat
}
