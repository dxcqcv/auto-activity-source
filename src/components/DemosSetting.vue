
<template>
<div>
  <v-list class="pt-0" dense>
    <form id="myForm">
      <v-divider></v-divider>
      <v-subheader>demos模块添加区</v-subheader>
        <v-expansion-panel>
          <v-expansion-panel-content >
            <div slot="header">替换文字</div>
            <v-card>
              <v-card-text>
                <v-text-field 
                  label="改变文字内容" 
                  v-model="myText_h1_content" 
                  required
                  counter=20
                  maxlength=20
                ></v-text-field>
                <v-text-field 
                  label="改变文字data值" 
                  v-model="myText_h1_dataWords" 
                  required
                  counter=20
                  maxlength=20
                ></v-text-field>
                <v-card-text>改变文字颜色</v-card-text>
                <sketch-picker v-model="myText_h1_color" />
                <v-card-text>改变文字背景颜色</v-card-text>
                <sketch-picker v-model="myText_h1_bgColor" />
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
          <v-expansion-panel-content >
            <div slot="header">替换图片</div>
            <v-card>
              <v-card-text>
                <div v-show="myImg_img_src">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="convertImgUrl(myImg_img_src)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览图片
                  </v-chip>
                  <v-divider></v-divider>
                </div>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传图片
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="fileSelected" ref="fileSelected">
                </v-btn>
                <v-chip color="red" text-color="white">建议图片尺寸为525*420px</v-chip>
              </v-card-text>
            </v-card>
          </v-expansion-panel-content>
        </v-expansion-panel>
      </form>
  </v-list>
</div>

</template>

<script>
import { Sketch } from 'vue-color'
import {filterPath} from '../helper/filterPath.js'
import { mapGetters, mapActions } from 'vuex'
import uploadFile from '../helper/uploadFile.js'
import checkDataExistent from '../helper/checkDataExistent.js'
import { defaultColors } from '../helper/defaultColors.js'


export default {
  name: 'lotteryNineSetting',
  data () {
    return {
      // loading设置
      loader: null,
      loading3: false,
      // 替换数据对象
      substituteData: {},
      // 设置默认值
      myText_h1_content: '我是文字，可变色，可替换',
      myText_h1_dataWords: 'hello',
      myText_h1_color: defaultColors,
      myText_h1_bgColor: defaultColors,
      myImg_img_src: 'img/iPhone8.png',
    }
  },
  // 拾色器组件
  components: {
    'sketch-picker': Sketch
  },
  async created() {
    // 检查属性是否存在session storage中
    const pid = checkDataExistent({data: this.currentPid, storageName: 'currentPid'}) 

    sessionStorage.removeItem('serverMatch')
    sessionStorage.removeItem('serverReplace')
    // 服务端函数，寻找匹配
    const serverMatch = `(function({id, type, attr, replaceObj, val, substituteData, key}) { 
        if(id === 'onlyPreview') return replaceObj
        switch (type) { 
          case 'img': 
            if(attr === 'src') {
              replaceObj['<img id="'+id+'".*?>'] ={[attr]: val} 
            }
          break
        case 'h1':
          if(attr === 'content') {
            replaceObj['<h1 id="'+id+'"[\\\\s\\\\S]*?h1>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<h1 id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?h1>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'bgColor') {
            replaceObj['<h1 id="'+id+'"[\\\\s\\\\S]*?data-bgColor=[\\\\s\\\\S]*?h1>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataWords') {
            replaceObj['<h1 id="'+id+'"[\\\\s\\\\S]*?data-words=[\\\\s\\\\S]*?h1>'] = {[attr]: substituteData[key]}
          }
          break
        }
        return replaceObj
    })`
    // 服务器函数，替换内容
    const serverReplace = `(function({key, result, rawMatch, idGather,  id}) {
      let matchRegex, replaceStr
      const realVal = idGather[key]
      switch(key) {
        case 'src':
          matchRegex = new RegExp('(id="'+id+'"[\\\\s\\\\S]*?src=")[\\\\s\\\\S]*?"')

          replaceStr = '$1'+idGather[key]+'"'

          result = handleCustomizationReplace({result, rawMatch,matchRegex, replaceStr})

          break
        case 'bgColor':
          result = handleStyleReplace({result, rawMatch, replaceData: 'background-color', realVal, id})
          break
        case 'color':
          result = handleStyleReplace({result, rawMatch, replaceData: 'color', realVal, id})
          break
        case 'content':
          matchRegex = new RegExp('(id="'+id+'"[\\\\s\\\\S]*?>)[\\\\s\\\\S]*?<')

          replaceStr = '$1 '+idGather[key]+'<'

          result = handleCustomizationReplace({result, rawMatch,matchRegex, replaceStr})

          break
        case 'dataWords':
          result = handleDataReplace({result, rawMatch, replaceData: 'words', realVal, id})
          break
      }
      return result

    })`
    sessionStorage.setItem('serverMatch', serverMatch)
    sessionStorage.setItem('serverReplace', serverReplace)
    
    try {
      // 获取数据库规则 
      const {data:rulesData} = await this.$http.get(`/api/getRules/${pid}`)
      rulesData.map(({position, value}) => {
        this[position.substr(1)] = value 
      })
      // 获取数据库属性 
      const {data}= await this.$http.get(`/api/getAttributes/${pid}`)
      data.map(({position, value})=> {
        // check attr.position and attr.value to set switch btn
        this[position.substr(1)] = value 
      })
    } catch (error) {
      this.addNotification({msg: error,context: 'error'})
    }
  },
  mounted() {
  },

  watch: {
    // 上传图片loading
    loader () {
      const l = this.loader
      // this['loading3']
      this[l] = !this[l]

      setTimeout(() => (this[l] = false), 3000)

      this.loader = null
    },
    // 替换文字内容
    myText_h1_content() {
      this.handleUpdateSubstituteData({key:'#myText_h1_content', val:this.myText_h1_content})
    },
    // 替换文字颜色
    myText_h1_color() {
      this.handleUpdateSubstituteData({key:'#myText_h1_color', val:this.resolveColors(this.myText_h1_color)})
    },
    // 替换文字背景颜色
    myText_h1_bgColor() {
      this.handleUpdateSubstituteData({key:'#myText_h1_bgColor', val:this.resolveColors(this.myText_h1_bgColor)})
    },
    // 替换data-words
    myText_h1_dataWords() {
      this.handleUpdateSubstituteData({key:'#myText_h1_dataWords', val:this.myText_h1_dataWords})
    },
  },
  computed: {
    ...mapGetters([
      'currentPid',
      'currentDBid',
    ]),

  } ,
  beforeDestroy() {
    // clear substituteData
    this.updateSubstituteData({substituteData:{}})
    console.log("before destory pureOTP")
    console.log(this.substituteData)
  },
  methods: {
    ...mapActions([
      'addNotification',
      'updateSubstituteData'
    ]),
    // 转换上传图片路径
    convertUploadPath(path) {
      return [...path.split('/').filter((a,i,r) => i > r.length-3)].join('/')
    },
    // 生成图片网络路径
    convertImgUrl(url) {
      let id = this.currentPid 
        ? this.currentPid 
        : sessionStorage.getItem('currentPid')
      return `/static/projects/demos-home/list/demos-${id}/${url}`
    },
    // 更新替换数据
    handleUpdateSubstituteData({key, val}) {
      this.substituteData[key] = val
      this.updateSubstituteData({substituteData:this.substituteData})
    },
    // 上传图片
    async fileSelected (e) {
      const previewUrl = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#myImg_img_src', filterPath})
      this.myImg_img_src = this.convertUploadPath(previewUrl)
      this.$refs.fileSelected.value = null
    },
    // 解析色值
    resolveColors(colors) {
      if(this.$_.isString(colors)) {
        return colors
      } else {
        const {rgba:{a,b,g,r}} = colors
        return `rgba(${r},${g},${b},${a})`
      }
    },
  }
}
</script>