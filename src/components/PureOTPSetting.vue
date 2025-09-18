<template>
<div>
  <v-list class="pt-0" dense>
    <form id="myForm">
      <v-divider></v-divider>
      <v-subheader>通用注册页面模块添加区</v-subheader>
      <v-expansion-panel>
        <v-expansion-panel-content >
          <div slot="header">导航栏标题文字</div>
          <v-card>
            <v-card-text>
              <v-text-field
                label="导航栏标题文字"
                v-model="pureOTPTitle"
                required
                counter=10
                maxlength=10
              ></v-text-field>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">背景图及背景颜色</div>
          <v-card>
            <v-card-text>
                <div v-show="pageBgImg">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="ConvertPicPath(pageBgImg)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览背景图片
                  </v-chip>
                </div>
              <v-btn
                :loading="loading3"
                @click.native="loader = 'loading3'"
                :disabled="loading3"
                class="blue-grey white--text jbtn-file"
              >
                上传背景图
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="fileSelected($event, 'pageBgImg')">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为750*Npx</v-chip>
              <sketch-picker v-model="pageBgColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">主Banner图</div>
          <v-card>
            <v-card-text>
              <div
                v-for="(item, index) in topUploadArr"
                :key="item"
              >
                <div v-show="topPreviewList[index]">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="ConvertPicPath(topPreviewList[index])" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览第{{index+ 1}}张主Banner图
                  </v-chip>
                </div>
                <v-btn
                  class="red white--text jbtn-file"
                  @click.native="Delpic({index:index,topic:'topPathList',areaList:'topUploadArr'})"
                >删除第{{index+ 1}}上传区域</v-btn>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传第{{index+ 1}}张主Banner图
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadMulImg($event,index,'topPathList', 'topUploadArr')">
                </v-btn>
                <v-divider></v-divider>
              </div>
              <v-chip id="reds">建议图片尺寸为750*Npx</v-chip>

              <v-btn color="orange" @click="addMoreUpload('topUploadArr')">增加一个上传按钮</v-btn>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">OTP按钮文字及字色和背景色</div>
          <v-card>
            <v-card-text>
              <v-text-field
                label="编辑OTP按钮文字"
                v-model="regBtnWords"
                required
                counter=10
                maxlength=10
              ></v-text-field>

              <v-text-field
                label="OTP按钮埋点"
                v-model="submitEventData"
                required
                counter=10
                maxlength=10
              ></v-text-field>

              <p>编辑字色</p>
              <sketch-picker v-model="regBtnColor" />

              <br />
              <p>编辑背景色</p>
              <sketch-picker v-model="regBtnBgColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">输入框选中状态边框色值</div>
          <v-card>
            <v-card-text>
              <sketch-picker v-model="inputFocusColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">获取验证码色值</div>
          <v-card>
            <v-card-text>
              <sketch-picker v-model="smsColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">同意字色和协议字色及链接</div>
          <v-card>
            <v-card-text>

              <p>编辑同意字色</p>
              <sketch-picker v-model="agreeColor" />

              <br />

              <p>编辑协议字色</p>
              <sketch-picker v-model="licenceColor" />

              <br />
              <v-text-field
                label="编辑协议链接"
                v-model="licenceLink"
                required
                counter=1000
                maxlength=1000
              ></v-text-field>

            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">OTP全框背景色</div>
          <v-card>
            <v-card-text>
              <sketch-picker v-model="OTPBgColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">详情图</div>
          <v-card>
            <v-card-text>
              <div
                v-for="(item, index) in descUploadArr"
                :key="item"
              >
                <div v-show="descPreviewList[index]">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="ConvertPicPath(descPreviewList[index])" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览第{{index+ 1}}张详情图
                  </v-chip>
                </div>
                <v-btn
                  class="red white--text jbtn-file"
                  @click.native="Delpic({index:index,topic:'descPathList',areaList:'descUploadArr'})"
                >删除第{{index+ 1}}个上传区域</v-btn>
                <v-btn
                  :loading="loading3"
                  @click.native="loader = 'loading3'"
                  :disabled="loading3"
                  class="blue-grey white--text jbtn-file"
                >
                  上传第{{index+ 1}}张详情图
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="uploadMulImg($event,index,'descPathList', 'descUploadArr')">
                </v-btn>
                <v-divider></v-divider>
              </div>
              <v-chip id="reds">建议图片尺寸为750*Npx</v-chip>

              <v-btn color="orange" @click="addMoreUpload('descUploadArr')">增加一个上传按钮</v-btn>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">二维码</div>
          <v-card>
            <v-card-text>
              <v-switch label="是否需要二维码" v-model="showQrCode"></v-switch>
              <div
                v-show="showQrCode"
              >

                <div v-show="qrImg">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="ConvertPicPath(qrImg)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览二维码图片
                  </v-chip>
                </div>
                <v-btn
                  class="blue-grey white--text jbtn-file"
                >
                  上传二维码图
                  <v-icon right dark>cloud_upload</v-icon>
                  <input type="file" v-on:change="fileSelected($event, 'qrImg')">
                </v-btn>
                <v-chip id="reds">建议图片尺寸为540*540px</v-chip>

                <p>二维码文字及颜色</p>
                <v-text-field
                  label="二维码文字"
                  v-model="qrWords"
                  required
                  counter=18
                  maxlength=18
                ></v-text-field>
                <sketch-picker v-model="qrColor" />
              </div>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">规则标题颜色</div>
          <v-card>
            <v-card-text>
              <sketch-picker v-model="ruleTitleColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">规则内容及颜色</div>
          <v-card>
            <v-card-text>
              <v-text-field
                label="规则内容"
                v-model="ruleWords"
                textarea
                counter=200
                maxlength=200
                multi-line
              ></v-text-field>
              <sketch-picker v-model="ruleColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">成功页背景图及背景色</div>
          <v-card>
            <v-card-text>
                <v-switch :label="`预览：${resultStatus ? '结果页' : '首页'}`" v-model="resultStatus"></v-switch>
                <div v-show="resultBg">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="ConvertPicPath(resultBg)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览成功页背景图片
                  </v-chip>
                </div>
              <v-btn
                class="blue-grey white--text jbtn-file"
              >
                上传成功页背景图片
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="fileSelected($event, 'resultBg')">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为750*1334px</v-chip>
              <p>背景色</p>
              <sketch-picker v-model="resultBgColor" />
              <!-- <v-switch label="预览" v-model="isResultPage"></v-switch> -->
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">成功页微信分享</div>
          <v-card>
            <v-card-text>

              <v-text-field
                label="分享标题"
                v-model="shareTitle"
                required
                counter=15
                maxlength=15
              ></v-text-field>
              <v-text-field
                label="分享内容"
                v-model="shareContent"
                required
                counter=25
                maxlength=25
              ></v-text-field>

              <p>分享图片</p>

                <div v-show="sharePicUrl">
                  <v-avatar size="180px" tile slot="activator">
                    <img :src="ConvertPicPath(sharePicUrl)" alt="">
                  </v-avatar>
                  <v-chip label outline color="red">
                    <v-icon dark left>arrow_upward</v-icon>
                    预览分享图片
                  </v-chip>
                </div>
              <v-btn
                class="blue-grey white--text jbtn-file"
              >
                上传分享图片
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="fileSelected($event, 'sharePicUrl')">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为200*200px</v-chip>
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
import { defaultColors } from '../helper/defaultColors.js'
import checkDataExistent from '../helper/checkDataExistent.js'

export default {
  name: 'pureOTPSetting',
  data () {
    return {
      loader: null,
      loading3: false,
      substituteData: {},
      topUploadArr: ["default"], // top upload show area
      descUploadArr: ["default"], // desc upload show area
      resultStatus: false,

      topPathList:"default_top01.jpg",
      descPathList: "default_desc.jpg",
      pageBgImg:"default_bg.jpg", // default background img
      pageBgColor: defaultColors,
      ruletitle:'',
      ruleTitleColor:defaultColors,
      ruleWords:'1.第一\n2.第二',
      ruleColor:defaultColors,
      pureOTPTitle:'通用注册标题',
      regBtnWords: '操作行动按钮',
      regBtnColor:defaultColors,
      regBtnBgColor:defaultColors,
      inputFocusColor:defaultColors,
      smsColor:defaultColors,
      OTPBgColor:defaultColors,
      agreeColor:defaultColors,
      licenceColor:defaultColors,
      licenceLink:'https://d.1qianbao.com/youqian/youqian1qianbaouseragreement.html',
      qrImg:"qr_code.png",
      qrWords:"长按识别二维码下载",
      qrColor:defaultColors,
      resultBg:"default_result_bg.png",
      resultBgColor:defaultColors,
      submitEventData:"",
      showQrCode:true,
      shareTitle:"share title",
      shareContent:"share content",
      sharePicUrl:"default_share.jpg",
    }
  },
  components: {
    'sketch-picker': Sketch
  },
  async created() {
    try {
      const pid = checkDataExistent({data: this.currentPid, storageName: 'currentPid'})
      const DBid = checkDataExistent({data: this.currentDBid, storageName: 'currentDBid'})

      sessionStorage.removeItem('serverMatch')
      sessionStorage.removeItem('serverReplace')

      const serverMatch = `(function({id, type, attr, replaceObj, val, substituteData, key}) {


          replaceObj['("'+key+'":)[\\\\s\\\\S].*\\\\S("|\\\\]),'] = substituteData[key]

          return replaceObj

      })`

      const serverReplace = `(function({replaceObj, result, rawMatch, replaceStr}) {

        result = replaceStr
        return result

      })`

      sessionStorage.setItem('serverMatch', serverMatch)
      sessionStorage.setItem('serverReplace', serverReplace)


      // Get attributes
      const {data}= await this.$http.get(`/api/getAttributes/${DBid}`)

      if(data.length === 0) return
      data.map(({position, value})=> {

        this[position] = value
        // check attr.position and attr.value to set switch btn
        switch(position) {
          case 'showQrCode':
            if(value === 'true') this.showQrCode = true
            else this.showQrCode = false
            break
        }
      })


      // sync area
      this.topUploadArr.length =this.topPathList.split(",").length
      this.descUploadArr.length =this.descPathList.split(",").length

      this.handleUpdateSubstituteData({key:'topPathList', val:this.topPathList})
      this.handleUpdateSubstituteData({key:'descPathList', val:this.descPathList})

      // convert \n to newline
      this.ruleWords = this.ruleWords.split("\\n").join("\n");

    } catch (error) {
      console.log(error)
    }


  },
  watch: {
    loader () {
      const l = this.loader
      // this['loading3']
      this[l] = !this[l]

      setTimeout(() => (this[l] = false), 3000)

      this.loader = null
    },
    pageBgColor() {
      this.handleUpdateSubstituteData({key:'pageBgColor', val:this.resolveColors(this.pageBgColor)})
    },
    pureOTPTitle() {
      this.handleUpdateSubstituteData({key:'pureOTPTitle', val:this.pureOTPTitle  })
    },

    shareTitle() {
      this.handleUpdateSubstituteData({key:'shareTitle', val:this.shareTitle})
    },

    shareContent() {
      this.handleUpdateSubstituteData({key:'shareContent', val:this.shareContent})
    },
    regBtnWords() {
      this.handleUpdateSubstituteData({key:'regBtnWords', val:this.regBtnWords})
    },
    submitEventData() {
      this.handleUpdateSubstituteData({key:'submitEventData', val:this.submitEventData})
    },
    smsColor() {
      this.handleUpdateSubstituteData({key:'smsColor', val: this.resolveColors(this.smsColor)})
    },
    OTPBgColor() {
      this.handleUpdateSubstituteData({key:'OTPBgColor', val: this.resolveColors(this.OTPBgColor)})
    },
    agreeColor() {
      this.handleUpdateSubstituteData({key:'agreeColor', val: this.resolveColors(this.agreeColor)})
    },
    licenceColor() {
      this.handleUpdateSubstituteData({key:'licenceColor', val: this.resolveColors(this.licenceColor)})
    },
    licenceLink() {
      this.handleUpdateSubstituteData({key:'licenceLink', val:this.licenceLink})
    },

    regBtnColor() {
      this.handleUpdateSubstituteData({key:'regBtnColor', val: this.resolveColors(this.regBtnColor)})
    },
    regBtnBgColor() {
      this.handleUpdateSubstituteData({key:'regBtnBgColor', val: this.resolveColors(this.regBtnBgColor)})
    },

    resultBgColor() {
      this.handleUpdateSubstituteData({key:'resultBgColor', val:this.resolveColors(this.resultBgColor)})
    },
    inputFocusColor() {
      this.handleUpdateSubstituteData({key:'inputFocusColor', val: this.resolveColors(this.inputFocusColor)})
    },
    ruleTitleColor() {

      this.handleUpdateSubstituteData({key:'ruleTitleColor', val:this.resolveColors(this.ruleTitleColor)})
    },
    ruleWords() {
      // to save with \n
      const validRuleWords = JSON.stringify(this.ruleWords).replace(/^"/,"").replace(/"$/,"")
      this.handleUpdateSubstituteData({key:'ruleWords', val:validRuleWords })
    },
    ruleColor() {
      this.handleUpdateSubstituteData({key:'ruleColor', val:this.resolveColors(this.ruleColor)})
    },

    qrWords() {
      this.handleUpdateSubstituteData({key:'qrWords', val:this.qrWords})
    },
    qrColor() {
      this.handleUpdateSubstituteData({key:'qrColor', val:this.resolveColors(this.qrColor)})
    },

    topPathList() {
      this.handleUpdateSubstituteData({key:'topPathList', val:this.topPathList})
    },
    descPathList() {
      this.handleUpdateSubstituteData({key:'descPathList', val:this.descPathList})
    },
    showQrCode(){
      this.handleUpdateSubstituteData({key:'showQrCode', val:JSON.stringify(this.showQrCode)})
    },
    resultStatus(){
      let previewResult = {
        type: 'CHANGE_RESULT_STATUS',
        resultStatus: this.resultStatus
      }
      this.changeResultStatus(previewResult);
    },
  },
  beforeDestroy() {
    console.log("before destory pureOTP")
      // default show index.html
      let previewResult = {
        type: 'CHANGE_RESULT_STATUS',
        resultStatus: false
      }
      this.changeResultStatus(previewResult);
    // clear substituteData
      this.updateSubstituteData({substituteData:{}})
  },
  computed: {
    ...mapGetters([
      'currentPid',
      'currentDBid',
    ]),

    // convert topPathList to array
    topPreviewList() {
      return this.topPathList.split(",")
    },
    descPreviewList() {
      return this.descPathList.split(",")
    }

  } ,
  methods: {
    ...mapActions([
      'addNotification',
      'changeResultStatus',
      'updateSubstituteData'
    ]),

    Delpic({index, topic, areaList} ) {
      let originArr = this[`${topic}`].split(",")

      // update img
      this[`${topic}`]= [...originArr.slice(0,index),...originArr.slice(index+1,originArr.length)].toString()

      // update preview
      this[`${areaList}`].splice(index,1)

    },
    ConvertPicPath(name) {
    // http://localhost:3322/static/projects/pureOTP-93/app/dist/img/topPathList-1542526495316.jpg

    //http://localhost:3322/img/topPathList-1542526495316.jpg
      if(!name) return
      const nameArr = name.split(",");
      return nameArr.map(v => {
        if (/^https?/.test(v)) return v;
        else
          return `${location.origin}${location.pathname
            .split("/")
            .slice(0, -1)
            .join("/")}/static/projects/pureOTP-home/list/pureOTP-${this.currentPid}/app/dist/img/${v}`;
      });
    },
    handleUpdateSubstituteData({key, val}) {
      this.substituteData[key] = val
      this.updateSubstituteData({substituteData:this.substituteData})
    },

    resolveColors(colors) {
      if(this.$_.isString(colors)) {
        return colors
      } else {
        const {rgba:{a,b,g,r}} = colors
        return `rgba(${r},${g},${b},${a})`
      }
    },
    addMoreUpload(arr) {
      // only use index in topUploadArr
      this[`${arr}`].push(Math.random())
    },
    async fileSelected (e, topic) {
      // fileSelected replaceIndex alway is 0
      this[`${topic}`] = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:`${topic}`,filterPath, isConfig:"on", replaceIndex:`0`,originList:this[`${topic}`]})
    },

    async uploadMulImg(e, index, topic, areaArr) {
     const oldImgList = this.substituteData[`${topic}`] ?this.substituteData[`${topic}`] : ""
     this[`${topic}`] = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:`${topic}`,filterPath, isConfig:"on", replaceIndex:`${index}`, oldImgList,originList:this[`${topic}`] })

     // sync topUploadArr with topPathList
     this[`${areaArr}`].length = this[`${topic}`].split(",").length
    },
  }
}
</script>

<style>
#reds{
  color: red;
}
</style>
