
export default async function uploadFile({event,context,callback,url,imgId,filterPath, formId, isConfig="", replaceIndex="", oldImgList="", originList="", DBid="" }) {

      let file = event.target.files || event.dataTransfer.files

      if (!window.FileReader) {
        context.addNotification({msg: '浏览器太老，换谷歌56版本以上',context: 'error'})
        return originList
      }
      if(!file.length)  {
        context.addNotification({msg: '没有选择图片',context: 'error'})
        return originList
      }

      const filename = file[0].name

      // console.log('upload img name: ',filename)
      if(!filename.match(/.(jpg|jpeg|png)$/i)) {
        context.addNotification({msg: '只能上传jpg或png格式的图片',context: 'error'})
        return originList
      }
      if(!filename.match(/^[a-zA-Z0-9.]*$/)) {
        context.addNotification({msg: '上传的图片名只能是字母数字',context: 'error'})
        return originList
      }
      const path = filterPath(sessionStorage.getItem('url'))
      if(!path) {
        context.addNotification({msg: '没有项目路径',context: 'error'})
        return originList
      }
      // 1024*150,153600
      if(file[0].size > 153600 ) {
        context.addNotification({msg: '图片不能大于150KB',context: 'error'})
        return originList
      }
      let formData = new FormData()
      formData.append('uploadFile',file[0])
      formData.append('imgPath',path)
      formData.append('imgId', imgId)
      formData.append('DBid', DBid)
      formData.append('isConfig', isConfig)
      formData.append('replaceIndex', replaceIndex)
      formData.append('oldImgList', oldImgList)

      // formData.append('imgId', '#wrap_src')

      const {data} = await context.$http.post(url, formData)
      // context.iframe.postMessage(obj,'http://localhost:3322')

      context.substituteData[imgId] = data
      context.updateSubstituteData({substituteData:context.substituteData})

      // img url
      return data
}
