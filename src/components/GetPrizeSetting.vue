<template>
<div>
   <v-list class="pt-0" dense>
    <form id="myForm">
      <v-subheader>领奖页面模块添加区</v-subheader>
      <v-expansion-panel>
        <v-expansion-panel-content >
          <div slot="header">是否需要联登</div>
          <v-card>
            <v-card-text>
              <v-switch label="是否需要联登" v-model="isOtherapplogin"></v-switch>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">导航栏标题文字</div>
          <v-card>
            <v-card-text>
              <v-text-field
                label="导航栏标题文字"
                v-model="pageTitle"
                required
                counter=20
                maxlength=20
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
          <div slot="header">上传头图</div>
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
        <v-expansion-panel-content>
          <div slot="header">上传图片或自定义卡片</div>
          <v-card>
            <v-card-text>
                <v-switch :label="`配置：${picsOrCards ? '上传详情图片' : '自定义卡片'}`" v-model="picsOrCards"></v-switch>
                <div v-if="picsOrCards">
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
                              预览第{{index+ 1}}张详情图片
                            </v-chip>
                          </div>
                          <v-btn
                            class="red white--text jbtn-file"
                            @click.native="Delpic({index:index,topic:'descPathList',areaList:'descUploadArr'})"
                          >删除第{{index+ 1}}上传区域</v-btn>
                          <v-btn
                            :loading="loading3"
                            @click.native="loader = 'loading3'"
                            :disabled="loading3"
                            class="blue-grey white--text jbtn-file"
                          >
                            上传第{{index+ 1}}张详情图片
                            <v-icon right dark>cloud_upload</v-icon>
                            <input type="file" v-on:change="uploadMulImg($event,index,'descPathList', 'descUploadArr')">
                          </v-btn>
                          <v-divider></v-divider>
                        </div>
                        <v-chip id="reds">建议图片尺寸为750*Npx</v-chip>

                        <v-btn color="orange" @click="addMoreUpload('descUploadArr')">增加一个上传按钮</v-btn>
                      </v-card-text>
                    </v-card>
                </div>
                <div v-if="!picsOrCards">
                  <v-card>
                    <v-card-text>

                        <div
                          v-for="(item, index) in cardListGather"
                          :key="index"
                          v-show="index === cardListGather.length -1"
                        >
                          <div v-show="selectedCard === 'A'">

                            <v-btn
                              :loading="loading3"
                              @click.native="loader = 'loading3'"
                              :disabled="loading3"
                              class="blue-grey white--text jbtn-file"
                            >
                              上传普通卡片图片
                              <v-icon right dark>cloud_upload</v-icon>
                              <input type="file" v-on:change="fileSelected($event, 'ACardBg')  ">
                            </v-btn>
                            <v-text-field
                              label="卡券金额"
                              :value="item.Anum"
                              @input="handleCardAttr($event,{attr: 'Anum' })"
                              required
                              counter=5
                              maxlength=5
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'AnumColor' })" />
                            <v-text-field
                              label="卡券名称"
                              :value="item.Atype"
                              @input="handleCardAttr($event,{attr: 'Atype' })"
                              required
                              counter=4
                              maxlength=4
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'AtypeColor' })" />
                            <v-text-field
                              label="卡券规则"
                              :value="item.Arule"
                              @input="handleCardAttr($event,{attr: 'Arule' })"
                              required
                              counter=9
                              maxlength=9
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'AruleColor' })" />

                          </div>
                          <div v-show="selectedCard === 'B'">
                            <v-btn
                              :loading="loading3"
                              @click.native="loader = 'loading3'"
                              :disabled="loading3"
                              class="blue-grey white--text jbtn-file"
                            >
                              上传普通卡片图片
                              <v-icon right dark>cloud_upload</v-icon>
                              <input type="file" v-on:change="fileSelected($event, 'BCardBg')  ">
                            </v-btn>
                            <v-text-field
                              label="卡券金额"
                              :value="item.Bnum"
                              @input="handleCardAttr($event,{attr: 'Bnum' })"
                              required
                              counter=5
                              maxlength=5
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'BnumColor' })" />
                            <v-text-field
                              label="金额单位"
                              :value="item.Bunit"
                              @input="handleCardAttr($event,{attr: 'Bunit' })"
                              required
                              counter=1
                              maxlength=1
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'BunitColor' })" />
                            <v-text-field
                              label="卡劵名称"
                              :value="item.Btype"
                              @input="handleCardAttr($event,{attr: 'Btype' })"
                              required
                              counter=4
                              maxlength=4
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'BtypeColor' })" />
                            <v-text-field
                              label="卡劵规则"
                              :value="item.Brule"
                              @input="handleCardAttr($event,{attr: 'Brule' })"
                              required
                              counter=9
                              maxlength=9
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'BruleColor' })" />
                          </div>
                          <div v-show="selectedCard === 'C'">
                            <v-btn
                              :loading="loading3"
                              @click.native="loader = 'loading3'"
                              :disabled="loading3"
                              class="blue-grey white--text jbtn-file"
                            >
                              上传卡片背景图片
                              <v-icon right dark>cloud_upload</v-icon>
                              <input type="file" v-on:change="fileSelected($event, 'CCardBg')  ">
                            </v-btn>
                            <v-text-field
                              label="卡劵金额"
                              :value="item.Cnum"
                              @input="handleCardAttr($event,{attr: 'Cnum' })"
                              required
                              counter=5
                              maxlength=5
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'CnumColor' })" />
                            <v-text-field
                              label="金额单位"
                              :value="item.Cunit"
                              @input="handleCardAttr($event,{attr: 'Cunit' })"
                              required
                              counter=1
                              maxlength=1
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'CunitColor' })" />
                            <v-text-field
                              label="卡劵名称"
                              :value="item.Ctype"
                              @input="handleCardAttr($event,{attr: 'Ctype' })"
                              required
                              counter=4
                              maxlength=4
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'CtypeColor' })" />
                            <v-text-field
                              label="卡劵规则"
                              :value="item.Crule"
                              @input="handleCardAttr($event,{attr: 'Crule' })"
                              required
                              counter=9
                              maxlength=9
                            ></v-text-field>
                            <sketch-picker :value="sketchDefaultColors" @input="handleCardAttr( resolveColors($event),{attr: 'CruleColor' })" />
                          </div>
                        </div>
                        <v-select
                          label="新增一张卡片"
                          required
                          @change="handleCardTypeSelector"
                          :items="cardSelectOptions"
                        ></v-select>
                        <v-btn color="orange" @click="clearCard">清空卡片列表</v-btn>
                        <p>卡片整体背景配置</p>
                        <sketch-picker v-model="cardBgColor" />
                    </v-card-text>
                  </v-card>
                </div>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">中奖信息配置</div>
          <v-card>
            <v-card-text>

              <v-expansion-panel>
                <v-expansion-panel-content v-for="(item,index) in listResultGather" :key="index"  hide-actions >
                  <div slot="header">{{`中奖${item.type}位置相关配置`}}</div>
                  <v-card>
                    <v-card-text>
                      <v-text-field
                        :label="`中奖${item.type}标题`"
                        :value="item.popupTitle"
                        @input="updatePrize($event,{type:`${item.type}`, attr:'popupTitle'})"
                        required
                        counter=25
                        maxlength=25
                      ></v-text-field>
                      <p>{{`配置中奖${item.type}标题颜色`}} </p>
                      <sketch-picker  :value="item.popupTitleColor" @input="handlePopupColor($event,item.type,'popupTitleColor')"  />


                      <v-text-field
                        :label="`中奖${item.type}内容`"
                        :value="item.popupContent"
                        @input="updatePrize($event,{type:`${item.type}`, attr:'popupContent'})"
                        textarea
                        counter=200
                        maxlength=200
                        multi-line
                      ></v-text-field>

                      <p>{{`配置中奖${item.type}内容颜色`}}</p>
                      <sketch-picker  :value="item.popupContentColor" @input="handlePopupColor($event,item.type,'popupContentColor')"  />
                      <v-text-field
                        :label="`中奖${item.type}按钮文字`"
                        :value="item.popupBtnWords"
                        @input="updatePrize($event,{type:`${item.type}`, attr:'popupBtnWords'})"
                        required
                        counter=12
                        maxlength=12
                      ></v-text-field>
                      <v-text-field
                        :label="`中奖${item.type}按钮链接`"
                        :value="item.popupBtnLinks"
                        @input="updatePrize($event,{type:`${item.type}`, attr:'popupBtnLinks'})"
                        required
                        counter=200
                        maxlength=200
                      ></v-text-field>

                      <p>{{`配置中奖${item.type}按钮文字颜色`}}</p>
                      <sketch-picker  :value="item.popupBtnWordsColor" @input="handlePopupColor($event,item.type,'popupBtnWordsColor')"  />
                      <br />
                      <p>{{`配置中奖${item.type}按钮背景颜色`}}</p>
                      <sketch-picker   :value="item.popupBtnBgColor" @input="handlePopupColor($event,item.type,'popupBtnBgColor')"  />
                      <v-switch :label="`预览：中奖${item.type}弹框`" v-model="defaultShowResult"  @change="handlePreviewShow($event,item.type)"></v-switch>
                    </v-card-text>
                  </v-card>
                </v-expansion-panel-content>
              </v-expansion-panel>
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">领取按钮</div>
          <v-card>
            <v-card-text>
              <v-text-field
                label="未中奖时按钮文字"
                v-model="unreceivedWords"
                required
                counter=12
                maxlength=12
              ></v-text-field>
              <v-text-field
                label="中奖后按钮文字"
                v-model="receivedWords"
                required
                counter=12
                maxlength=12
              ></v-text-field>
              <v-text-field
                label="中奖后按钮跳转链接"
                v-model="receivedUrl"
                required
                counter=200
                maxlength=200
              ></v-text-field>
              <v-text-field
                label="按钮埋点"
                v-model="receiveEventData"
                required
                counter=30
                maxlength=30
              ></v-text-field>
                      <br />
              <p>按钮文字颜色</p>
              <sketch-picker v-model="receiveColor" />
                      <br />
              <p>按钮背景颜色</p>
              <sketch-picker v-model="receiveBgColor" />
                      <br />
              <p>按钮阴影颜色</p>
              <sketch-picker v-model="receiveShadowColor" />
            </v-card-text>
          </v-card>
        </v-expansion-panel-content>
        <v-expansion-panel-content >
          <div slot="header">规则内容及颜色</div>
          <v-card>
            <v-card-text>
              <v-text-field
                label="规则内容"
                :value="rulesGather.popupContent"
                @input="updateRule($event,'popupContent')"
                textarea
                counter=200
                maxlength=200
                multi-line
              ></v-text-field>
              <sketch-picker :value="rulesGather.popupContentColor" @input="updateRule(resolveColors($event),'popupContentColor')" />
              <v-switch :label="`预览：规则弹框`" v-model="showRule"  ></v-switch>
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
  name: 'GetPrizeSetting',
  data () {
    return {
      loader: null,
      loading3: false,
      isOtherapplogin: false,
      pageTitle: '',

      substituteData: {},
      sketchDefaultColors:defaultColors,
      pageBgColor: defaultColors,
      cardBgColor: defaultColors,
      unreceivedWords:"立即领取",
      receivedWords:"已领过",
      receivedUrl:"http://www.baidu.com",
      receiveColor:defaultColors,
      receiveBgColor:defaultColors,
      receiveShadowColor:defaultColors,
      receiveEventData:"xpsuzwm7",
      allPopup: ["A","B","C","D","E","F","G","H","I","J"],
      showResultA: false,
      APrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultB: false,
      BPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultC: false,
      CPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultD: false,
      DPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultE: false,
      EPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultF: false,
      FPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultG: false,
      GPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultH: false,
      HPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultI: false,
      IPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},
      showResultJ: false,
      JPrizeGather:{ popupTitle:"A prize title", popupTitleColor:defaultColors, popupContent: "1.第一\n2.第二",popupContentColor:defaultColors ,popupBtnWords:"A prize btn",popupBtnLinks:"https://www.bing.com",popupBtnWordsColor:defaultColors,popupBtnBgColor:defaultColors},


      picsOrCards: true,
      topUploadArr: ["default"], // top upload show area
      descUploadArr: ["default"], // desc upload show area
      cardAddArr:["default"],
      selectedCard: "A",
      ACardBg:"",
      BCardBg:"",
      CCardBg:"",
      defaultShowResult: false,
      showRule: false,
      cardSelectOptions: [
        {
          value: 'A',
          text: '普通卡券'
        },
        {
          value: 'B',
          text: '￥卡券'
        },
        {
          value: 'C',
          text: '%卡券'
        },
      ],
      topPathList:"default_top01.jpg",
      descPathList: "default_desc.jpg",
      cardListGather: [],
      pageBgImg:"default_bg.jpg", // default background img

      rulesGather: { popupTitle:"活动规则",popupContent: "1.第一\n2.第二",popupContentColor: "#333"},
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


          replaceObj['("'+key+'":)[\\\\s\\\\S]?.*\\\\S("|\\\\}|\\\\]),'] = substituteData[key]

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
        // check attr.position and attr.value to set switch btn
        switch(position) {
          case 'cardListGather':
            if(value) this.picsOrCards = false
            break
          case 'APrizeGather':
          case 'BPrizeGather':
          case 'CPrizeGather':
          case 'DPrizeGather':
          case 'EPrizeGather':
          case 'FPrizeGather':
          case 'GPrizeGather':
          case 'HPrizeGather':
          case 'IPrizeGather':
          case 'JPrizeGather':
          case 'rulesGather':
            this[position] = JSON.parse(value)
            this[position].popupContent = this[position].popupContent.split("\\n").join("\n")
            break;
          default:
            this[position] = value
            break;
        }

      })


      // sync area
      this.topUploadArr.length =this.topPathList.split(",").length
      this.descUploadArr.length =this.descPathList.split(",").length

      this.handleUpdateSubstituteData({key:'topPathList', val:this.topPathList})
      this.handleUpdateSubstituteData({key:'descPathList', val:this.descPathList})

      // convert \n to newline
      // this.ruleWords = this.ruleWords.split("\\n").join("\n");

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

    isOtherapplogin(v) {
      if(v) this.handleUpdateSubstituteData({key:'otherAppLogin', val: 'need'})
      else this.handleUpdateSubstituteData({key:'otherAppLogin', val:''})
    },
    pageTitle() {
      this.handleUpdateSubstituteData({key:'pageTitle', val:this.pageTitle})
    },

    unreceivedWords() {
      this.handleUpdateSubstituteData({key:'unreceivedWords', val:this.unreceivedWords})
    },
    receivedWords() {
      this.handleUpdateSubstituteData({key:'receivedWords', val:this.receivedWords})
    },
    receivedUrl() {
      this.handleUpdateSubstituteData({key:'receivedUrl', val:this.receivedUrl})
    },
    receiveEventData() {
      this.handleUpdateSubstituteData({key:'receiveEventData', val:this.receiveEventData})
    },
    receiveColor() {
      this.handleUpdateSubstituteData({key:'receiveColor', val:this.resolveColors(this.receiveColor)})
    },
    receiveBgColor() {
      this.handleUpdateSubstituteData({key:'receiveBgColor', val:this.resolveColors(this.receiveBgColor)})
    },
    receiveShadowColor() {
      this.handleUpdateSubstituteData({key:'receiveShadowColor', val:this.resolveColors(this.receiveShadowColor)})
    },
    showRule(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'Rule'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultA(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'A'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultB(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'B'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultC(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'C'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultD(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'D'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultE(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'E'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultF(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'F'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultG(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'G'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultH(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'H'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultI(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'I'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    showResultJ(v) {
      if(v) this.handleUpdateSubstituteData({key:'showResultPopup',val:'J'})
      else this.handleUpdateSubstituteData({key:'showResultPopup',val:''})
    },
    picsOrCards(v) {
      if(v) {
        this.cardListGather = []
        this.handleUpdateSubstituteData({key:'cardListGather',val:JSON.stringify(this.cardListGather)})
      } else {
        this.descPathList = ""
        this.handleUpdateSubstituteData({key:'descPathList', val:this.descPathList})
      }
    },
    ACardBg(v) {
      this.handleCardAttr(v, {attr:"ACardBg"})
    },
    BCardBg(v) {
      this.handleCardAttr(v, {attr:"BCardBg"})
    },
    CCardBg(v) {
      this.handleCardAttr(v, {attr:"CCardBg"})
    },
    pageBgColor() {
      this.handleUpdateSubstituteData({key:'pageBgColor', val:this.resolveColors(this.pageBgColor)})
    },
    cardBgColor() {
      this.handleUpdateSubstituteData({key:'cardBgColor', val:this.resolveColors(this.cardBgColor)})
    },

    topPathList() {
      this.handleUpdateSubstituteData({key:'topPathList', val:this.topPathList})
    },
    descPathList() {
      this.handleUpdateSubstituteData({key:'descPathList', val:this.descPathList})
    },
  },
  computed: {
    ...mapGetters([
      'currentPid',
      'currentDBid',
    ]),
    listResultGather() {
      let resultList = []
      for(let i = 0; i < this.allPopup.length; i++) {
        this[`${this.allPopup[i]}PrizeGather`].type = this.allPopup[i]
        resultList.push(this[`${this.allPopup[i]}PrizeGather`])
      }

      return resultList
    },
    // convert topPathList to array
    topPreviewList() {
      return this.topPathList.split(",")
    },
    descPreviewList() {
      return this.descPathList.split(",")
    },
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
    handlePreviewShow(e,type) {
      switch(type) {
        case 'A':
          this.showResultA = e
          break
        case 'B':
          this.showResultB = e
          break
        case 'C':
          this.showResultC = e
          break
        case 'D':
          this.showResultD = e
          break
        case 'E':
          this.showResultE = e
          break
        case 'F':
          this.showResultF = e
          break
        case 'G':
          this.showResultG = e
          break
        case 'H':
          this.showResultH = e
          break
        case 'I':
          this.showResultI = e
          break
        case 'J':
          this.showResultJ = e
          break
      }
    },
    handleUpdateSubstituteData({key, val}) {
      this.substituteData[key] = val
      this.updateSubstituteData({substituteData:this.substituteData })
    },
    clearCard() {
      this.cardListGather = []
      this.handleUpdateSubstituteData({key:'cardListGather',val:JSON.stringify(this.cardListGather)})
    },
    handleCardTypeSelector(e) {
      this.selectedCard = e
      this.cardListGather.push({type:e})
    },
    handlePopupColor(e,type,attr) {
      this.updatePrize(this.resolveColors(e),{type, attr})
    },
    handleCardAttr(e, {attr}) {
      if(this.cardListGather.length === 0) return
      // update last
      this.cardListGather[this.cardListGather.length - 1][`${attr}`] = e
      this.handleUpdateSubstituteData({key:'cardListGather',val:JSON.stringify(this.cardListGather)})
    },
    updateRule(e,attr) {
      this.$set(this.rulesGather, `${attr}`,e)
      this.handleUpdateSubstituteData({key:`rulesGather`, val: JSON.stringify(this.rulesGather) })
    },
    updatePrize(e, {type, attr}) {
      this.$set(this[`${type}PrizeGather`], `${attr}`,e)
      this.handleUpdateSubstituteData({key:`${type}PrizeGather`, val: JSON.stringify(this[`${type}PrizeGather`]) })
    },
    addMoreUpload(arr) {
      // only use index in topUploadArr
      this[`${arr}`].push(Math.random())
    },
    ConvertPicPath(name) {
      if(!name) return
      const nameArr = name.split(",");
      return nameArr.map(v => {
        if (/^https?/.test(v)) return v;
        else
          return `${location.origin}${location.pathname
            .split("/")
            .slice(0, -1)
            .join("/")}/static/projects/getPrize-home/list/getPrize-${this.currentPid}/app/dist/img/${v}`;
      });
    },
    Delpic({index, topic, areaList} ) {
      let originArr = this[`${topic}`].split(",")

      // update img
      this[`${topic}`]= [...originArr.slice(0,index),...originArr.slice(index+1,originArr.length)].toString()

      // update preview
      this[`${areaList}`].splice(index,1)

    },
    async uploadMulImg(e, index, topic, areaArr) {
     const oldImgList = this.substituteData[`${topic}`] ?this.substituteData[`${topic}`] : ""
     this[`${topic}`] = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:`${topic}`,filterPath, isConfig:"on", replaceIndex:`${index}`, oldImgList,originList:this[`${topic}`] })

     // sync topUploadArr with topPathList
     this[`${areaArr}`].length = this[`${topic}`].split(",").length
    },
    async fileSelected (e, topic) {
      // fileSelected replaceIndex alway is 0
      this[`${topic}`] = await uploadFile({DBid:this.currentDBid,event:e,context:this,url:'/api/UploadImg',imgId:`${topic}`,filterPath, isConfig:"on", replaceIndex:`0`,originList:this[`${topic}`]})
    },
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

<style>
</style>
