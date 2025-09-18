const fs = require('fs')
const util = require('util')
const path = require('path')
const archiver = require('archiver')
const parse = require('await-busboy')
const copy = require('recursive-copy')
const rm = require('rimraf')
const {
  insertAttributes,
  checkAttributesExist,
  updateAttributes,
  fetchAttributesByPid
} = require('../models/projectDetail')
const {
  getCreatedTime
} = require('../models/projectList')
const {
  insertRules,
  checkRulesExist,
  updateRules,
  fetchRulesByPid
} = require('../models/projectRules')
const rename = util.promisify(fs.rename)
const mkdir = util.promisify(fs.mkdir)
const replaceStream = require('replacestream')
const _ = require('lodash')
const buildCode = require('../helper/buildCode')

const getAttributes = async ctx => {
  try {
    const {pid} = ctx.params
    // console.log("check get attributes")
    // console.log(pid)
    const result = await fetchAttributesByPid({pid})
    ctx.body = result
  }
  catch (error) {
    console.log(error)
    ctx.throw(500, `The error is ${error} when get attributes`)
  }
}

const getRules = async ctx => {
  try {
    const {pid} = ctx.params
    const result = await fetchRulesByPid({pid})
    ctx.body = result
  }
  catch (error) {
    console.log(error)
    ctx.throw(500, `The error is ${error} when get rules`)
  }
}
const postUploadImg = async (ctx, next) => {
  // the body isn't multipart, we can't parse it
  if (!ctx.request.is('multipart/*')) return await next
  let timecat, filename, fileExtname
  const uploadDir = './uploads/'

  const parts = parse(ctx, {
    autoFields: true,
    checkFile (fieldname, file, filename) {
      fileExtname = path.extname(filename)
      if (!fileExtname.match(/.(jpg|jpeg|png)/)) {
        const err = new Error('invalid jpg image')
        err.status = 400
        return err
      }
    }
  })

  try {
    let part
    while ((part = await parts)) {
      timecat = `-${Date.now()}.`
      // add timecat to img
      const partFilename = part.filename.split('.')
      filename = [...partFilename
        .slice(0, 1),
        timecat,
        ...partFilename
        .slice(1, 2)
      ].join('')
      // check dir exist
      const isUploadDirExist = fs.existsSync(uploadDir)
      if (!isUploadDirExist) await mkdir(uploadDir)

      await promiseUploadFileWrite({part, file: `${uploadDir}${filename}`})
      // part.pipe(fs.createWriteStream(`${uploadDir}${filename}`))
    }

    console.log('written img')

    // get post data
    /**
     * parts.fields like
     * [ [ 'imgPath', 'lotteryNine-8', false, false ],
  [ 'imgId', '#wrap_src', false, false ] ]
     */
    const {imgPath: projectName, imgId, DBid, isConfig, replaceIndex, oldImgList} = parts.fields.reduce((obj, key) => {
      // 0 is a key name, 1 is a value
      obj[key[0]] = key[1]
      return obj
    }, {})

    // console.log("check DBid")
    // console.log(DBid)

    // save old filename
    const oldFilename = filename
    const noSignImgId = (imgId.indexOf('#') === 0) ? imgId.substr(1) : imgId
    // change filename start at imgId
    filename = [noSignImgId, ...filename.split('-').slice(1, 2)].join('-')


    fs.renameSync(`${uploadDir}${oldFilename}`, `${uploadDir}${filename}`)
    // pid is end with path
    // const pid = projectName.split('-')[1]
    const [doorplate,pid ] = projectName.split('-')

    // const result = await fetchAttributesByPid({pid})
    const result = await fetchAttributesByPid({pid: DBid})
    // console.log("database result")
    // console.log(result )
    // console.log("oldImgList ")
    // console.log(oldImgList )

    let multiFilename
    // oldImgList from client
    if(oldImgList == "") {
      multiFilename = [`${filename}`]
    }
    else if(replaceIndex <= oldImgList.split(",").length -1) {
      multiFilename = oldImgList.split(",").map((v,i) => {
        if(i == replaceIndex) return filename
        else return v
      })
    }
    else multiFilename = [ ...oldImgList.split(","), `${filename}`]

    result.map(({position, value})=> {
      if(position == imgId) {
        const valueArr = value.split(",")
        // add
        if(replaceIndex > valueArr.length -1 ) multiFilename = [...oldImgList.split(",") ,filename ]
        // replace
        else multiFilename = valueArr.map((v, i) => {
          if(i == replaceIndex) return filename
          else return v
        })
      }
    })

    // // old img from filename
    const copyTo = `./static/projects/${doorplate}-home/list/${projectName}/app/dist/img/`
    const copySrcTo = `./static/projects/${doorplate}-home/list/${projectName}/app/src/img/`
    const previewImgPath = `${copyTo.substr(1)}${filename}`

    const imgCopyOptions = {
      overwrite: true,
      expand: true,
      filter (file) {
        return file === filename
      }
    }
    // copy to right place
    const copyDone = await copy(uploadDir, copyTo, imgCopyOptions)
    const copySrcDone = await copy(uploadDir, copySrcTo, imgCopyOptions)
    console.log('copy image done!!')
    // del img from ./upload
    const [{src}] = copyDone
    rm.sync(`./${src}`)

    // console.log("check multiFilename ")
    // console.log(multiFilename)
    // console.log(multiFilename.toString())

    if(isConfig === "on") ctx.body = multiFilename.toString()
    else ctx.body = previewImgPath
  }
  catch (err) {
    return ctx.throw(err)
  }
}

const postDownloadProject = async ctx => {
  try {
    // let resultDB
    const {path: destPath ,DBid , substituteData, serverMatch, serverReplace, replaceFiles} = ctx.request.body // post data from request.body

    // fn from local page
    const serverMatchFn = eval(serverMatch)
    const serverReplaceFn = eval(serverReplace)

    const isDataExist = _.isEmpty(substituteData)
    // destPath is like lotteryNine-23
    // const pid = destPath.split('-')[1]
    const [doorplate,pid ] = destPath.split('-')

    // need check isDir
    const rootPath = `./static/projects/${doorplate}-home/list/${destPath}/app/dist`
    const rootSrcPath = `./static/projects/${doorplate}-home/list/${destPath}/app/src`
    const rootConfigPath = `./static/projects/${doorplate}-home/list/${destPath}/app/src/static/json`


    const isReplaceFilesExist = _.isEmpty(replaceFiles)


    const isConfig = !isReplaceFilesExist ? replaceFiles.some(n=>n==="config.json") : false


    let replacementPath
    let replacementSrcPath

    if(isConfig) replacementPath = [`${rootConfigPath}/config.json`]
    else  {
      replacementPath = isReplaceFilesExist
        ? [`${rootPath}/index.html`]
        : replaceFiles.map(name => `${rootPath}/${name}`)

      replacementSrcPath = isReplaceFilesExist
        ? [`${rootSrcPath}/index.html`]
        : replaceFiles.map(name => `${rootSrcPath}/${name}`)

      replacementPath = replacementPath.concat(replacementSrcPath)
    }

    // check all path exist or not
    const isReplacementPathExist = await Promise.all(replacementPath.map(path => fs.existsSync(path)))


    const timecat = Date.now()
    // need check isDir
    const archivePath = './static/archive/'
    const isArchiveExist = fs.existsSync(archivePath)
    if (!isArchiveExist) await mkdir(archivePath)

    const zipPath = `${archivePath}${destPath}-${timecat}.zip`
    // const zipPath = `${archivePath}${doorplate}-${projectCreatedTimeCat}-${timecat}.zip`
    const output = fs.createWriteStream(zipPath)
    const archive = archiver('zip', {
      zlib: { level: 9 }
    })

    // remember first check file exist or not
    if (!isReplacementPathExist) {
      ctx.throw(500, `Cannot find the file for replacement.`)
    }

    // handle database
    if (!isDataExist) {
      let replaceObj = {}
      await Promise.all(
        Object.keys(substituteData).map(async key => {
          if (!isConfig && key.indexOf('#') !== 0) ctx.throw(500, 'substituteData without #')
          if(!isConfig) delUselessImgs(rootPath, key)
          const [id, type, attr, isRules] = key.substr(1).split('_')
          if (_.isNumber(substituteData[key])) {
            substituteData[key] = `${substituteData[key]}`
          }
          let val
          if (_.isString(substituteData[key])) {
            val = ['img', ...substituteData[key].split('/').filter(el => el.match(/(jpg|jpeg|png)$/gi))].join('/')
          }
          // <img class="bg_wrap" id="wrap" src="img/main_bg.jpg" ref="wrap">

          let value
          if(isConfig) value = substituteData[key]
          else value = (/(jpg|jpeg|png)$/gi).test(substituteData[key]) ? ['img', ...substituteData[key].split('/').filter(el => el.match(/(jpg|jpeg|png)$/gi))].join('/')
                : substituteData[key]
          if (isRules === undefined) {
            const isAttridExist = await checkAttributesExist(DBid, key)

            // update or insert
            if (isAttridExist) {
              await updateAttributes(DBid, key, value)
            }
            else {
              await insertAttributes(DBid, key, value)
            }
          }
          else {
            const isRulesExist = await checkRulesExist(DBid, key)
            if (isRulesExist) {
              await updateRules(DBid, key, value)
            }
            else {
              await insertRules(DBid, key, value)
            }
          }

          // switch
          replaceObj = serverMatchFn({id, type, attr, replaceObj, val, substituteData, key})
        })
      )

      const regexRules = Object.keys(replaceObj).join('|')
      const makeRegex = new RegExp(regexRules, 'gi')

      // replace
      await Promise.all(
         replacementPath.map(async oldPath => {
           const tempPath = `${oldPath}Temp`

           await promiseTempStream({oldPath, makeRegex, replaceFn, replaceObj, tempPath, serverReplaceFn })

           if (fs.existsSync(tempPath)) {
             await rename(tempPath, oldPath)
           }
         }
      ))
    }

    if(isConfig) await buildCode(pid, doorplate)

    archive.pipe(output)
    await archive
      // append files from a sub-directory and naming it `new-subdir` within the archive
      .directory(`./static/projects/${doorplate}-home/list/${destPath}/app/dist`, `./${destPath}`)
      .finalize()
    ctx.body = zipPath

  }
  catch (error) {
    console.log(error)
    ctx.throw(500, `The error is ${error} when post download project`)
  }
}

function promiseTempStream ({oldPath, makeRegex, replaceFn, replaceObj, tempPath, serverReplaceFn }) {
  return new Promise((res, rej) => {
    const writable = fs.createWriteStream(tempPath)

    // console.log("check makeRegex")
    // console.log(makeRegex)

    fs.createReadStream(oldPath, 'utf8')
      .pipe(replaceStream(makeRegex, replaceFn.bind(this, replaceObj, serverReplaceFn), {maxMatchLen: 5000}))
      .pipe(writable)

    writable
      .on('error', (err) => { rej(err) })
      .on('finish', res)
  })
}

function promiseUploadFileWrite ({part, file}) {
  return new Promise((res, rej) => {
    const writeStream = fs.createWriteStream(file)

    part.pipe(writeStream)
    writeStream
      .on('error', (err) => { rej(err) })
      .on('finish', res)
  })
}

function delUselessImgs (rootPath, substituteDataName) {

  if (!fs.existsSync(`${rootPath}/img/`)) return
  const images = fs.readdirSync(`${rootPath}/img/`)
  const [id, type] = substituteDataName.split('_')

  if (type === 'img') {
    const regex = new RegExp(`^${substituteDataName.substr(1)}`, 'gi')
    const timestamps = []
    images
      .filter(img => img.match(regex))
      .map(item => {
        timestamp = Number(item.split('-')[1].split('.')[0])
        timestamps.push(timestamp)
        return item
      })
      .filter(img => {
        const lastTimestamp = Math.max.apply(Math, timestamps)
        const regex = new RegExp(`.*?${lastTimestamp}.*?$`, 'gi')
        return !img.match(regex)
      })
      .map(delImg => {
        rm.sync(`${rootPath}/img/${delImg}`)
      })
  }
}

// p1 is "xxx":
function replaceFn (replaceObj, serverReplaceFn, rawMatch) {
      console.log("check raw match")
      console.log(rawMatch )
  if (rawMatch === '') return ''
  let result = null

  // console.log(`match html tag ${rawMatch}`)

  // rawMatch like "<img id="wrap" src="img/wrap_img_src-1506932052874.jpg" alt="">"
  // const id = rawMatch.match(/[\s\S]*?id="(\w+)"[\s\S]*?$/)[1]

  if(rawMatch.match(/id="(\w+)"/g) === null) {
    const p1 = rawMatch.match(/(".*?":)/)[1]
    Object.keys(replaceObj).map(key => {

      if(key.match(/\((".*?":)\)/)[1] === p1) {


        // check is list or obj or other
        // const replaceStr = /List":$/.test(p1) ? `${p1}["${replaceObj[key].split(",").join("\",\"")}"],`:`${p1}"${replaceObj[key]}",`

        // let replaceStr
        if(/List":$/.test(p1)) { replaceStr =  `${p1}["${replaceObj[key].split(",").join("\",\"")}"],`}
        else if(/Gather":$/.test(p1)) { replaceStr =  `${p1}${replaceObj[key]},`}
        else {replaceStr = `${p1}"${replaceObj[key]}",`}

        result = serverReplaceFn({replaceStr, result})

      }
    })
    return result
  }
  const ids = rawMatch.match(/id="(\w+)"/g).map(m => m.match(/id="(\w+)"/)[1])

  ids.map(id => {
    const regexId = new RegExp(`.*?id="${id}".*?$`)
    // idGather is like {src:'xxx', dataWords:'xxx'}
    const idGather = {}
    const testKey = data => Object.keys(data).map(key => {
      // get attr with the same id
      if (regexId.test(key)) {
        const [innerKey] = Object.keys(data[key])
        idGather[innerKey] = data[key][innerKey]
      }
    })
    testKey(replaceObj)
    // replace real attr after get match obj
    Object.keys(idGather).map(key => {
      result = serverReplaceFn({key, result, rawMatch, idGather, id})
    })
  })
  return result
}

function handleDataReplace ({result, rawMatch, replaceData, realVal, id}) {
  const regex = new RegExp(`(id="${id}"[\\s\\S]*?data-)${replaceData}="[\\s\\S]*?"`)
  if (result === null) {
    result = rawMatch.replace(regex, `$1${replaceData}="${realVal}"`)
  }
  else {
    result = result.replace(regex, `$1${replaceData}="${realVal}"`)
  }
  return result
}

function handleStyleReplace ({result, rawMatch, replaceData, realVal, id}) {
  const regexReplace = new RegExp(`(id="${id}"[\\s\\S]*?style=")([\\s\\S]*?)"`)
  const regexNoStyle = new RegExp(`(id="${id}")`)
    // check it has style attr on the same id first
  const checkStyle = new RegExp(`id="${id}"[\\s\\S]style="`)
  if (result === null) {
      // id="" style
    result = checkStyle.test(rawMatch)
        ? rawMatch.replace(regexReplace, `$1$2${replaceData}:${realVal};"`)
        : rawMatch.replace(regexNoStyle, `$1 style="${replaceData}:${realVal};"`)
  }
  else {
    result = checkStyle.test(result)
        ? result.replace(regexReplace, `$1$2${replaceData}:${realVal};"`)
        : result.replace(regexNoStyle, `$1 style="${replaceData}:${realVal};"`)
  }
  return result
}

function handleCustomizationReplace ({result, rawMatch, matchRegex, replaceStr}) {
  if (result === null) {
    result = rawMatch.replace(matchRegex, replaceStr)
  }
  else {
    result = result.replace(matchRegex, replaceStr)
  }
  return result
}

module.exports = {
  postDownloadProject,
  postUploadImg,
  getAttributes,
  getRules
}
