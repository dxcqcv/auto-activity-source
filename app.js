const Koa = require('koa')
const app = new Koa()
const router = require('koa-router')()
const bodyParser = require('koa-bodyparser')
const logger = require('koa-logger')
// const port = 4155
const port = 6155
const auth = require('./server/routes/auth')
const api = require('./server/routes/api')
const users = require('./server/models/users')
const path = require('path')
const serve = require('koa-static')
const mount = require('koa-mount')
const historyApiFallback = require('koa2-history-api-fallback')


// handle database
const objection = require('objection')
const Model = objection.Model
const Knex = require('knex')
const knexConfig = require('./server/config/knexfile')

// Initialize knex
const knex = Knex(knexConfig)

// Bind all Models to a knex instance
Model.knex(knex)

app.use(bodyParser())
app.use(logger())

app.use(async (ctx, next) => {
  let start = new Date()
  await next()
  let ms = new Date() - start
  console.log('%s %s - %s', ctx.method, ctx.url, ms)
})

app.on('error', (err, ctx) => {
  console.log('server error', err)
})


// api for operate
router.use('/api', api.routes())
// auth for login
router.use('/auth', async (ctx, next) => {
    let urlReg = /auth\/user$/
    if(urlReg.test(ctx.url)) {
        await next()
    } else {
        const { token } = ctx.request.body
        if(global.userTokenObj[token] === undefined) {
            const rs = await users.findToken(token)
            if(rs.length > 0) {
                global.userTokenObj[token] = 1
                await next()
            } else {
                ctx.body = {
                    code: 1001,
                    msg: "未登录"
                }
            }
        } else {
            await next()
        }
    }
})

router.use('/auth', auth.routes())
app.use(router.routes())

// avoid refesh 404
app.use(historyApiFallback())
// koa static
app.use(mount('/static', serve(path.resolve('static'))))

app.use(serve(path.resolve('dist')))

module.exports = app.listen(port, () => {
  console.log(`Koa is listening in ${port}`)
})

// module.exports = app
