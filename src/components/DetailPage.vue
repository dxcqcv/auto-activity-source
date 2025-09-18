<template>
  <v-app toolbar>
    <snackbar></snackbar>
    <v-navigation-drawer persistent light :mini-variant.sync="mini" v-model="drawer" overflow>

      <v-toolbar flat class="transparent">
        <v-list class="pa-0">

          <v-list-tile avatar tag="div">
            <v-list-tile-avatar>
              <v-icon large>dns</v-icon>
            </v-list-tile-avatar>
            <v-list-tile-content>
              <v-menu offset-y>
                <v-list-tile-title slot="activator">
                  <span>下载/发布</span>
                  <v-icon>arrow_drop_down</v-icon>
                </v-list-tile-title>
                <v-list>
                  <v-list-tile>
                    <v-list-tile-title @click="downloadPage">保存并下载</v-list-tile-title>
                  </v-list-tile>
                </v-list>
              </v-menu>

            </v-list-tile-content>
            <v-list-tile-action>
              <v-btn icon @click.native.stop="mini = !mini">
                <v-icon>chevron_left</v-icon>
              </v-btn>
            </v-list-tile-action>
          </v-list-tile>
        </v-list>
      </v-toolbar>

      <!-- 判断组件处 -->
      <lotteryNineSetting v-if="type == 0"></lotteryNineSetting>
      <registerSetting  v-if="type == 1"></registerSetting >
      <getPrizeSetting v-if="type == 2"></getPrizeSetting >
      <pureOTPSetting v-if="type == 3"></pureOTPSetting >
      <LegoSetting  v-if="type == 4"></LegoSetting >
      <demosSetting v-if="type == 66"></demosSetting>

    </v-navigation-drawer>
    <v-toolbar fixed class="indigo darken-4" dark>
      <v-toolbar-side-icon @click.native.stop="drawer = !drawer"></v-toolbar-side-icon>
      <v-toolbar-title>项目预览</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-side-icon class="hidden-sm-and-up"></v-toolbar-side-icon>
      <v-toolbar-items class="hidden-xs-and-down">
        <!-- <v-btn flat v-if="loginStatus" @click="routerTo('/editCode')">编辑源码</v-btn> -->
        <v-btn flat v-if="loginStatus" @click="handleDownloadSource">下载源码</v-btn>
        <v-btn flat v-if="loginStatus" @click="logout">退出开发者模式</v-btn>
        <login v-else @loginSuccess="loginHandler"></login>
        <v-btn flat>使用说明</v-btn>
        <v-btn flat @click.native="routerTo('/')">返回首页</v-btn>
      </v-toolbar-items>
    </v-toolbar>

    <main>
      <v-container fluid>
        <preview></preview>
        <v-layout v-if="globalLoading" >
          <v-flex >
            <globalMask  :globalLoading="globalLoading"></globalMask>
          </v-flex>
        </v-layout>
      </v-container>
    </main>
  </v-app>
</template>

<script>
import login from './Login.vue'
import snackbar from './Snackbar.vue'
import globalMask from './GlobalMask.vue'
import preview from './Preview.vue'
import { mapGetters, mapActions } from 'vuex'
import {filterPath} from '../helper/filterPath.js'
import checkDataExistent from '../helper/checkDataExistent.js'
// 组件引用处
import lotteryNineSetting from './LotteryNineSetting.vue'
import registerSetting from './RegisterSetting.vue'
import getPrizeSetting from './GetPrizeSetting.vue'
import pureOTPSetting from './PureOTPSetting.vue'
import LegoSetting from './LegoSetting.vue'
import demosSetting from './DemosSetting.vue'

// 添加组件处
export default {
  components: {
    login,
    snackbar,
    globalMask,
    preview,
    getPrizeSetting,
    registerSetting,
    lotteryNineSetting,
    pureOTPSetting,
LegoSetting ,
    demosSetting
  },
  data () {
    return {
      globalLoading: false,
      drawer: true,
      mini: false,
      right: null,
      type: null
    }
  },
  created() {
    // scroll to top first
    document.documentElement.scrollTop = 0
    // init needWraning
    sessionStorage.setItem('needWraning', 1)

    // check type
    this.type = checkDataExistent({data: this.currentType, storageName: 'currentType'})


  },
  mounted() {
      // console.dir(this.$route.query);
    window.onbeforeunload = () => {
      const needWraning = sessionStorage.getItem('needWraning')
      // return is no wraning
      if(needWraning === '0') return
      // if substitute data is empty do not show warnning
      if(this.$_.isEmpty(this.substituteData)) return
      return 'Remind user to save the project.'
    }



  },
  beforeDestroy() {
  },
  computed: {
    ...mapGetters([
      'loginStatus',
      'currentType',
      'currentDBid',
      'currentPid',
      'substituteData'
    ]),
  } ,
  methods: {
    ...mapActions([
      'logout',
      'addNotification'
    ]),
    handleDownloadSource() {
      sessionStorage.setItem('needWraning', 0)
      // close slider
      this.drawer = false
      // show loading
      this.globalLoading = true
      const path = filterPath(sessionStorage.getItem('url'))
      this.$http.post('/auth/downloadSource', {
              path,
              token: sessionStorage.getItem('login-token')
          }
      )
        .then(({data}) => {
          window.location.assign(data);
          // hide loading
          this.globalLoading = false
          // already saved all data
          sessionStorage.setItem('updatedSubstituteData', 0)
        })
        .catch(err => {
          this.globalLoading = false
          console.log(err)
          this.addNotification({msg: err,context: 'error'})
        })
    },
    routerTo (path) {
      let isSure = true
      const isUpdatedSubstituteData = sessionStorage.getItem('updatedSubstituteData')
      if(isUpdatedSubstituteData === '0') {
        this.$router.push(path)
        return
      }
      if(!this.$_.isEmpty(this.substituteData)) {
        isSure = confirm('离开将失去未保存下载的更新，是否确认离开')
      }
      if(isSure) {
        this.$router.push(path)
      }
    },


    downloadPage() {
      sessionStorage.setItem('needWraning', 0)
      // close slider
      this.drawer = false
      // show loading
      this.globalLoading = true
      const path = filterPath(sessionStorage.getItem('url'))
      if(!path) {
        this.addNotification({msg: '没有项目路径',context: 'error'})
        this.globalLoading = false
        return
      }
      const type = path.split('-')[0]
      let replaceFiles = [], noIds = false

      // 指定替换文件处
      switch(type) {
        case 'lotteryNine':
          replaceFiles.push('index.html')
          // replaceFiles.push('index.html', 'other.html')
          if(this.substituteData['#btnWords_p_dataFreeactivityid'] === '' && this.substituteData['#btnWords_p_dataActivityid'] === '') {
            noIds = true
          }
          break
        case 'register':
          replaceFiles.push('index.html','download.html')
          break
        case 'getPrize':
          // replaceFiles.push('index.html')
          replaceFiles.push('config.json')
          break
        case 'pureOTP':
          replaceFiles.push('config.json')
          break
        case 'lego':
          replaceFiles.push('config.json')
          break
        case 'demos':
          replaceFiles.push('index.html')
          break
      }
      if(noIds) {
        this.addNotification({msg: '没有活动ID和免费活动ID',context: 'error'})
        this.globalLoading = false
        return
      }
      // get server func
      const serverMatch = sessionStorage.getItem('serverMatch')
      const serverReplace = sessionStorage.getItem('serverReplace')

      const data = {
        path,
        substituteData: this.substituteData,
        DBid: this.currentDBid,
        serverMatch,
        serverReplace,
        replaceFiles
      }
      this.$http.post('/api/downloadProject', data)
        .then(({data}) => {
          window.location.assign(data);
          // hide loading
          this.globalLoading = false
          // already saved all data
          sessionStorage.setItem('updatedSubstituteData', 0)
        })
        .catch(err => {
          this.globalLoading = false
          console.log(err)
          this.addNotification({msg: err,context: 'error'})
        })
    },
    loginHandler() {
        // this.$router.push('editCode')
    }
  }
}
</script>

<style lang="stylus">
.title
  box-shadow 0 0 15px #39c
  border 2px solid red

.jbtn-file
  cursor pointer
  position relative
  overflow hidden

.jbtn-file input[type=file]
  position absolute
  top 0
  right 0
  min-width 100%
  min-height 100%
  font-size 100px
  text-align right
  opacity 0
  outline none
  cursor inherit
  display block
</style>
