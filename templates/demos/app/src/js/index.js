import '../css/index.styl';

// polyfill es6
import 'babel-polyfill';

// check mobile version
import MobileDetect from 'mobile-detect'
const md = new MobileDetect(window.navigator.userAgent)

import Vue from 'vue'

// ajax
import Axios from 'axios'
Axios.defaults.withCredentials = true
Axios.defaults.timeout = 5000 
Vue.prototype.$http = Axios

// import img
const reqImg = require.context('../img', false, /\.(jpg|png)$/)
reqImg.keys().forEach(reqImg)

// close loding after js done
function endLoading() {
  const preloading = document.getElementById('preloading')
  const appEl = document.getElementById('app')
  preloading.style.display = 'none'
  appEl.style.display = 'block'
}


const app = new Vue({
  el: '#app',
  data: {
    mtp: {
      test: ['https://test2-mobile.stg.1qianbao.com','https://test2-d2.stg.1qianbao.com'],
      pro: ['https://mobile.1qianbao.com', `${window.location.origin}`]
    },
    appId: '100001',
    totalToast: [],
    toastWords: '',
    toastShow: false,
  },
  computed: {
    host() { return window.location.host },
    activityId() {
      return this.$refs.btnWords.dataset.activityid
    },
    freeActivityId() {
      return this.$refs.btnWords.dataset.freeactivityid
    },
    appShareCode() {
      return this.$refs.btnWords.dataset.appsharecode
    },
    resultLink() {
      return this.$refs.btnWords.dataset.link
    },
    subtractIntegral() {
      return this.$refs.btnWords.dataset.integral
    },
    MTPURLmobile() {
      const testCB = () => this.mtp['test'][0]
      const proCB = () => this.mtp['pro'][0]
      return this.env({testCB,proCB})
    },
    MTPURLd2() {
      const testCB = () => this.mtp['test'][1]
      const proCB = () => this.mtp['pro'][1]
      return this.env({testCB,proCB})
    }
  },
  watch: {
  },
  filters: {
  },
  created() {
    // change elements
    const self = this
    function receiveMessage({data}) {
      // Do we trust the sender of this message?
      // if (event.origin !== `${location.origin}` || event.origin === `http://${location.hostname}:3000`) {
        // alert(JSON.stringify(data))
      // if (event.origin !== "http://localhost:3322") {
      // if (event.origin !== "http://10.59.30.195:4155") {
        // console.log(data)
      // if (event.origin !== "http://localhost:3322" && event.origin !== "http://10.59.30.195:4155") {
      //   return
      // } 
      if (event.origin === "http://localhost:3322" 
        || event.origin === "http://localhost:4155" 
        || event.origin === "http://localhost:6155" 
        || event.origin === "http://10.59.30.195:4155"
        || event.origin === "http://10.59.30.195:6155"
      ) {
          // alert(JSON.stringify(data))
        Object.keys(data).map(key => {
          let name
          if(key.indexOf('#') === 0) name = key.substring(1) 
          else {
            console.log('no replacment method in template')
            return 
          } 
          // callbacks[name](data[key])
          if(name === 'pageTitle_title_content') {
            document.getElementById('pageTitle').innerHTML = data[key]
          } else {
            self[name](data[key])
          }
        })
        event.source.postMessage("hi there yourself!  the secret response " +
          "is: rheeeeet!",
          event.origin);
      } else {
        window.removeEventListener('message', receiveMessage, false)
      }
    }

    window.addEventListener("message", receiveMessage, false);

    // console in mobile
    const testCB = () => {
      var src = '//cdn.jsdelivr.net/npm/eruda';
      // if (!/eruda=true/.test(window.location) && localStorage.getItem('active-eruda') != 'true') return;
      document.write('<scr' + 'ipt src="' + src + '"></scr' + 'ipt>');
      document.write('<scr' + 'ipt>eruda.init();</scr' + 'ipt>');
    } 
    const proCB = () => '' 
    this.env({testCB, proCB })  
  },
  
  mounted() {
    if(md.version('Android') < 4.4) {
      alert('你的安卓版本太低，请升级至安卓4.4及以上，谢谢')
      endLoading()
      return
    }
    if(md.version('iOS') < 8) {
      alert('你的IOS版本太低，请升级至IOS8及以上，谢谢')
      endLoading()
      return
    }
   if(location.origin === "http://localhost:3322" 
      || location.origin === "http://localhost:4155" 
      || location.origin === "http://localhost:3000" 
      || location.origin === "http://172.20.36.225:3000" 
      || location.origin === "http://192.168.2.7:3000" 
      || location.origin === "http://localhost:6155" 
      || location.origin === "http://10.59.30.195:4155"
      || location.origin === "http://10.59.30.195:6155"
    ) {
      endLoading()
    } else {
      this.initPage()
    }

  },
  methods: {
    // 判断环境
    env({testCB, proCB}) {
      switch(this.host) {
        case 'test2-d2.stg.1qianbao.com':
        case 'test3-d2.stg.1qianbao.com':
        case 'test5-d2.stg.1qianbao.com':
        case 'test2-d.stg.1qianbao.com':
        case 'test3-d.stg.1qianbao.com':
        case 'test5-d.stg.1qianbao.com':
        case '127.0.0.1:3000':
        case 'localhost:3000':
        case '127.0.0.1:3322':
        case 'localhost:3322':
          return testCB() 
          break
        default:
          return proCB() 
      }
    },
    async initPage() {
      try {
        if(window.YiQianBao === undefined) {
          setTimeout(this.initPage, 200)
          return
        }

        const freeChanceData = {
          appId: this.appId,
          activityId: this.freeActivityId,
        }

        const {
          status: activityTimeStatus,
          data: {
            resultCode: activityTimeResultCode,
            resultMsg: activityTimeResultMsg,
            status: activityTimeDataStatus
          }
        }
        = await this.handleMTPRequest({url:'op_omp_query_activity', data:freeChanceData})


        if(activityTimeStatus !== 200 || activityTimeResultCode !== '1000') {
          endLoading()
          this.totalToast.push('网络不佳，刷新一下吧')
          return
        } 

        //DA:待审核 DS:待上线 YJ:已结束 CG：草稿 YF:已作废 ZT:暂停 DJ:审核拒绝
        if(activityTimeDataStatus == 'YS') { // 待上线和已上线
        } else if (activityTimeDataStatus == 'DA') {
          endLoading()
          this.showBeginStatus()
        } else if (activityTimeDataStatus == 'YJ') {
          endLoading()
          this.showEndStatus()
        } else if(activityTimeDataStatus == 'DS') {
          endLoading()
          this.showBeginStatus()
        } else {
          endLoading()
          this.showBeginStatus()
        }
        
      } catch (error) {
        endLoading()
        this.totalToast.push('网络不佳，刷新一下吧')
        return
      }
    },
    // 发送MTP请求
    handleMTPRequest({url, data}) {
      return this.$http.post(`${this.MTPURLmobile}/mtp-web/h5/${url}.json`, data)
    },
    // 预览图片路径
    myImg_img_src(data) {
      this.$refs.myImg.src = data
    },
    // 预览文字背景颜色
    myText_h1_bgColor(data) {
      this.$refs.myText.style.backgroundColor = data
    },
    // 预览文字内容
    myText_h1_content(data) {
      this.$refs.myText.innerHTML = data
    },
    // 预览文字颜色
    myText_h1_color(data) {
      this.$refs.myText.style.color = data
    },
    // 预览文字data-words属性
    myText_h1_dataWords(data) {
      this.$refs.myText.dataset.words = data
    },
  }
})
