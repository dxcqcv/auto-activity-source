const {
   getUserInfo,
   postUserAuth,
 } = require('../controllers/users')

const {
    postFileNode,
    postReadFile,
    postWriteFile,
    postBuildCode,
    postDownloadProject,
    postDownloadSource
} = require('../controllers/editCode')

const router = require('koa-router')()

router.get('/user/:id', getUserInfo)
router.post('/user', postUserAuth)

router.post('/fileNode', postFileNode)
router.post('/readFile', postReadFile)
router.post('/writeFile', postWriteFile)
router.post('/build', postBuildCode)
router.post('/download', postDownloadProject)
router.post('/downloadSource', postDownloadSource)

module.exports = router 