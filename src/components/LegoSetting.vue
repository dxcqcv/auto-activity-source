<template>
<div>
  <v-list class="pt-0" dense>
    <form id="myForm">
      <v-divider></v-divider>
      <v-subheader>乐高模块添加区</v-subheader>
      <v-expansion-panel>
        <v-expansion-panel-content >
          <div slot="header">规则标题颜色</div>
          <v-card>
            <v-card-text>
              <sketch-picker v-model="rulesTitleColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">规则内容及颜色</div>
          <v-card>
            <v-card-text>
              <v-text-field
                label="规则内容"
                v-model="rulesContent"
                textarea
                counter=200
                maxlength=200
                multi-line
              ></v-text-field>
              <sketch-picker v-model="rulesContentColor" />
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
      ruletitle:'',
      rulesTitleColor:defaultColors,
      rulesContent:'1.第一\n2.第二',
      rulesContentColor:defaultColors,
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
      this.rulesContent = this.rulesContent.split("\\n").join("\n");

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
    rulesTitleColor() {

      this.handleUpdateSubstituteData({key:'rulesTitleColor', val:this.resolveColors(this.rulesTitleColor)})
    },
    rulesContent() {
      // to save with \n
      const validRuleWords = JSON.stringify(this.rulesContent).replace(/^"/,"").replace(/"$/,"")
      this.handleUpdateSubstituteData({key:'rulesContent', val:validRuleWords })
    },
    rulesContentColor() {
      this.handleUpdateSubstituteData({key:'rulesContentColor', val:this.resolveColors(this.rulesContentColor)})
    }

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
</style>
