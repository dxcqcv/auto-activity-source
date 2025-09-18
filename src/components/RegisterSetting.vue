<template>
<div>
  <v-list class="pt-0" dense>
    <form id="myForm">
      <v-divider></v-divider>
      <v-subheader>注册页面模块添加区</v-subheader>
      <v-expansion-panel>
        <v-expansion-panel-content >
          <div slot="header">导航栏标题文字</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="导航栏标题文字" 
                v-model="pagetitle1_title_content" 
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
              <div v-show="Topbg_img_src">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(Topbg_img_src)" alt="">
                </v-avatar>
                <v-chip label outline color="red">
                  <v-icon dark left>arrow_upward</v-icon>
                  预览banner图
                </v-chip>
                <v-divider></v-divider>
              </div>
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
              <sketch-picker v-model="Bdcolor_body_bgColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">壹钱包logo</div>
          <v-card>
            <v-card-text>
              <div v-show="QYBicon_img_src">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(QYBicon_img_src)" alt="">
                </v-avatar>
                <v-chip label outline color="red">
                  <v-icon dark left>arrow_upward</v-icon>
                  预览壹钱包logo
                </v-chip>
                <v-divider></v-divider>
              </div>
              <v-btn
                :loading="loading3"
                @click.native="loader = 'loading3'"
                :disabled="loading3"
                class="blue-grey white--text jbtn-file"
              >
                上传壹钱包logo
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="YQBfileSelected">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为150*40px</v-chip>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">标题1</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="标题1文字" 
                v-model="contP1_p_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="contP1_p_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">标题2</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="标题2文字" 
                v-model="contP2_p_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="contP2_p_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">标题3</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="标题3文字" 
                v-model="contP3_p_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="contP3_p_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">商品图片</div>
          <v-card>
            <v-card-text>
              <div v-show="product_img_src">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(product_img_src)" alt="">
                </v-avatar>
                <v-chip label outline color="red">
                  <v-icon dark left>arrow_upward</v-icon>
                  预览商品图片
                </v-chip>
                <v-divider></v-divider>
              </div>
              <v-btn
                :loading="loading3"
                @click.native="loader = 'loading3'"
                :disabled="loading3"
                class="blue-grey white--text jbtn-file"
              >
                上传商品图片
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="productfileSelected">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为398*328px</v-chip>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">商品名</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="商品名" 
                v-model="TPchild1_p_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="TPchild1_p_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">市场价</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="市场价" 
                v-model="TPchild2_p_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="TPchild2_p_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">现价</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="现价文字" 
                v-model="Nowprice_span_content" 
                required
                counter=5
                maxlength=5
              ></v-text-field>
              <v-text-field 
                label="现价数字" 
                v-model="Nowpricenum_span_content" 
                required
                counter=2
                maxlength=2
              ></v-text-field>
              <sketch-picker v-model="TPchild3_p_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">OTP</div>
          <v-card>
            <v-card-text>
            <h6>OTP背景颜色</h6>
              <sketch-picker v-model="registerMods_div_bgColor" />
            </v-card-text>
          </v-card>
<!--           <v-card>
            <v-card-text>
            <h6>OTP边框阴影颜色</h6>
              <sketch-picker v-model="otpboxshadowcolor" />
            </v-card-text>
          </v-card> -->
          <v-card>
            <v-card-text>
            <h6>OTP验证码文字及颜色</h6>
              <v-text-field 
                label="OTP验证码文字" 
                v-model="otpgetbtn_span_content"
                required
                counter=5
                maxlength=5
              ></v-text-field>
              <sketch-picker v-model="otpgetbtn_span_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">立即领取按钮</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="按钮文字" 
                v-model="regfont" 
                required
                counter=5
                maxlength=5
              ></v-text-field>
              <v-text-field 
                label="填写埋点关键字" 
                v-model="reg_div_dataEvent" 
                required
                counter=5
                maxlength=5
              ></v-text-field>
              <h6>按钮文字颜色</h6>
              <sketch-picker v-model="reg_div_color" />
              <h6 style="margin-top:30px">按钮背景颜色</h6>
              <sketch-picker v-model="reg_div_bgColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">参与方式</div>
          <v-card>
            <v-card-text>
              <div v-show="waysinfo_img_src">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(waysinfo_img_src)" alt="">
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
                <input type="file" v-on:change="participationmode">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为598*154px</v-chip>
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
                v-model="rulertitle_span_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="ruletitlecolor" />

              <h6 style="margin-top:30px">规则1标题及颜色</h6>
              <v-text-field 
                label="规则1标题" 
                v-model="ruletitle1_p_content" 
                required
                counter=20
                maxlength=20
              ></v-text-field>
              <sketch-picker v-model="ruletitle1_p_color" />

              <h6 style="margin-top:30px">规则1内容及颜色</h6>
              <v-text-field
                label="规则1内容"
                v-model="rule1_pre_content" 
                textarea
                counter=200
                maxlength=200
                multi-line
              ></v-text-field>
              <sketch-picker v-model="rule1_pre_color" />

              <h6 style="margin-top:30px">规则2标题及颜色</h6>
              <v-text-field 
                label="规则2标题" 
                v-model="ruletitle2_p_content" 
                required
                counter=20
                maxlength=20
              ></v-text-field>
              <sketch-picker v-model="ruletitle2_p_color" />

              <h6 style="margin-top:30px">规则2内容及颜色</h6>
              <v-text-field
                label="规则2内容"
                v-model="rule2_pre_content" 
                textarea
                counter=200
                maxlength=200
                multi-line
              ></v-text-field>
              <sketch-picker v-model="rule2_pre_color" />

            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">二维码</div>
          <v-card>
            <v-card-text>
              <div v-show="QRcode_img_src">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(QRcode_img_src)" alt="">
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
                <input type="file" v-on:change="qrcode">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为546*535px</v-chip>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">底部提示语</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="底部提示语" 
                v-model="tipbot" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="tipbot_p_color" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">分享配置</div>
          <v-card>
            <v-card-text>
              <v-text-field 
                label="分享标题" 
                v-model="pafsharmodule_div_dataShareTitl" 
                required
                counter=100
                maxlength=100
              ></v-text-field>
              <v-text-field 
                label="分享内容" 
                v-model="pafsharmodule_div_dataShareCont" 
                required
                counter=100
                maxlength=100
              ></v-text-field>
              <v-text-field 
                label="分享地址" 
                v-model="pafsharmodule_div_dataShareUrl" 
                required
                counter=100
                maxlength=100
              ></v-text-field>
              <div v-show="pafsharmodule_div_dataSharePicUrl">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(pafsharmodule_div_dataSharePicUrl)" alt="">
                </v-avatar>
                <v-chip label outline color="red">
                  <v-icon dark left>arrow_upward</v-icon>
                  预览分享Icon
                </v-chip>
                <v-divider></v-divider>
              </div>
              <v-btn
                :loading="loading3"
                @click.native="loader = 'loading3'"
                :disabled="loading3"
                class="blue-grey white--text jbtn-file"
              >
                分享Icon
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="shareIcon">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为120*120px</v-chip>
            </v-card-text>
          </v-card>
          
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">成功页面配置</div>
          <v-card>
            <v-card-text>
              <v-switch :label="`预览：${resultStatus ? '结果页' : '首页'}`" v-model="resultStatus"></v-switch>
              <h6>成功页面标题</h6>
              <v-text-field 
                label="页面标题" 
                v-model="pagetitle2_title_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <h6>成功页壹钱包Logo</h6>
              <div v-show="QYBicons_img_src">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(QYBicons_img_src)" alt="">
                </v-avatar>
                <v-chip label outline color="red">
                  <v-icon dark left>arrow_upward</v-icon>
                  预览壹钱包logo
                </v-chip>
                <v-divider></v-divider>
              </div>
              <v-btn
                :loading="loading3"
                @click.native="loader = 'loading3'"
                :disabled="loading3"
                class="blue-grey white--text jbtn-file"
              >
                上传壹钱包logo
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="SuccessLogo">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为150*40px</v-chip>
              <h6>成功页背景图片及颜色</h6>
              <div v-show="successBg_img_src">
                <v-avatar size="180px" tile slot="activator">
                  <img :src="convertImgUrl(successBg_img_src)" alt="">
                </v-avatar>
                <v-chip label outline color="red">
                  <v-icon dark left>arrow_upward</v-icon>
                  预览页面背景图
                </v-chip>
                <v-divider></v-divider>
              </div>
              <v-btn
                :loading="loading3"
                @click.native="loader = 'loading3'"
                :disabled="loading3"
                class="blue-grey white--text jbtn-file"
              >
                上传页面背景图
                <v-icon right dark>cloud_upload</v-icon>
                <input type="file" v-on:change="SuccessBg">
              </v-btn>
              <v-chip id="reds">建议图片尺寸为750*775px</v-chip>
              <sketch-picker v-model="successBC_body_bgColor" />
              <h6>成功页下载按钮文案及字体颜色</h6>
              <v-text-field 
                label="下载按钮文案"
                v-model="downloadYqb_div_content" 
                required
                counter=10
                maxlength=10
              ></v-text-field>
              <sketch-picker v-model="downloadYqb_div_color" />
              <v-text-field 
                label="下载按钮埋点" 
                v-model="downloadYqb_div_dataEvent" 
                required
                counter=5
                maxlength=5
              ></v-text-field>
              <h6>成功页下载按钮背景颜色</h6>
              <sketch-picker v-model="downloadYqb_div_bgColor" />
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
  name: 'registerSetting',
  data () {
    return {
      loader: null,
      loading3: false,
      substituteData: {},
      Bdcolor_body_bgColor: defaultColors,
      contP1_p_content:'',
      contP1_p_color:defaultColors,
      contP2_p_content:'',
      contP2_p_color:defaultColors,
      contP3_p_content:'',
      contP3_p_color:defaultColors,
      TPchild1_p_content:'',
      TPchild1_p_color:defaultColors,
      TPchild2_p_content:'',
      TPchild2_p_color:defaultColors,
      Nowprice_span_content:'',
      Nowpricenum_span_content:'',
      TPchild3_p_color:defaultColors,
      registerMods_div_bgColor:defaultColors,
      //otpboxshadowcolor:defaultColors,
      otpgetbtn_span_content:'',
      otpgetbtn_span_color:defaultColors,
      otpabccolors:defaultColors,
      regfont:'',
      reg_div_color:defaultColors,
      reg_div_bgColor:defaultColors,
      rulertitle_span_content:'',
      ruletitlecolor:defaultColors,
      ruletitle1_p_content:'',
      ruletitle1_p_color:defaultColors,
      rule1_pre_content:'',
      rule1_pre_color:defaultColors,
      ruletitle2_p_content:'',
      ruletitle2_p_color:defaultColors,
      rule2_pre_content:'',
      rule2_pre_color:defaultColors,
      tipbot:'',
      tipbot_p_color:defaultColors,
      pagetitle1_title_content:'',
      pagetitle2_title_content:'',
      reg_div_dataEvent:'',
      downloadYqb_div_dataEvent:'',
      pafsharmodule_div_dataShareCont:'',
      pafsharmodule_div_dataShareTitl:'',
      pafsharmodule_div_dataShareUrl:'',
      successBC_body_bgColor:defaultColors,
      downloadYqb_div_content:'',
      downloadYqb_div_color:defaultColors,
      downloadYqb_div_bgColor:defaultColors,
      Topbg_img_src: '',
      QYBicon_img_src: '',
      product_img_src: '',
      waysinfo_img_src: '',
      QRcode_img_src: '',
      pafsharmodule_div_dataSharePicUrl: '',
      QYBicons_img_src: '',
      successBg_img_src: '',
      resultStatus: false
    }
  },
  components: {
    'sketch-picker': Sketch
  },
  async created() {
    // this.resultStatus = false
    const pid = checkDataExistent({data: this.currentPid, storageName: 'currentPid'});
    const DBid = checkDataExistent({data: this.currentDBid, storageName: 'currentDBid'}) 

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
        case 'title':
          if(attr === 'content') {
            replaceObj['<title id="'+id+'"[\\\\s\\\\S]*?title>'] = {[attr]: substituteData[key]}
          }
          break
        case 'section':
          if(attr === 'bgColor') {
            replaceObj['<section id="'+id+'"[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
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
        case 'p':
          if(attr === 'content') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'color') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-color=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataLinkwords') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-linkwords=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataLink') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-link=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataAppsharecode') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-appsharecode=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataIntegral') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-integral=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataActivityid') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-activityid=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          if(attr === 'dataFreeactivityid') {
            replaceObj['<p id="'+id+'"[\\\\s\\\\S]*?data-freeactivityid=[\\\\s\\\\S]*?p>'] = {[attr]: substituteData[key]}
          }
          break
        case 'li':
          // error if li contain p like <li id="'+id+'"[\\\\s\\\\S]*?data-event=[\\\\s\\\\S]*?li>, Important
          if(attr === 'dataEvent') {
            replaceObj['<li id="'+id+'"[\\\\s\\\\S]*?data-event=[\\\\s\\\\S]*?>'] = {[attr]: substituteData[key]}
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
    const serverReplace = `(function({key, result, rawMatch, idGather, id}) {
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

    try {
      //get rules
      const { data: rulesData } = await this.$http.get(`api/getRules/${DBid}`)
      rulesData.map(({position, value}) => {
        this[position.substr(1)] = value;
      });
      // get attributes

      const { data } = await this.$http.get(`api/getAttributes/${DBid}`)
      console.log(data);
      data.map(({ position, value}) => {
        this[position.substr(1)] = value;
      })

      
    

    } catch (err){
      this.addNotification({msg: error,context: 'error'})
    }
  },
  beforeDestroy() {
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
    ])
  },
  watch: {
    loader () {
      const l = this.loader
      // this['loading3']
      this[l] = !this[l]

      setTimeout(() => (this[l] = false), 3000)

      this.loader = null
    },
    Bdcolor_body_bgColor() {
      this.handleUpdateSubstituteData({key:'#Bdcolor_body_bgColor', val:this.resolveColors(this.Bdcolor_body_bgColor)})
    },
    contP1_p_content() {
      this.handleUpdateSubstituteData({key:'#contP1_p_content', val:this.contP1_p_content})
    },
    contP1_p_color() {
      this.handleUpdateSubstituteData({key:'#contP1_p_color', val:this.resolveColors(this.contP1_p_color)})
    },
    contP2_p_content() {
      this.handleUpdateSubstituteData({key:'#contP2_p_content', val:this.contP2_p_content})
    },
    contP2_p_color() {
      this.handleUpdateSubstituteData({key:'#contP2_p_color', val:this.resolveColors(this.contP2_p_color)})
    },
    contP3_p_content() {
      this.handleUpdateSubstituteData({key:'#contP3_p_content', val:this.contP3_p_content})
    },
    contP3_p_color() {
      this.handleUpdateSubstituteData({key:'#contP3_p_color', val:this.resolveColors(this.contP3_p_color)})
    },
    TPchild1_p_content() {
      this.handleUpdateSubstituteData({key:'#TPchild1_p_content', val:this.TPchild1_p_content})
    },
    TPchild1_p_color() {
      this.handleUpdateSubstituteData({key:'#TPchild1_p_color', val:this.resolveColors(this.TPchild1_p_color)})
    },
    TPchild2_p_content() {
      this.handleUpdateSubstituteData({key:'#TPchild2_p_content', val:this.TPchild2_p_content})
    },
    TPchild2_p_color() {
      this.handleUpdateSubstituteData({key:'#TPchild2_p_color', val:this.resolveColors(this.TPchild2_p_color)})
    },
    Nowprice_span_content() {
      this.handleUpdateSubstituteData({key:'#Nowprice_span_content', val:this.Nowprice_span_content})
    },
    Nowpricenum_span_content() {
      this.handleUpdateSubstituteData({key:'#Nowpricenum_span_content', val:this.Nowpricenum_span_content})
    },
    TPchild3_p_color() {
      this.handleUpdateSubstituteData({key:'#TPchild3_p_color', val:this.resolveColors(this.TPchild3_p_color)})
    },
    registerMods_div_bgColor() {
      this.handleUpdateSubstituteData({key:'#registerMods_div_bgColor', val:this.resolveColors(this.registerMods_div_bgColor)})
    },
/*    otpboxshadowcolor(){
      this.handleUpdateSubstituteData({key:'#registerMods_div_boxshadowColor', val:this.resolveColors(this.otpboxshadowcolor)})
    },*/
    otpgetbtn_span_content() {
      this.handleUpdateSubstituteData({key:'#otpgetbtn_span_content', val:this.otpgetbtn_span_content})
    },
    otpgetbtn_span_color() {
      this.handleUpdateSubstituteData({key:'#otpgetbtn_span_color', val:this.resolveColors(this.otpgetbtn_span_color)})
//      this.handleUpdateSubstituteData({key:'#otpticker_span_color', val:this.resolveColors(this.otpabccolor)})
    },
    reg_div_content() {
      this.handleUpdateSubstituteData({key:'#reg_div_content', val:this.reg_div_content})
    },
    reg_div_color() {
      this.handleUpdateSubstituteData({key:'#reg_div_color', val:this.resolveColors(this.reg_div_color)})
    },
    reg_div_bgColor() {
      this.handleUpdateSubstituteData({key:'#reg_div_bgColor', val:this.resolveColors(this.reg_div_bgColor)})
    },
    rulertitle_span_content() {
      this.handleUpdateSubstituteData({key:'#rulertitle_span_content', val:this.rulertitle_span_content})
    },
    rulertitle_span_color() {
      this.handleUpdateSubstituteData({key:'#rulertitle_span_color', val:this.resolveColors(this.rulertitle_span_color)})
    },
    ruletitle1_p_content() {
      this.handleUpdateSubstituteData({key:'#ruletitle1_p_content', val:this.ruletitle1_p_content})
    },
    ruletitle1_p_color() {
      this.handleUpdateSubstituteData({key:'#ruletitle1_p_color', val:this.resolveColors(this.ruletitle1_p_color)})
    },
    ruletitle2_p_content() {
      this.handleUpdateSubstituteData({key:'#ruletitle2_p_content', val:this.ruletitle2_p_content})
    },
    ruletitle2_p_color() {
      this.handleUpdateSubstituteData({key:'#ruletitle2_p_color', val:this.resolveColors(this.ruletitle2_p_color)})
    },
    rule1_pre_content() {
      this.handleUpdateSubstituteData({key:'#rule1_pre_content', val:this.rule1_pre_content})
    },
    rule1_pre_color() {
      this.handleUpdateSubstituteData({key:'#rule1_pre_color', val:this.resolveColors(this.rule1_pre_color)})
    },
    rule2_pre_content() {
      this.handleUpdateSubstituteData({key:'#rule2_pre_content', val:this.rule2_pre_content})
    },
    rule2_pre_color() {
      this.handleUpdateSubstituteData({key:'#rule2_pre_color', val:this.resolveColors(this.rule2_pre_color)})
    },
    tipbot_p_content() {
      this.handleUpdateSubstituteData({key:'#tipbot_p_content', val:this.tipbot_p_content})
    },
    tipbot_p_color() {
      this.handleUpdateSubstituteData({key:'#tipbot_p_color', val:this.resolveColors(this.tipbot_p_color)})
    },
    pagetitle1_title_content() {
      this.handleUpdateSubstituteData({key:'#pagetitle1_title_content', val:this.pagetitle1_title_content})
    },
    // 埋点
    reg_div_dataEvent() {
      this.handleUpdateSubstituteData({key:'#reg_div_dataEvent', val:this.reg_div_dataEvent})
    },
    //分享
    pafsharmodule_div_dataShareCont() {
      this.handleUpdateSubstituteData({key:'#pafsharmodule_div_dataShareCont', val:this.pafsharmodule_div_dataShareCont})
    },
    pafsharmodule_div_dataShareTitl() {
      this.handleUpdateSubstituteData({key:'#pafsharmodule_div_dataShareTitl', val:this.pafsharmodule_div_dataShareTitl})
    },
    pafsharmodule_div_dataShareUrl() {
      this.handleUpdateSubstituteData({key:'#pafsharmodule_div_dataShareUrl', val:this.pafsharmodule_div_dataShareUrl})
    },
    //成功页
    pagetitle2_title_content() {
      this.handleUpdateSubstituteData({key:'#pagetitle2_title_content', val:this.pagetitle2_title_content})
    },
    successBC_body_bgColor() {
      this.handleUpdateSubstituteData({key:'#successBC_body_bgColor', val:this.resolveColors(this.successBC_body_bgColor)})
    },
    downloadYqb_div_bgColor() {
      this.handleUpdateSubstituteData({key:'#downloadYqb_div_bgColor', val:this.resolveColors(this.downloadYqb_div_bgColor)})
    },
    downloadYqb_div_color() {
      this.handleUpdateSubstituteData({key:'#downloadYqb_div_color', val:this.resolveColors(this.downloadYqb_div_color)})
    },
    downloadYqb_div_content() {
      this.handleUpdateSubstituteData({key:'#downloadYqb_div_content', val:this.downloadYqb_div_content})
    },
    downloadYqb_div_dataEvent() {
      this.handleUpdateSubstituteData({key:'#downloadYqb_div_dataEvent', val:this.downloadYqb_div_dataEvent})
    },
    resultStatus(){
      let previewResult = {
        type: 'CHANGE_RESULT_STATUS',
        resultStatus: this.resultStatus
      }
      this.changeResultStatus(previewResult);
    }
  },
  methods: {
    ...mapActions([
      'addNotification',
      'updateSubstituteData',
      'changeResultStatus'
    ]),
    handleUpdateSubstituteData({key, val}) {
      this.substituteData[key] = val
      this.updateSubstituteData({substituteData:this.substituteData})
    },
    resolveColors(colors) {
      if(this.$_.isString(colors)){
        return colors
      } else {
        const {rgba:{a,b,g,r}} = colors;
        return `rgba(${r},${g},${b},${a})`
      }
    },
    convertImgUrl(url){
      let id = this.currentPid ? this.currentPid : sessionStorage.getItem('currentPid');
      return `/static/projects/register-home/list/register-${id}/app/dist/${url}`;
    },
    fileSelected (e) {
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#Topbg_img_src',filterPath})
    },
    YQBfileSelected(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#QYBicon_img_src',filterPath})
    },
    productfileSelected(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#product_img_src',filterPath})
    },
    participationmode(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#waysinfo_img_src',filterPath})
    },
    qrcode(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#QRcode_img_src',filterPath})
    },
    shareIcon(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#pafsharmodule_div_dataSharePicUrl',filterPath})
    },
    //成功页
    SuccessLogo(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#QYBicons_img_src',filterPath})
    },
    SuccessBg(e){
      uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:'#successBg_img_src',filterPath})
    },
  }
}
</script>

<style>
h6{
}
#reds{
  color: red;
}
</style>

