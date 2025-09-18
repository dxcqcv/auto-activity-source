<template>
<div>
  <v-list class="pt-0" dense>
    <form id="myForm">
      <v-divider></v-divider>
      <v-subheader>XX页面模块添加区</v-subheader>
      <v-expansion-panel>
        <v-expansion-panel-content >
          <div slot="header">导航栏标题文字</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="导航栏标题文字" 
                v-model="pagetitle1" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">主banner图及背景颜色</div>
          <v-card>
            <v-card-text>
              <v-btn
                :loading="loading3"
                @click.native="loader = 'loading3'"
                :disabled="loading3"
                class="blue-grey white--text jbtn-file"
              >
                上传banner图
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="fileSelected">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为750*750px</v-chip>
              <sketch-picker v-model="bgColors" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">活动规则</div>
          <v-card>
            <v-card-text>
              <h6>活动规则标题内容及颜色</h6>
              <v-text-field 
                label="活动规则标题内容" 
                v-model="ruletitle" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="ruletitlecolor" />

              <h6 style="margin-top:30px">规则1标题及颜色</h6>
              <v-text-field 
                label="规则1标题" 
                v-model="ruletitle1" 
                required
                counter=20
                maxlength=20
              ></v-text-field>
              <sketch-picker v-model="ruletitle1color" />

              <h6 style="margin-top:30px">规则1内容及颜色</h6>
              <v-text-field
                label="规则1内容"
                v-model="rule1" 
                textarea
                counter=200
                maxlength=200
                multi-line
              ></v-text-field>
              <sketch-picker v-model="rule1color" />

              <h6 style="margin-top:30px">规则2标题及颜色</h6>
              <v-text-field 
                label="规则2标题" 
                v-model="ruletitle2" 
                required
                counter=20
                maxlength=20
              ></v-text-field>
              <sketch-picker v-model="ruletitle2color" />

              <h6 style="margin-top:30px">规则2内容及颜色</h6>
              <v-text-field
                label="规则2内容"
                v-model="rule2" 
                textarea
                counter=200
                maxlength=200
                multi-line
              ></v-text-field>
              <sketch-picker v-model="rule2color" />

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

export default {
  name: 'xxxxSetting',
  data () {
    return {
      loader: null,
      loading3: false,
      substituteData: {},
      bgColors: defaultColors,
      title1:'',
      title1colors:defaultColors,
      title2:'',
      title2colors:defaultColors,
      title3:'',
      title3colors:defaultColors,
      productname:'',
      productnamecolors:defaultColors,
      marketprice:'',
      marketpricecolors:defaultColors,
      Nowprice:'',
      Nowpricenum:'',
      Nowpricecolors:defaultColors,
      otpbgcolor:defaultColors,
      //otpboxshadowcolor:defaultColors,
      otpabc:'',
      otpabccolor:defaultColors,
      otpabccolors:defaultColors,
      regfont:'',
      regcolor:defaultColors,
      regbgcolor:defaultColors,
      ruletitle:'',
      ruletitlecolor:defaultColors,
      ruletitle1:'',
      ruletitle1color:defaultColors,
      rule1:'',
      rule1color:defaultColors,
      ruletitle2:'',
      ruletitle2color:defaultColors,
      rule2:'',
      rule2color:defaultColors,
      tipbot:'',
      tipbotcolor:defaultColors,
      pagetitle1:'',
      pagetitle2:'',
      eventCode:'',
      eventdownload:'',
      shareContent:'',
      shareTitle:'',
      shareUrl:'',
      SuccessBgs:defaultColors,
      downloadtip:'',
      downloadtipcolor:defaultColors,
      downloadBgcolor:defaultColors
    }
  },
  components: {
    'sketch-picker': Sketch
  },
  created() {

    sessionStorage.removeItem('serverMatch')
    sessionStorage.removeItem('serverReplace')

    const serverMatch = `(function({id, type, attr, replaceObj, val, substituteData, key}) { 

        switch (type) { 
          case 'img': 
            if(attr === 'src') {
             
              replaceObj['<img id="'+id+'".*?>'] ={[attr]: val} 
            }
            if(attr === 'dataWords') {
              replaceObj['<img id="'+id+'".*?data-words=.*?>'] ={[attr]: substituteData[key]} 
            }
            if(attr === 'dataShow') {
              replaceObj['<img id="'+id+'".*?data-show=.*?>'] ={[attr]: substituteData[key]} 
            }

          break
        case 'body':
          if(attr === 'bgColor') {
            replaceObj['<body id="'+id+'"[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
          }
          break
        case 'div':
          if(attr === 'bgColor') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-bgcolor=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          // if(attr === 'boxshadowColor') {
          //   replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-boxshadowcolor=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          // }
/*          if(attr === 'boxshadowColor') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-boxshadowcolor=[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
          }*/
          if(attr === 'content') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataEvent') {
            replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-event=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataShareTitl') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-shareTitle=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataShareCont') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-shareContent=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataShareUrl') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-shareUrl=[\\\\s\\\\S]*?div>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataSharePicUrl') {
              replaceObj['<div id="'+id+'"[\\\\s\\\\S]*?data-sharePicUrl=[\\\\s\\\\S]*?div>'] = {[attr]: val}
          }
          break
        case 'span':
          if(attr === 'content') {
            replaceObj['<span id="'+id+'"[\\\\s\\\\S]*?span>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<span id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?span>'] = {[attr]: substituteData[key]}
          }
          break  
        case 'pre':
          if(attr === 'content') {
            replaceObj['<pre id="'+id+'"[\\\\s\\\\S]*?pre>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<pre id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?pre>'] = {[attr]: substituteData[key]}
          }
          break
        }
        return replaceObj
    })`
    const serverReplace = `(function({key, result, rawMatch, idGather,  id}) {
      let matchRegex, replaceStr
      const realVal = idGather[key]
      switch(key) {
        case 'dataSharePicUrl':
          result = handleDataReplace({result, rawMatch, replaceData: 'sharePicUrl', realVal, id})
          break
        case 'dataShareUrl':
          result = handleDataReplace({result, rawMatch, replaceData: 'shareUrl', realVal, id})
          break
        case 'dataShareTitl':
          result = handleDataReplace({result, rawMatch, replaceData: 'shareTitle', realVal, id})
          break
        case 'dataShareCont':
          result = handleDataReplace({result, rawMatch, replaceData: 'shareContent', realVal, id})
          break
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
  /*      case 'boxshadowColor':
          if(result === null) {
            result = /style="/.test(rawMatch) 
              ? rawMatch.replace(/style="(.*?)"/, 'style="$1box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')
              : rawMatch.replace(/(id=".*?")/, '$1 style="box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')
          }
          result = /style="/.test(result) 
            ? result.replace(/style="(.*?)"/, 'style="$1box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')
            : result.replace(/(id=".*?")/, '$1 style="box-shadow: 0 20px 30px -0.325rem '+idGather[key]+';"')
              
          break*/
        case 'content':
          matchRegex = new RegExp('(id="'+id+'"[\\\\s\\\\S]*?>)[\\\\s\\\\S]*?<')

          replaceStr = '$1 '+idGather[key]+'<'

          result = handleCustomizationReplace({result, rawMatch,matchRegex, replaceStr})

          break
        case 'dataWords':
          result = handleDataReplace({result, rawMatch, replaceData: 'words', realVal, id})
          break
        case 'dataShow':
          result = handleDataReplace({result, rawMatch, replaceData: 'show', realVal, id})
          break
        case 'dataLinkwords':
          result = handleDataReplace({result, rawMatch, replaceData: 'linkwords', realVal, id})
          break
        case 'dataLink':
          result = handleDataReplace({result, rawMatch, replaceData: 'link', realVal, id})
          break
        case 'dataEvent':
          result = handleDataReplace({result, rawMatch, replaceData: 'event', realVal, id})
          break
        case 'dataAppsharecode':
          result = handleDataReplace({result, rawMatch, replaceData: 'appsharecode', realVal, id})
          break
        case 'dataIntegral':
          result = handleDataReplace({result, rawMatch, replaceData: 'integral', realVal, id})
          break
        case 'dataActivityid':
          result = handleDataReplace({result, rawMatch, replaceData: 'activityid', realVal, id})
          break
        case 'dataFreeactivityid':
          result = handleDataReplace({result, rawMatch, replaceData: 'freeactivityid', realVal, id})
          break
      }
      return result

    })`
    sessionStorage.setItem('serverMatch', serverMatch)
    sessionStorage.setItem('serverReplace', serverReplace)
  },
  watch: {
    loader () {
      const l = this.loader
      // this['loading3']
      this[l] = !this[l]

      setTimeout(() => (this[l] = false), 3000)

      this.loader = null
    },
    bgColors() {
      this.handleUpdateSubstituteData({key:'#Bdcolor_body_bgColor', val:this.resolveColors(this.bgColors)})
    },
    title1() {
      this.handleUpdateSubstituteData({key:'#contP1_p_content', val:this.title1})
    },
/*    otpboxshadowcolor(){
      this.handleUpdateSubstituteData({key:'#registerMods_div_boxshadowColor', val:this.resolveColors(this.otpboxshadowcolor)})
    },*/
    otpabc() {
      this.handleUpdateSubstituteData({key:'#otpgetbtn_span_content', val:this.otpabc})
    },
    otpabccolor() {
      this.handleUpdateSubstituteData({key:'#otpgetbtn_span_color', val:this.resolveColors(this.otpabccolor)})
      this.handleUpdateSubstituteData({key:'#otpticker_span_color', val:this.resolveColors(this.otpabccolor)})
    },
  },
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
    handleUpdateSubstituteData({key, val}) {
      this.substituteData[key] = val
      this.updateSubstituteData({substituteData:this.substituteData})
    },
    resolveColors(colors) {
      const {rgba:{a,b,g,r}} = colors
      return `rgba(${r},${g},${b},${a})`
    },
    fileSelected (e) {
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#Topbg_img_src',filterPath})
    },
    YQBfileSelected(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#QYBicon_img_src',filterPath})
    },
  }
}
</script>

<style>
#reds{
  color: red;
}
</style>