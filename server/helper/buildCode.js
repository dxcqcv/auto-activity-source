const webpack = require("../../static/node_modules/webpack");
module.exports =  function buildCode(id, type) {
    // let typeName = {0: "lotteryNine-", 1: "register-", 2: "getPrize-", 3: "pureOTP-", 66: "demos-"};
    let dir = `static/projects/${type}-home/list/`;
    // path = __dirname + '/../../' + dir + typeName[type] + id + '/webpack.config.js'
    let path = __dirname + '/../../' + dir + type + '-' + id + '/build/webpack.pro.js'

    // console.log("in build code")
    // console.log(path)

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
