const fs = require('fs')
const webpack = require("../../static/node_modules/webpack");
const archiver = require('archiver')
const util = require('util')
const mkdir = util.promisify(fs.mkdir)

const postFileNode = async ctx => {
    try {
        const {id, type} = ctx.request.body
        if(id === undefined || type === undefined || id === null || type === null) {
            ctx.body = {
                code: 1002,
                msg: "参数错误，id和type必传"
            }
        } else {
            const result = scanDir(id, type)
            ctx.body = {
                code: 1000,
                node: result
            }
        }
    } catch (error) {
        console.log(error)
        ctx.throw(500, `The error is ${error} when get projects id`)
    }
}
const postReadFile = async ctx => {
    try {
        const {path} = ctx.request.body
        if(path === undefined || path === null || path === '') {
            ctx.body = {
                code: 1002,
                msg: "参数错误，path必传"
            }
        } else {
            const result = fs.readFileSync(path, 'utf8')
            ctx.body = {
                code: 1000,
                content: result
            }
        }
    } catch(error) {
        console.log(error)
        ctx.throw(500, `The error is ${error} when get projects id`)
    }
}
const postWriteFile = async ctx => {
    try {
        const { changedFileArr } = ctx.request.body
        const result = await writeFileSync(changedFileArr)
        ctx.body = {
            code: 1000,
            msg: "保存成功！"
        };
    } catch(error) {
        console.log(error)
        ctx.throw(500, `The error is ${error} when get projects id`)
    }
}
const postBuildCode = async ctx => {
    try {
        const { id, type } = ctx.request.body
        if(id === undefined || type === undefined || id === null || type === null){
            ctx.body = {
                code: 1002,
                msg: "参数错误，id和type必传"
            }
        } else {
            console.log("+++++++++++++++++++++++++++++++++++++++++")
            console.log(id)
            console.log(type)
            await buildCode(id, type).then((res) => {
                ctx.body = {
                    code: 1000,
                    msg: res
                }
            }).catch((err) => {
            console.log("+++++++++++++++++++++++++++++++++++++++++")
            console.log(err)
                ctx.body = {
                    code: 1003,
                    msg: err
                }
            })
        }
    } catch(error) {
        console.log(error)
        ctx.throw(500, `The error is ${error} when get projects id`)
    }
}
const postDownloadSource = async ctx => {
    try {

        const {path: destPath } = ctx.request.body // post data from request.body
        const [doorplate ] = destPath.split('-')
        const timecat = Date.now()
        // need check isDir
        const archivePath = './static/archive/'
        const isArchiveExist = fs.existsSync(archivePath)
        if (!isArchiveExist) await mkdir(archivePath)

        const zipPath = `${archivePath}${destPath}-${timecat}-source.zip`
        const output = fs.createWriteStream(zipPath)
        const archive = archiver('zip', {
        zlib: { level: 9 }
        })

        archive.pipe(output)
        await archive
        // append files from a sub-directory and naming it `new-subdir` within the archive
        .directory(`./static/projects/${doorplate}-home/list/${destPath}`, `./${destPath}-source`)
        .finalize()
        ctx.body = zipPath
    } catch (error) {
        console.log(error)
        ctx.throw(500, `The error is ${error} when get projects id`)
    }
}
const postDownloadProject = async ctx => {
    try {
        const { id, type } = ctx.request.body
        if(id === undefined || type === undefined || id === null || type === null){
            ctx.body = {
                code: 1002,
                msg: "参数错误，id和type必传"
            }
        } else {
            await buildCode(id, type).then(async (res) => {
                await zipAndDown(id, type).then((res) => {
                    //ctx.set('Content-Type', 'application/zip');
                    ctx.body = {
                        code: 1000,
                        zipPath: res
                    }
                })
            }).catch((err) => {
                ctx.body = {
                    code: 1003,
                    msg: err
                }
            })
        }
    } catch(error) {
        console.log(error)
        ctx.throw(500, `The error is ${error} when get projects id`)
    }
}
function scanDir(proId, type) {
    let typeName = {0: "lotteryNine-", 1: "register-", 2: "getPrize-", 66: "demos-"},
        dir = './static/projects/',
        path = dir + typeName[type] + proId,
        fileNode = [];

    fileNode.push(getNode(typeName[type] + proId, true, path));
    readDir(path, fileNode[0].children);

    return fileNode;
}

function readDir(dir, node) {
    let files = fs.readdirSync(dir);
    files.map((file, i) => {
        let path = dir + '/' + file;
        let stat = fs.statSync(path);
        let isExp = (file == 'app' || file == 'src');
        node.push(getNode(file, isExp, path));

        if(stat.isDirectory()) {
            readDir(path, node[i].children);
        }
    })
}
function getNode(title, isExpanded = true, path = '') {
    return {
        title: title,
        expanded: isExpanded,
        children: [],
        path: path
    }
}
function writeFileSync(changedFileArr) {
    return Promise.all(
        changedFileArr.map((item) => {
            return new Promise((resolve, reject) => {
                fs.writeFile(item.path, item.content, (err) => {
                    if(err) {
                        reject(err)
                    } else {
                        resolve()
                    }
                });
            })
        })
    );
}
async function buildCode(id, type) {
    let typeName = {0: "lotteryNine-", 1: "register-", 2: "getPrize-", 66: "demos-"},
    dir = 'static/projects/',
    // path = __dirname + '/../../' + dir + typeName[type] + id + '/webpack.config.js'
    path = __dirname + '/../../' + dir + typeName[type] + id + '/build/webpack.pro.js'

    return new Promise((resolve, reject) => {

        const compiler = webpack(require(path) )

        compiler.run ((err, stats) => {
            if(err) {
                reject(err)
            }
            const infoJson = stats.toJson({
                assets: true,
                warnings:false,
                colors: true,
                modules: false,
                children: false,
                chunks: false,
                chunkModules: false
            });

            if(stats.hasErrors()) {
                reject(infoJson.errors)
            }
            if(stats.hasWarnings()) {
                resolve(infoJson.warnings)
            }
            resolve(stats.toString({
                modules: false,
                children: false,
                chunks: false,
                chunkModules: false
            }))
        });

    });
}
function zipAndDown(id, type) {
    return new Promise(async (resolve, reject) => {
        const typeName = {0: "lotteryNine-", 1: "register-", 2: "getPrize-", 66: "demos-"}
        const archivePath = './static/archive/'
        const isArchiveExist = fs.existsSync(archivePath)
        if (!isArchiveExist) await mkdir(archivePath)

        const timecat = Date.now()
        const zipPath = `${archivePath}${typeName[type]}${id}-${timecat}.zip`
        const output = fs.createWriteStream(zipPath)

        const archive = archiver('zip', {
            zlib: { level: 9 }
        })

        archive.pipe(output)
        await archive
          // append files from a sub-directory and naming it `new-subdir` within the archive
          .directory(`./static/projects/${typeName[type]}${id}/app/dist`, `./${typeName[type]}${id}`)
          .finalize()
        resolve(zipPath)
    })
}
module.exports = {
    postFileNode,
    postReadFile,
    postWriteFile,
    postBuildCode,
    postDownloadProject,
    postDownloadSource
}
