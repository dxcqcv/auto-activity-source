const {getProjectsId, getAllProjects, postCreateProject, checkPassword } = require('../controllers/projectList')
const {
  postDownloadProject,
  postUploadImg,
  getAttributes,
  getRules
} = require('../controllers/projectDetail')
const router = require('koa-router')()

router.get('/getProjectsId/:limit', getProjectsId)
router.get('/getAllProjects/:limit/:start/:isCount', getAllProjects)
router.post('/postCreateProject', postCreateProject)
router.post('/postCheckPassword', checkPassword)

router.get('/getRules/:pid', getRules)
router.get('/getAttributes/:pid', getAttributes)
router.post('/UploadImg', postUploadImg)
router.post('/downloadProject', postDownloadProject)

module.exports = router
