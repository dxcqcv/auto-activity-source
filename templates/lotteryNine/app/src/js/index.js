import "../css/index.styl";

// import 'babel-polyfill'

import MobileDetect from "./helpers/MobileDetect";
const md = MobileDetect(window.navigator.userAgent);

import Vue from "vue";

import Axios from "axios";
Axios.defaults.withCredentials = true;
// Axios.defaults.timeout = 5000
Axios.defaults.timeout = 15000;

Vue.prototype.$http = Axios;

// import {TweenMax, TimelineLite} from 'gsap'
// import img
const reqImg = require.context("../img", false, /\.(jpg|png)$/);
reqImg.keys().forEach(reqImg);

function endLoading() {
  // close loding after js done
  const preloading = document.getElementById("preloading");
  const appEl = document.getElementById("app");
  preloading.style.display = "none";
  appEl.style.display = "block";
}

const app = new Vue({
  el: "#app",
  data: {
    mtp: {
      test: [
        "https://test2-mobile.stg.1qianbao.com",
        "https://test2-d2.stg.1qianbao.com"
      ],
      pro: ["https://mobile.1qianbao.com", `${window.location.origin}`]
    },
    mzone: {
      test: ["https://test2-mzone.stg.yqb.com/mzone-http"],
      pro: ["https://mzone.yqb.com/mzone-http"]
    },
    // appId: '100001',
    totalIntegral: "--",
    isActivityID: null,
    freeChance: null,
    integralChance: null,
    antiCheatVerifyNo: "",
    antiCheatVerifyResult: "",
    resultSrc: "",
    resultWords: "",
    resultLinkWords: "",
    isDown: false,
    rulesShow: true,
    prizeTo: -1,
    loopId: null,
    isResultBtnDown: false,
    totalToast: [],
    toastWords: "",
    toastShow: false,
    showMask: false,
    statusBegin: false,
    statusEnd: false,
    showResultLink: false,
    showResultWithoutLink: false,
    showStatus: false,
    showType: "",
    savedStartWords: "",
    initSpeed: 200,
    lotterySpeed: 0,
    accelerated: 30,
    finalAccelerated: 40,
    lastPrize: -1,
    isFirstTimeLottery: true,
    delayShow: 500
  },
  computed: {
    appId() {
      return isBrowser();
    },
    host() {
      return window.location.host;
    },
    // 联登
    otherAppLogin() {
      return this.$refs.btnWords.dataset.otherapplogin;
    },
    activityId() {
      return this.$refs.btnWords.dataset.activityid;
    },
    freeActivityId() {
      return this.$refs.btnWords.dataset.freeactivityid;
    },
    appShareCode() {
      return this.$refs.btnWords.dataset.appsharecode;
    },
    resultLink() {
      return this.$refs.btnWords.dataset.link;
    },
    subtractIntegral() {
      return this.$refs.btnWords.dataset.integral;
    },
    mzoneMTPURL() {
      const testCB = () => this.mzone["test"][0];
      const proCB = () => this.mzone["pro"][0];
      return this.env({ testCB, proCB });
    },
    MTPURLmobile() {
      const testCB = () => this.mtp["test"][0];
      const proCB = () => this.mtp["pro"][0];
      return this.env({ testCB, proCB });
    },
    MTPURLd2() {
      const testCB = () => this.mtp["test"][1];
      const proCB = () => this.mtp["pro"][1];
      return this.env({ testCB, proCB });
    }
  },
  watch: {
    toastShow(val) {
      if (val) {
        setTimeout(() => {
          this.toastShow = false;
          this.removeToast();
          if (this.isDown) {
            // restore start btn
            this.isDown = false;
          }
        }, 2000);
      }
    },
    totalToast(val) {
      if (this.totalToast.length > 0) {
        this.toastWords = this.totalToast[0];
        this.toastShow = true;
      }
    },
    rulesShow(val) {
      if (val === true) {
        setTimeout(() => {
          document.documentElement.scrollTop =
            document.documentElement.scrollHeight;
          document.body.scrollTop = document.body.scrollHeight;
        }, 0);
      }
    }
  },
  filters: {
    formatNum(num) {
      return num === "--"
        ? "--"
        : num.toString().replace(/(\d)(?=(\d{3})+$)/g, "$1,");
    },
    initNum(num) {
      return num === null ? "--" : num;
    }
  },
  created() {
    // init lottery speed
    this.lotterySpeed = this.initSpeed;
    // change elements
    const self = this;
    function receiveMessage({ data }) {
      if (
        event.origin === "http://localhost:3322" ||
        event.origin === "http://localhost:4155" ||
        event.origin === "http://localhost:6155" ||
        event.origin === "http://10.59.17.110:6155" ||
        event.origin === "http://10.59.17.110:4155" ||
        event.origin === "http://10.59.17.119:4155" ||
        event.origin === "http://10.59.17.119:6155"
      ) {
        // alert(JSON.stringify(data))
        Object.keys(data).map(key => {
          let name;
          if (key.indexOf("#") === 0) name = key.substring(1);
          else {
            console.log("no replacment method in template");
            return;
          }
          // callbacks[name](data[key])
          if (name === "pageTitle_title_content") {
            document.getElementById("pageTitle").innerHTML = data[key];
          } else {
            self[name](data[key]);
          }
        });
        // event.source.postMessage(
        //   "hi there yourself!  the secret response " + "is: rheeeeet!",
        //   event.origin
        // );
      } else {
        window.removeEventListener("message", receiveMessage, false);
      }
    }

    window.addEventListener("message", receiveMessage, false);

    // console in mobile
    const testCB = () => {
      var src = "//cdn.jsdelivr.net/npm/eruda";
      // if (!/eruda=true/.test(window.location) && localStorage.getItem('active-eruda') != 'true') return;
      document.write("<scr" + 'ipt src="' + src + '"></scr' + "ipt>");
      document.write("<scr" + "ipt>eruda.init();</scr" + "ipt>");
    };
    const proCB = () => "";
    this.env({ testCB, proCB });
  },

  mounted() {
    // if (md.version("Android") < 5.1) {
    if (md.type === "Android" && md.num < 5.1) {
      const under5BtnWords = "calc(50% - 15px)";
      this.$refs.linkResultBtn.style.top = under5BtnWords;
      this.$refs.noLinkResultBtn.style.top = under5BtnWords;
      this.$refs.ribbon.map(r => (r.style.opacity = 0));
      this.$refs.rulesTitleArrow.style.left = "calc(50% - 9px)";
    }
    // if (md.version("Android") < 4.4) {
    if (md.type === "Android" && md.num < 4.4) {
      alert("你的安卓版本太低，请升级至安卓4.4及以上，谢谢");
      endLoading();
      return;
    }
    // if (md.version("iOS") < 8) {
    if (md.type === "iOS" && md.num < 8) {
      alert("你的IOS版本太低，请升级至IOS8及以上，谢谢");
      endLoading();
      return;
    }
    // save start words
    this.savedStartWords = this.$refs.btnWords.textContent;
    // check activity id
    if (this.activityId) this.isActivityID = true;
    if (
      location.origin === "http://localhost:3322" ||
      location.origin === "http://localhost:4155" ||
      location.origin === "http://localhost:3000" ||
      location.origin === "http://172.20.36.225:3000" ||
      location.origin === "http://172.20.50.191:3000" ||
      location.origin === "http://192.168.2.7:3000" ||
      location.origin === "http://localhost:6155" ||
      location.origin === "http://10.59.17.110:6155" ||
      location.origin === "http://10.59.17.110:4155" ||
      location.origin === "http://10.59.17.119:4155" ||
      location.origin === "http://10.59.17.119:6155"
    ) {
      endLoading();
    } else {
      this.initPage();
    }
  },
  methods: {
    env({ testCB, proCB }) {
      switch (this.host) {
        case "test2-d2.stg.1qianbao.com":
        case "test3-d2.stg.1qianbao.com":
        case "test5-d2.stg.1qianbao.com":
        case "test2-d.stg.1qianbao.com":
        case "test3-d.stg.1qianbao.com":
        case "test5-d.stg.1qianbao.com":
        case "127.0.0.1:3000":
        case "localhost:3000":
        case "127.0.0.1:3322":
        case "localhost:3322":
          return testCB();
        default:
          return proCB();
      }
    },
    async initPage() {
      try {
        if (window.YiQianBao === undefined) {
          setTimeout(this.initPage, 200);
          return;
        }

        // config native header
        callNativeHeader();

        // const appAndActivityData = {
        //   appId: this.appId,
        //   activityId: this.activityId,
        // }

        const freeChanceData = {
          appId: this.appId,
          activityId: this.freeActivityId
        };
        const integralChanceData = {
          appId: this.appId,
          activityId: this.activityId
        };

        /* optimize************************/
        let requireAPIs;
        if (!this.freeActivityId && !this.activityId) {
          endLoading();
          this.totalToast.push("无活动ID，系统异常，请退出重试");
          return;
        }

        // 联登
        if (!!this.otherAppLogin) {
          const mzoneUrl = `${this.mzoneMTPURL}/token/yqb.json`;
          const mzoneData = {
            deviceId: randomString(),
            appId: "100001"
          };
          const {
            data: {
              data: { token }
            }
          } = await this.$http.post(mzoneUrl, mzoneData);

          const cookieUrl = "op_apply_internal_h5_cookie_by_token";
          const cookieData = {
            appId: this.appId,
            token
          };

          await this.$http.post(
            `${this.MTPURLmobile}/mtp-web/h5/${cookieUrl}.json`,
            cookieData
          );
        }

        // 纯资格抽
        if (!!this.freeActivityId && !this.activityId) {
          requireAPIs = [
            // 活动状态
            "op_omp_query_activity",
            // 查询积分
            "op_omp_query_activity_integral",
            // 查询免费抽奖次数
            // API文档在权益接口查询
            "op_query_user_rights"
          ];
          var [
            {
              status: activityTimeStatus,
              data: {
                resultCode: activityTimeResultCode,
                resultMsg: activityTimeResultMsg,
                status: activityTimeDataStatus
              }
            },
            {
              status: activityIntegralStatus,
              data: {
                resultCode: activityIntegralResultCode,
                resultMsg: activityIntegralResultMsg,
                totalIntegral: activityIntegralTotalIntegral
              }
            },
            {
              status: freeChanceStatus,
              data: {
                resultCode: freeChanceResultCode,
                resultMsg: freeChanceResultMsg,
                available: freeChanceAvailable
              }
            }
          ] = await Promise.all(
            requireAPIs.map(url => {
              switch (url) {
                case "op_omp_query_activity":
                  return this.handleMTPRequest({ url, data: freeChanceData });
                case "op_omp_query_activity_integral":
                  return this.handleMTPRequest({ url, data: freeChanceData });
                case "op_query_user_rights":
                  return this.handleMTPRequest({ url, data: freeChanceData });
              }
            })
          );
        }

        // 纯积分抽
        if (!this.freeActivityId && !!this.activityId) {
          requireAPIs = [
            // 活动状态
            "op_omp_query_activity",
            // 查询积分
            "op_omp_query_activity_integral",
            // 积分抽奖次数查询
            "op_omp_query_available_draw_times"
          ];
          var [
            {
              status: activityTimeStatus,
              data: {
                resultCode: activityTimeResultCode,
                resultMsg: activityTimeResultMsg,
                status: activityTimeDataStatus
              }
            },
            {
              status: activityIntegralStatus,
              data: {
                resultCode: activityIntegralResultCode,
                resultMsg: activityIntegralResultMsg,
                totalIntegral: activityIntegralTotalIntegral
              }
            },
            {
              status: integralChanceStatus,
              data: {
                resultCode: integralChanceResultCode,
                resultMsg: integralChanceResultMsg,
                times: integralChanceTimes
              }
            }
          ] = await Promise.all(
            requireAPIs.map(url => {
              switch (url) {
                case "op_omp_query_activity":
                  return this.handleMTPRequest({
                    url,
                    data: integralChanceData
                  });
                case "op_omp_query_activity_integral":
                  return this.handleMTPRequest({
                    url,
                    data: integralChanceData
                  });
                case "op_omp_query_available_draw_times":
                  return this.handleMTPRequest({
                    url,
                    data: integralChanceData
                  });
              }
            })
          );
        }

        // 积分+资格抽
        if (!!this.freeActivityId && !!this.activityId) {
          requireAPIs = [
            // 活动状态
            "op_omp_query_activity",
            // 查询积分
            "op_omp_query_activity_integral",
            // 查询免费抽奖次数
            // API文档在权益接口查询
            "op_query_user_rights",
            // 积分抽奖次数查询
            "op_omp_query_available_draw_times"
          ];
          var [
            {
              status: activityTimeStatus,
              data: {
                resultCode: activityTimeResultCode,
                resultMsg: activityTimeResultMsg,
                status: activityTimeDataStatus
              }
            },
            {
              status: activityIntegralStatus,
              data: {
                resultCode: activityIntegralResultCode,
                resultMsg: activityIntegralResultMsg,
                totalIntegral: activityIntegralTotalIntegral
              }
            },
            {
              status: freeChanceStatus,
              data: {
                resultCode: freeChanceResultCode,
                resultMsg: freeChanceResultMsg,
                available: freeChanceAvailable
              }
            },
            {
              status: integralChanceStatus,
              data: {
                resultCode: integralChanceResultCode,
                resultMsg: integralChanceResultMsg,
                times: integralChanceTimes
              }
            }
          ] = await Promise.all(
            requireAPIs.map(url => {
              switch (url) {
                case "op_omp_query_activity":
                  return this.handleMTPRequest({
                    url,
                    data: integralChanceData
                  });
                case "op_omp_query_activity_integral":
                  return this.handleMTPRequest({
                    url,
                    data: integralChanceData
                  });
                case "op_query_user_rights":
                  return this.handleMTPRequest({ url, data: freeChanceData });
                case "op_omp_query_available_draw_times":
                  return this.handleMTPRequest({
                    url,
                    data: integralChanceData
                  });
              }
            })
          );
        }
        /* optimize************************/
        // alert("activityTimeResultCode");
        // alert(activityTimeResultCode);
        // alert("activityIntegralResultCode");
        // alert(activityIntegralResultCode);
        // alert("freeChanceResultCode");
        // alert(freeChanceResultCode);
        // alert("integralChanceResultCode");
        // alert(integralChanceResultCode);

        if (activityTimeStatus !== 200 || activityTimeResultCode !== "1000") {
          endLoading();
          this.totalToast.push("网络不佳，刷新一下吧");
          // this.totalToast.push(`${activityTimeResultCode} ${activityTimeResultMsg}，请稍后再试`)
          return;
        }

        // DA:待审核 DS:待上线 YJ:已结束 CG：草稿 YF:已作废 ZT:暂停 DJ:审核拒绝
        if (activityTimeDataStatus == "YS") {
          // 待上线和已上线
        } else if (activityTimeDataStatus == "DA") {
          endLoading();
          this.showBeginStatus();
          // this.totalToast.push('别着急，活动还在准备中')
        } else if (activityTimeDataStatus == "YJ") {
          endLoading();
          this.showEndStatus();
          // this.totalToast.push('好遗憾，活动已经结束啦')
        } else if (activityTimeDataStatus == "DS") {
          endLoading();
          this.showBeginStatus();
          // this.totalToast.push('别着急，活动还在准备中')
        } else {
          endLoading();
          this.showBeginStatus();
          // this.totalToast.push('网络不佳，刷新一下吧')
        }

        if (activityIntegralStatus !== 200) {
          endLoading();
          this.totalToast.push("网络不佳，刷新一下吧");
          // this.totalToast.push(`${activityIntegralResultCode} ${activityIntegralResultMsg}，请稍后再试`)
          return;
        }

        // 绑定万里通
        if (activityIntegralResultCode === "1502") {
          endLoading();
          if (window.YiQianBao !== undefined) {
            this.handleWLT();
          } else {
            endLoading();
            // this.totalToast.push(`没有window.YiQianBao，请在APP内打开`)
            this.totalToast.push(`请在壹钱包内打开`);
            return;
          }
        }

        if (activityIntegralResultCode === "1000") {
          this.totalIntegral = activityIntegralTotalIntegral;
        } else if (
          activityIntegralResultCode !== "1000" &&
          activityIntegralResultCode !== "1502"
        ) {
          endLoading();
          this.totalToast.push("网络不佳，刷新一下吧");
        }

        if (this.freeActivityId) {
          if (freeChanceStatus !== 200 || freeChanceResultCode !== "1000") {
            endLoading();
            this.totalToast.push("网络不佳，刷新一下吧");
            // this.totalToast.push(`${freeChanceResultCode} ${freeChanceResultMsg}，请稍后再试`)
            return;
          }
          if (freeChanceAvailable < 0) {
            endLoading();
            // this.totalToast.push(`你已无抽奖机会，请稍后再试~`)
            this.totalToast.push(`没有免费抽奖资格`);
            return;
          }
          this.freeChance = Number(freeChanceAvailable);

          // && interage
          if (this.freeChance > 0 && !!this.activityId) {
            this.$refs.btnWords.textContent = "免费抽奖";
          }
        }

        if (this.activityId) {
          if (
            integralChanceStatus !== 200 ||
            integralChanceResultCode !== "1000"
          ) {
            endLoading();
            this.totalToast.push("网络不佳，刷新一下吧");
            // this.totalToast.push(`${integralChanceResultCode} ${integralChanceResultMsg}，请稍后再试`)
            return;
          }
          if (integralChanceTimes < 0) {
            endLoading();
            this.totalToast.push(`你已无抽奖机会`);
            return;
          }
          this.integralChance = integralChanceTimes;
        }

        endLoading();
        // get anti request
        this.getAnti();
      } catch (error) {
        endLoading();
        this.totalToast.push("网络不佳，刷新一下吧");
        // this.totalToast.push(`${error}，请稍后再试`)
        return;
      }
    },
    async getAnti() {
      // if(window.YiQianBao === undefined) {
      //   setTimeout(this.getAnti, 200)
      //   return
      // }
      const antiData = {
        clientId: "",
        operationType: "op_query_donation_info",
        appId: this.appId
      };
      // 风控之反作弊
      const {
        status: antiCheatStatus,
        data: {
          resultCode: antiCheatResultCode,
          resultMsg: antiCheatResultMsg,
          fileName: antiCheatFileName,
          traceNo: antiCheatTraceNo,
          verifyNo: antiCheatVerifyNo
        }
      } = await this.$http.post(
        `${this.MTPURLmobile}/mtp-web/h5/op_query_anti_cheat_policy.json`,
        antiData
      );

      await promiseCreateElement({
        tag: "script",
        type: "text/javascript",
        src: `${this.MTPURLd2}${antiCheatFileName}`
      });

      if (antiCheatStatus !== 200 || antiCheatResultCode !== "1000") {
        this.totalToast.push("网络不佳，刷新一下吧");
        // this.totalToast.push(`${antiCheatResultCode} ${antiCheatResultMsg}，请稍后再试`)
        return;
      }

      const antiCheatVerifyResult = window.antiCheat();

      this.antiCheatVerifyNo = antiCheatVerifyNo;
      this.antiCheatVerifyResult = antiCheatVerifyResult;
    },
    handleMTPRequest({ url, data }) {
      return this.$http.post(
        `${this.MTPURLmobile}/mtp-web/h5/${url}.json`,
        data
      );
    },
    handleWLT() {
      window.successWLT = function() {
        window.location.reload(true);
      };
      window.failWLT = () => {
        if (this.isDown === true) this.isDown = false;
      };

      window.YiQianBao.UniversalJSFunction(
        "bindWLT",
        "window.successWLT()",
        "window.failWLT()"
      );
    },
    handleCloseBtn() {
      this.toastShow = false;
      this.showMask = false;
      this.showResultLink = false;
      if (this.isDown) {
        // restore start btn
        this.isDown = false;
      }
    },
    handleResultBtnStart() {
      if (this.showResultLink) {
        this.isResultBtnDown = true;

  // const urlParms = GetUrlParms();
  // const activityId = urlParms["activityId"];
const urlParms  = GetUrlParms()
const canary = urlParms['canary']
// const isGray = canary === 'gray' ? true : false
const isGray = !!canary
if(isGray) this.resultLink = addGray(this.resultLink)

        location.assign(`${this.resultLink}`);
      }
      if (this.showStatus) {
        this.isResultBtnDown = true;
        if (GetUrlParms()["fromApp"]) {
          window.location.href = "ewap://1qianbao/merchant/action_finish";
        } else {
          if (document.referrer) {
            // window.location.replace(document.referrer);
            window.history.back();
          } else {
            window.location.href = "ewap://1qianbao/merchant/action_finish";
          }
        }
      }
    },
    handleResultBtnEnd() {
      this.isResultBtnDown = false;
    },
    showBeginStatus() {
      this.showMask = true;
      this.showStatus = true;
      this.statusBegin = true;
    },
    showEndStatus() {
      this.showMask = true;
      this.showStatus = true;
      this.statusEnd = true;
    },
    // need free or integ
    checkShow({ type, src, words }) {
      this.showType = type;
      // set link btn words
      this.resultLinkWords = this.$refs.btnWords.dataset.linkwords;
      if (this.showType === "big") {
        this.resultSrc = src;
        this.resultWords = words;
      }
      if (this.showType === "free") {
        this.resultSrc = src;
        this.resultWords = words;
        this.freeChance = Number(this.freeChance) + 1;
      }
      if (this.showType === "toast") {
        this.toastWords = words;
      }
    },
    removeToast() {
      this.totalToast.shift();
      if (this.totalToast.length) {
        setTimeout(() => {
          this.toastWords = this.totalToast[0];
          this.toastShow = true;
        }, 750);
      }
    },
    goLottery(prizeNum, integralDrawResultIntegral, src, words) {
      const self = this;
      let itemTimes = 0;
      let roundTimes = 0;
      let prize;

      // src = "https://test2-d.stg.1qianbao.com/activity/h5/lotteryNine-1543989498000/img/prizeB_img_src-1543993685550.png"
      switch (prizeNum) {
        // do not reorder
        case "A":
          prize = 0;
          break;
        case "B":
          prize = 1;
          break;
        case "C":
          prize = 2;
          break;
        case "D":
          prize = 3;
          break;
        case "E":
          prize = 4;
          break;
        case "F":
          prize = 5;
          break;
        case "G":
          prize = 6;
          break;
        case "H":
          prize = 7;
          break;
        case "I":
          prize = 8;
          break;
        case "J":
          prize = 9;
          break;
      }

      switch (prize) {
        case 0:
          // this.$refs.prizeA.src = integralDrawResultImagePath;
          // this.$refs.prizeA.dataset.words = integralDrawResultWinningText;
          src = src ? src : this.$refs.prizeA.src;
          words = words ? words : this.$refs.prizeA.dataset.words;
          this.checkShow({
            type: this.$refs.prizeA.dataset.show,
            src,
            words
            // src: this.$refs.prizeA.src,
            // words: this.$refs.prizeA.dataset.words
          });
          break;
        case 1:
          // this.$refs.prizeB.src = integralDrawResultImagePath;
          // this.$refs.prizeB.dataset.words = integralDrawResultWinningText;

          src = src ? src : this.$refs.prizeB.src;
          words = words ? words : this.$refs.prizeB.dataset.words;
          this.checkShow({
            type: this.$refs.prizeB.dataset.show,
            src,
            words
          });
          break;
        case 2:
          // this.$refs.prizeC.src = integralDrawResultImagePath;
          // this.$refs.prizeC.dataset.words = integralDrawResultWinningText;
          src = src ? src : this.$refs.prizeC.src;
          words = words ? words : this.$refs.prizeC.dataset.words;
          this.checkShow({
            type: this.$refs.prizeC.dataset.show,
            src,
            words
          });
          break;
        case 3:
          // this.$refs.prizeD.src = integralDrawResultImagePath;
          // this.$refs.prizeD.dataset.words = integralDrawResultWinningText;
          src = src ? src : this.$refs.prizeD.src;
          words = words ? words : this.$refs.prizeD.dataset.words;
          this.checkShow({
            type: this.$refs.prizeD.dataset.show,
            src,
            words
          });
          break;
        case 9:
          // this.$refs.prizeE.src = integralDrawResultImagePath;
          // this.$refs.prizeE.dataset.words = integralDrawResultWinningText;

          src = src ? src : this.$refs.prizeE.src;
          words = words ? words : this.$refs.prizeE.dataset.words;
          this.checkShow({
            type: this.$refs.prizeE.dataset.show,
            src,
            words
          });
          break;
        case 4:
          // this.$refs.prizeF.src = integralDrawResultImagePath;
          // this.$refs.prizeF.dataset.words = integralDrawResultWinningText;
          src = src ? src : this.$refs.prizeF.src;
          words = words ? words : this.$refs.prizeF.dataset.words;
          this.checkShow({
            type: this.$refs.prizeF.dataset.show,
            src,
            words
          });
          break;
        case 8:
          // this.$refs.prizeG.src = integralDrawResultImagePath;
          // this.$refs.prizeG.dataset.words = integralDrawResultWinningText;
          src = src ? src : this.$refs.prizeG.src;
          words = words ? words : this.$refs.prizeG.dataset.words;
          this.checkShow({
            type: this.$refs.prizeG.dataset.show,
            src,
            words
          });
          break;
        case 7:
          // this.$refs.prizeH.src = integralDrawResultImagePath;
          // this.$refs.prizeH.dataset.words = integralDrawResultWinningText;

          src = src ? src : this.$refs.prizeH.src;
          words = words ? words : this.$refs.prizeH.dataset.words;
          this.checkShow({
            type: this.$refs.prizeH.dataset.show,
            src,
            words
          });
          break;
        case 6:
          // this.$refs.prizeI.src = integralDrawResultImagePath;
          // this.$refs.prizeI.dataset.words = integralDrawResultWinningText;
          src = src ? src : this.$refs.prizeI.src;
          words = words ? words : this.$refs.prizeI.dataset.words;
          this.checkShow({
            type: this.$refs.prizeI.dataset.show,
            src,
            words
          });
          break;
        case 5:
          // this.$refs.prizeJ.src = integralDrawResultImagePath;
          // this.$refs.prizeJ.dataset.words = integralDrawResultWinningText;
          src = src ? src : this.$refs.prizeJ.src;
          words = words ? words : this.$refs.prizeJ.dataset.words;
          this.checkShow({
            type: this.$refs.prizeJ.dataset.show,
            src,
            words
          });
          break;
      }

      // check is first time or not
      if (!this.isFirstTimeLottery) {
        this.prizeTo = this.lastPrize;
        // itemTimes = this.lastPrize
      }
      // immediately call
      this.handleHover();
      itemTimes++;
      this.lotterySpeed -= this.accelerated;
      let startAt = 0;

      // loop
      this.loopId = setTimeout(function repeat() {
        // add 1 for each highlight
        itemTimes++;

        if (itemTimes < 5) self.lotterySpeed -= self.accelerated;

        // check prize start at first half range or not
        if (!self.isFirstTimeLottery) {
          const rangeStart =
            self.lastPrize >= 9 ? self.lastPrize - 10 + 4 : self.lastPrize + 4;
          const firstHalfRange = getRange({ rangeStart });
          startAt = firstHalfRange.includes(prize) ? itemTimes - 5 : itemTimes;
        } else {
          startAt = prize < 5 ? itemTimes - 5 : itemTimes;
        }
        // debugger
        roundTimes = Math.ceil(startAt < 0 ? 0 : startAt / 10);
        self.handleHover();

        if (roundTimes > 2) {
          if (self.prizeTo === prize) {
            self.lastPrize = prize;
            clearTimeout(self.loopId);
            // restore speed
            self.lotterySpeed = self.initSpeed;
            self.isFirstTimeLottery = false;
            // check show what
            if (self.showType === "big" || self.showType === "free") {
              // check activityId
              if (self.activityId) {
                if (self.showType === "free") {
                  self.$refs.btnWords.textContent = "免费抽奖";
                }
                if (self.showType === "big") {
                  // must in interage mode
                  // check free times
                  if (self.freeChance > 0) {
                    self.$refs.btnWords.textContent = "免费抽奖";
                  } else {
                    // normal start words
                    self.$refs.btnWords.textContent = self.savedStartWords;
                  }
                }
              }

              self.toastShow = false;
              setTimeout(
                () => (self.showMask = true),
                self.lotterySpeed + self.delayShow
              );

              if (self.resultLink === "") {
                self.showResultWithoutLink = true;
              } else {
                self.showResultLink = true;
              }
            }

            if (self.showType === "toast") {
              // check activityId
              if (self.activityId) {
                if (self.freeChance === 0) {
                  // normal start words
                  self.$refs.btnWords.textContent = self.savedStartWords;
                }
              }
              self.showResultLink = false;
              self.showMask = false;

              setTimeout(
                () => (self.toastShow = true),
                self.lotterySpeed + self.delayShow
              );
            }

            // 加积分
            if (Number(integralDrawResultIntegral) >= 0) {
              setTimeout(
                () =>
                  (self.totalIntegral =
                    Number(self.totalIntegral) +
                    Number(integralDrawResultIntegral)),
                self.lotterySpeed + self.delayShow + 500
              );
            }
          } else {
            // console.log(`--------${count++}---------`)
            // console.log(`========${self.lotterySpeed}=========`)
            // self.lotterySpeed += self.accelerated
            self.lotterySpeed += self.finalAccelerated;
            self.loopId = setTimeout(repeat, self.lotterySpeed);
          }
        } else {
          self.loopId = setTimeout(repeat, self.lotterySpeed);
        }
      }, this.lotterySpeed);
    },
    async startLottery() {
      if (
        location.origin === "http://localhost:3322" ||
        location.origin === "http://localhost:4155" ||
        location.origin === "http://localhost:3000" ||
        location.origin === "http://172.20.36.225:3000" ||
        location.origin === "http://172.20.50.191:3000" ||
        location.origin === "http://192.168.2.7:3000" ||
        location.origin === "http://localhost:6155" ||
        location.origin === "http://10.59.17.110:6155" ||
        location.origin === "http://10.59.17.110:4155" ||
        location.origin === "http://10.59.17.119:4155" ||
        location.origin === "http://10.59.17.119:6155"
      ) {
        const randomNum = Math.round(Math.random() * 10);
        let prizeNo;
        let count = 0;
        switch (randomNum) {
          case 0:
            prizeNo = "A";
            break;
          case 1:
            prizeNo = "B";
            break;
          case 2:
            prizeNo = "C";
            break;
          case 3:
            prizeNo = "D";
            break;
          case 4:
            prizeNo = "E";
            break;
          case 10:
          case 5:
            prizeNo = "F";
            break;
          case 6:
            prizeNo = "G";
            break;
          case 7:
            prizeNo = "H";
            break;
          case 8:
            prizeNo = "I";
            break;
          case 9:
            prizeNo = "J";
            break;
        }
        this.goLottery(prizeNo, 10, "path", "words");
      } else {
        try {
          // if non-end return
          if (this.isDown === true) return;
          this.isDown = true;

          if (md.type === "Android" && md.num < 5.0) {
            alert("你的安卓版本太低，请升级至安卓5.0及以上，谢谢");
            this.isDown = false;
            return;
          }

          if (md.type === "iOS" && md.num < 8) {
            alert("你的IOS版本太低，请升级至IOS8及以上，谢谢");
            this.isDown = false;
            return;
          }

          if (this.totalIntegral === "--") {
            this.totalToast.push(`获取积分失败，请退出重试`);
            this.isDown = false;
            return;
          }

          if (this.integralChance === "--" || this.freeChance === "--") {
            this.totalToast.push(`获取抽奖次数失败，请退出重试`);
            this.isDown = false;
            return;
          }

          if (
            Number(this.freeChance) <= 0 &&
            Number(this.integralChance) <= 0
          ) {
            this.totalToast.push(`你已无抽奖机会`);
            this.isDown = false;
            return;
          }

          if (
            Number(this.freeChance) <= 0 &&
            Number(this.totalIntegral) < Number(this.subtractIntegral)
          ) {
            this.totalToast.push(`积分不足`);
            this.isDown = false;
            return;
          }
          if (Number(this.subtractIntegral) !== Number(this.subtractIntegral)) {
            this.totalToast.push(`抽奖积分数异常，请退出重试`);
            this.isDown = false;
            return;
          }

          if (window.YiQianBao !== undefined) {
            const deviceInfo = window.YiQianBao.UniversalJSFunction(
              "getDeviceInfo"
            );

            // send deviceInfo before ajax
            this.$http.interceptors.request.use(
              config => {
                config.headers.common["devInfo"] = encodeURIComponent(
                  deviceInfo
                );
                return config;
              },
              err => {
                return Promise.reject(err);
              }
            );
            const { token_no } = JSON.parse(deviceInfo);

            let activityId;
            // check free or not
            if (Number(this.freeChance) > 0) {
              activityId = this.freeActivityId;
            } else {
              activityId = this.activityId;
            }

            let integralDrawData = {
              appId: this.appId,
              activityId,
              // activityId: this.activityId,
              jsToken: this.antiCheatVerifyNo,
              jsResult: this.antiCheatVerifyResult,
              clientId: token_no,
              byPosition: true
            };

            let {
              status: integralDrawResultStatus,
              data: {
                resultCode: integralDrawResultResultCode,
                resultMsg: integralDrawResultResultMsg,
                integral: integralDrawResultIntegral,
                imagePath: integralDrawResultImagePath,
                winningText: integralDrawResultWinningText,
                prizeNo: integralDrawResultPrizeNo
              }
            } = await this.$http.post(
              // `${this.MTPURLmobile}/mtp-web/h5/op_omp_integral_draw.json`,
              `${this.MTPURLmobile}/mtp-web/activity/right/draw@m`,
              integralDrawData
            );

            if (integralDrawResultStatus !== 200) {
              this.totalToast.push("网络不佳，刷新一下吧");
              // this.totalToast.push(`返回状态失败，请稍后再试`)
              this.isDown = false;
              return;
            }

            // To avoid skipped binding WLT
            if (integralDrawResultResultCode === "1502") {
              this.handleWLT();
              this.isDown = false;
              return;
            }

            if (integralDrawResultResultCode === "1503") {
              this.totalToast.push(`啊哦，积分不太够哦~`);
              this.isDown = false;
              return;
            }

            if (integralDrawResultResultCode === "1508") {
              this.totalToast.push(`奖品已经发光啦，下次早点来哦～`);
              this.isDown = false;
              return;
            }

            if (integralDrawResultResultCode === "1505") {
              this.totalToast.push(`活动已结束~`);
              this.isDown = false;
              return;
            }

            if (integralDrawResultResultCode === "1504") {
              this.totalToast.push(`活动参与次数已达上限啦~`);
              this.isDown = false;
              return;
            }

            if (integralDrawResultResultCode === "1528") {
              this.totalToast.push("啊哦，抽奖次数用完啦～");
              this.isDown = false;
              return;
            }

            if (integralDrawResultResultCode === "1529") {
              this.totalToast.push("出了点小问题，稍后再试下吧~");
              this.isDown = false;
              return;
            }

            // test void
            // integralDrawResultResultCode = '1519'

            if (
              integralDrawResultResultCode === "1519" ||
              integralDrawResultResultCode === "1509" ||
              integralDrawResultResultCode === "1522" ||
              integralDrawResultResultCode === "1521"
            ) {
              const showArr = [
                "A",
                "B",
                "C",
                "D",
                "E",
                "F",
                "G",
                "H",
                "I",
                "J"
              ];
              let originNum;
              // filter return array
              originNum = showArr.filter(s => {
                let show = this.$refs[`prize${s}`].dataset.show;
                return show === "toast";
              })[0];

              // reuse words when no text response
              integralDrawResultWinningText = this.$refs[`prize${originNum}`]
                .dataset.words;

              switch (originNum) {
                case "E":
                  originNum = "J";
                  break;
                case "F":
                  originNum = "E";
                  break;
                case "G":
                  originNum = "I";
                  break;
                case "I":
                  originNum = "G";
                  break;
                case "J":
                  originNum = "F";
                  break;
              }
              integralDrawResultPrizeNo = originNum;

              // set integral to zero
              integralDrawResultIntegral = 0;
            }

            if (integralDrawResultResultCode === "1001") {
              this.totalToast.push(`哟哎！活动太火爆了，过一会再来吧！`);
              this.isDown = false;
              return;
            }

            if (integralDrawResultResultCode === "1024") {
              this.totalToast.push(`网络不佳，请刷新一下`);
              this.isDown = false;
              window.YiQianBao.UniversalJSFunction(
                "setInternalCookie",
                "window.appLoginTimeoutSuc()",
                "window.appLoginTimeoutFai()"
              );
              return;
            }

            if (
              integralDrawResultResultCode !== "1000" &&
              integralDrawResultResultCode !== "1519" &&
              integralDrawResultResultCode !== "1509" &&
              integralDrawResultResultCode !== "1522" &&
              integralDrawResultResultCode !== "1521"
            ) {
              this.totalToast.push(`网络不佳，请刷新一下`);
              // this.totalToast.push(`${integralDrawResultResultCode} ${integralDrawResultResultMsg}，请稍后再试`)
              this.isDown = false;
              return;
            }

            // check result is A-J
            if (/[A-J]/.test(integralDrawResultPrizeNo) === false) {
              this.totalToast.push(`系统异常，请刷新一下~`);
              this.isDown = false;
              return;
            }

            // if(Number(integralDrawResultIntegral) !== Number(integralDrawResultIntegral)) {
            //   this.totalToast.push(`中奖积分异常，请退出重试`)
            //   return
            // }

            // detail
            // alert(JSON.stringify(integralDrawResult))

            if (Number(this.freeChance) > 0) {
              this.freeChance = Number(this.freeChance) - 1;
            } else {
              this.integralChance = Number(this.integralChance) - 1;
              // 扣积分
              // if(
              //   Number(this.totalIntegral) === Number(this.totalIntegral)
              //   && Number(this.subtractIntegral) === Number(this.subtractIntegral)
              // ) {
              this.totalIntegral =
                Number(this.totalIntegral) - Number(this.subtractIntegral);
              // }
            }

            // test
            // this.$refs.prizeA.dataset.words = integralDrawResultWinningText;
            // this.$refs.prizeA.src = integralDrawResultImagePath;

            this.goLottery(
              integralDrawResultPrizeNo,
              integralDrawResultIntegral,
              integralDrawResultImagePath,
              integralDrawResultWinningText
            );
          } else {
            this.isDown = false;
            // window.YiQianBao.UniversalJSFunction('setInternalCookie', 'appLoginTimeoutSuc()', 'appLoginTimeoutFai()');
            this.totalToast.push(`请在壹钱包内打开`);
          }
        } catch (error) {
          // alert(error);
          console.log(error);
          this.totalToast.push("网络不佳，刷新一下吧");
          this.isDown = false;
          // this.totalToast.push(`${error}，请稍后再试`)
          return;
        }
      }
    },
    handleHover() {
      if (this.prizeTo < 9) this.prizeTo++;
      else this.prizeTo = 0;
    },

    toggleRules() {
      this.rulesShow = !this.rulesShow;
    },
    bgImg_img_src(data) {
      this.$refs.bgImg.src = data;
    },
    wheelImg_img_src(data) {
      this.$refs.wheelImg.src = data;
    },
    bgColors_section_bgColor(data) {
      this.$refs.bgColors.style.backgroundColor = data;
    },
    titleFirst_span_content(data) {
      this.$refs.titleFirst.innerHTML = data;
    },
    titleFirst_span_color(data) {
      this.$refs.titleFirst.style.color = data;
    },
    titleSecond_span_content(data) {
      this.$refs.titleSecond.innerHTML = data;
    },
    titleSecond_span_color(data) {
      this.$refs.titleSecond.style.color = data;
    },
    rulesWords_pre_content_isRules(data) {
      this.$refs.rulesWords.innerHTML = data;
    },
    // 开始按钮内容
    btnWords_p_content(data) {
      this.$refs.btnWords.innerHTML = data;
    },
    // 开始按钮data-linkwords
    btnWords_p_dataLinkwords(data) {
      this.$refs.btnWords.dataset.linkwords = data;
    },
    // 开始按钮data-link
    btnWords_p_dataLink(data) {
      this.$refs.btnWords.dataset.link = data;
    },
    // 联登
    btnWords_p_dataOtherapplogin(data) {
      this.$refs.btnWords.dataset.otherapplogin = data;
    },
    // 活动ID
    btnWords_p_dataActivityid(data) {
      this.$refs.btnWords.dataset.activityid = data;
    },
    // 免费活动ID
    btnWords_p_dataFreeactivityid(data) {
      this.$refs.btnWords.dataset.freeactivityid = data;
    },
    // 设置积分
    btnWords_p_dataIntegral(data) {
      this.$refs.btnWords.dataset.Integral = data;
    },
    // 分享
    btnWords_p_dataAppsharecode(data) {
      this.$refs.btnWords.dataset.appsharecode = data;
    },
    // 埋点
    lotteryBtn_li_dataEvent(data) {
      this.$refs.lotteryBtn.dataset.event = data;
    },
    prizeA_img_src(data) {
      this.$refs.prizeA.src = data;
    },
    prizeB_img_src(data) {
      this.$refs.prizeB.src = data;
    },
    prizeC_img_src(data) {
      this.$refs.prizeC.src = data;
    },
    prizeD_img_src(data) {
      this.$refs.prizeD.src = data;
    },
    prizeE_img_src(data) {
      this.$refs.prizeE.src = data;
    },
    prizeF_img_src(data) {
      this.$refs.prizeF.src = data;
    },
    prizeG_img_src(data) {
      this.$refs.prizeG.src = data;
    },
    prizeH_img_src(data) {
      this.$refs.prizeH.src = data;
    },
    prizeI_img_src(data) {
      this.$refs.prizeI.src = data;
    },
    prizeJ_img_src(data) {
      this.$refs.prizeJ.src = data;
    },
    prizeA_img_dataWords(data) {
      this.$refs.prizeA.dataset.words = data;
    },
    prizeB_img_dataWords(data) {
      this.$refs.prizeB.dataset.words = data;
    },
    prizeC_img_dataWords(data) {
      this.$refs.prizeC.dataset.words = data;
    },
    prizeD_img_dataWords(data) {
      this.$refs.prizeD.dataset.words = data;
    },
    prizeE_img_dataWords(data) {
      this.$refs.prizeE.dataset.words = data;
    },
    prizeF_img_dataWords(data) {
      this.$refs.prizeF.dataset.words = data;
    },
    prizeG_img_dataWords(data) {
      this.$refs.prizeG.dataset.words = data;
    },
    prizeH_img_dataWords(data) {
      this.$refs.prizeH.dataset.words = data;
    },
    prizeI_img_dataWords(data) {
      this.$refs.prizeI.dataset.words = data;
    },
    prizeJ_img_dataWords(data) {
      this.$refs.prizeJ.dataset.words = data;
    },
    prizeAwords_p_content(data) {
      this.$refs.prizeAwords.innerHTML = data;
    },
    prizeBwords_p_content(data) {
      this.$refs.prizeBwords.innerHTML = data;
    },
    prizeCwords_p_content(data) {
      this.$refs.prizeCwords.innerHTML = data;
    },
    prizeDwords_p_content(data) {
      this.$refs.prizeDwords.innerHTML = data;
    },
    prizeEwords_p_content(data) {
      this.$refs.prizeEwords.innerHTML = data;
    },
    prizeFwords_p_content(data) {
      this.$refs.prizeFwords.innerHTML = data;
    },
    prizeGwords_p_content(data) {
      this.$refs.prizeGwords.innerHTML = data;
    },
    prizeHwords_p_content(data) {
      this.$refs.prizeHwords.innerHTML = data;
    },
    prizeIwords_p_content(data) {
      this.$refs.prizeIwords.innerHTML = data;
    },
    prizeJwords_p_content(data) {
      this.$refs.prizeJwords.innerHTML = data;
    },
    prizeAwords_p_color(data) {
      this.$refs.prizeAwords.style.color = data;
    },
    prizeBwords_p_color(data) {
      this.$refs.prizeBwords.style.color = data;
    },
    prizeCwords_p_color(data) {
      this.$refs.prizeCwords.style.color = data;
    },
    prizeDwords_p_color(data) {
      this.$refs.prizeDwords.style.color = data;
    },
    prizeEwords_p_color(data) {
      this.$refs.prizeEwords.style.color = data;
    },
    prizeFwords_p_color(data) {
      this.$refs.prizeFwords.style.color = data;
    },
    prizeGwords_p_color(data) {
      this.$refs.prizeGwords.style.color = data;
    },
    prizeHwords_p_color(data) {
      this.$refs.prizeHwords.style.color = data;
    },
    prizeIwords_p_color(data) {
      this.$refs.prizeIwords.style.color = data;
    },
    prizeJwords_p_color(data) {
      this.$refs.prizeJwords.style.color = data;
    },
    prizeA_img_dataShow(data) {
      this.$refs.prizeA.dataset.show = data;
    },
    prizeB_img_dataShow(data) {
      this.$refs.prizeB.dataset.show = data;
    },
    prizeC_img_dataShow(data) {
      this.$refs.prizeC.dataset.show = data;
    },
    prizeD_img_dataShow(data) {
      this.$refs.prizeD.dataset.show = data;
    },
    prizeE_img_dataShow(data) {
      this.$refs.prizeE.dataset.show = data;
    },
    prizeF_img_dataShow(data) {
      this.$refs.prizeF.dataset.show = data;
    },
    prizeG_img_dataShow(data) {
      this.$refs.prizeG.dataset.show = data;
    },
    prizeH_img_dataShow(data) {
      this.$refs.prizeH.dataset.show = data;
    },
    prizeI_img_dataShow(data) {
      this.$refs.prizeI.dataset.show = data;
    },
    prizeJ_img_dataShow(data) {
      this.$refs.prizeJ.dataset.show = data;
    },
    onlyPreview_p_preview(data) {
      let { type, show } = JSON.parse(data);
      let showType;
      setTimeout(() => {
        switch (type) {
          case "A":
            showType = this.$refs.prizeA.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeA.dataset.show,
              src: this.$refs.prizeA.src,
              words: this.$refs.prizeA.dataset.words
            });
            break;
          case "B":
            showType = this.$refs.prizeB.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeB.dataset.show,
              src: this.$refs.prizeB.src,
              words: this.$refs.prizeB.dataset.words
            });
            break;
          case "C":
            showType = this.$refs.prizeC.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeC.dataset.show,
              src: this.$refs.prizeC.src,
              words: this.$refs.prizeC.dataset.words
            });
            break;
          case "D":
            showType = this.$refs.prizeD.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeD.dataset.show,
              src: this.$refs.prizeD.src,
              words: this.$refs.prizeD.dataset.words
            });
            break;
          case "E":
            showType = this.$refs.prizeE.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeE.dataset.show,
              src: this.$refs.prizeE.src,
              words: this.$refs.prizeE.dataset.words
            });
            break;
          case "F":
            showType = this.$refs.prizeF.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeF.dataset.show,
              src: this.$refs.prizeF.src,
              words: this.$refs.prizeF.dataset.words
            });
            break;
          case "G":
            showType = this.$refs.prizeG.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeG.dataset.show,
              src: this.$refs.prizeG.src,
              words: this.$refs.prizeG.dataset.words
            });
            break;
          case "H":
            showType = this.$refs.prizeH.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeH.dataset.show,
              src: this.$refs.prizeH.src,
              words: this.$refs.prizeH.dataset.words
            });
            break;
          case "I":
            showType = this.$refs.prizeI.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeI.dataset.show,
              src: this.$refs.prizeI.src,
              words: this.$refs.prizeI.dataset.words
            });
            break;
          case "J":
            showType = this.$refs.prizeJ.dataset.show;
            if (showType === "big" || showType === "free") {
              this.showMask = show;
              // this.showResultWithoutLink = show
            } else {
              this.showResultLink = false;
              this.showMask = false;
              this.toastShow = show;
            }
            this.checkShow({
              type: this.$refs.prizeJ.dataset.show,
              src: this.$refs.prizeJ.src,
              words: this.$refs.prizeJ.dataset.words
            });
            break;
        }
      }, 0);
    },
    onlyPreview_p_isLink(data) {
      this.showResultLink = data;
      this.showResultWithoutLink = !data;
    },
    wheelImg_img_specificShow(data) {
      this.$refs.wheelImg.style.display = data;
    },
    prizeASpecific_i_specificShow(data) {
      this.$refs.prizeASpecific.style.display = data;
    },
    prizeBSpecific_i_specificShow(data) {
      this.$refs.prizeBSpecific.style.display = data;
    },
    prizeCSpecific_i_specificShow(data) {
      this.$refs.prizeCSpecific.style.display = data;
    },
    prizeDSpecific_i_specificShow(data) {
      this.$refs.prizeDSpecific.style.display = data;
    },
    prizeESpecific_i_specificShow(data) {
      this.$refs.prizeESpecific.style.display = data;
    },
    prizeFSpecific_i_specificShow(data) {
      this.$refs.prizeFSpecific.style.display = data;
    },
    prizeGSpecific_i_specificShow(data) {
      this.$refs.prizeGSpecific.style.display = data;
    },
    prizeHSpecific_i_specificShow(data) {
      this.$refs.prizeHSpecific.style.display = data;
    },
    prizeISpecific_i_specificShow(data) {
      this.$refs.prizeISpecific.style.display = data;
    },
    prizeJSpecific_i_specificShow(data) {
      this.$refs.prizeJSpecific.style.display = data;
    }
  }
});

function promiseCreateElement({ tag, type, src }) {
  return new Promise((res, rej) => {
    const el = document.createElement(tag);
    document.body.appendChild(el);
    el.onload = () => res();
    el.onerror = err => rej(err);
    if (type !== undefined) {
      el.type = type;
      el.src = src;
    }
  });
}

// app share
function universalJSShare(business) {
  window.handlerShareSuccess = function shareSuccess() {
    // 分享成功回调
  };

  window.handlerShareFail = function shareFail() {
    // 分享失败回调
  };
  if (window.YiQianBao && window.YiQianBao.UniversalJSFunction) {
    // 若后带参数
    // let shareParameter = 'activityId=' + oParams.activityId +'&mcId=' + oParams.mcId;
    let shareParameter;
    let shareParams = {
      business: business,
      success: "handlerShareSuccess()",
      fail: "handlerShareFail()",
      shareParameter: shareParameter
    };
    window.YiQianBao.UniversalJSFunction("getSharePlugin", "show", shareParams);
  }
}

window.onClickCallBackEval = function(id) {
  universalJSShare(id);
};
function callNativeHeader() {
  const configJson = {
    title: {
      value: document.title,
      type: "TitleNormal"
    },

    left: {
      isShow: "show",
      isEscapeContainerShow: "hide",
      canDoubleClickGoBack: false
    },
    right: []
  };
  window.YiQianBao.UniversalJSFunction(
    "getNavigationConfig",
    JSON.stringify(configJson)
  );
}

function appLoginTimeoutSuc() {
  location.reload();
  // const lotteryBtn = document.getElementById("lotteryBtn");
  // const clickEvent = new MouseEvent("touchstart", {
  //   view: window,
  //   bubbles: true,
  //   cancelable: false
  // });
  // lotteryBtn.dispatchEvent(clickEvent);
}
function appLoginTimeoutFai() {}


function addGray(url) {
  const deCodeUrl = decodeURI(url);
  const [hashBefore, hashAfter] = deCodeUrl.split("#");
  const isQuery = hashBefore.indexOf("?") > -1;
  let grayUrl;
  const grayFlag = "canary=gray";

  if (deCodeUrl.indexOf(grayFlag) > -1) {
    return deCodeUrl;
  }
  if (isQuery) {
    grayUrl = `${hashBefore}&${grayFlag}${hashAfter ? "#" + hashAfter : ""}`;
  } else {
    grayUrl = `${hashBefore}?${grayFlag}${hashAfter ? "#" + hashAfter : ""}`;
  }

  return grayUrl;
}

// 获取url参数，支持？#
function GetUrlParms() {
  const result = {};
  const pretreatingUrl = location.href.split("?").map(v => v.split("&"));
  pretreatingUrl.map(function loop(val) {
    if (val.constructor === Array) {
      val.map(loop);
      return;
    }
    if (val.indexOf("=") !== -1) {
      // remove hash
      let [removeHS] = val.split("#/");
      let [key, value] = removeHS.split("=");
      // remove slash
      result[key] = value.split('/')[0];
      // result[key] = value;
    }
  });
  return result;
}
// function GetUrlParms() {
//   var args = new Object();
//   var query = location.search.substring(1);
//   if (query == "") {
//     query = location.hash.substring(1);
//   }
//   var pairs = query.split("&");
//   for (var i = 0; i < pairs.length; i++) {
//     var pos = pairs[i].indexOf("=");
//     if (pos == -1) continue;
//     var argname = pairs[i].substring(0, pos);
//     var value = pairs[i].substring(pos + 1);
//     args[argname] = unescape(value);
//   }

//   return args;
// }

function getRange({ rangeStart }) {
  const arr = [];
  for (let i = 0; i <= 4; i++) {
    if (rangeStart < 0) {
      rangeStart += 10;
    }
    arr.push(rangeStart);
    rangeStart--;
  }
  return arr;
}

function randomString(t) {
  t = t || 32;
  var s = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
    o = s.length,
    a = "";
  for (let i = 0; t > i; i++) a += s.charAt(Math.floor(Math.random() * o));
  return a;
}

function isBrowser() {
  var ua = navigator.userAgent.toLowerCase();

  if (/1qianbao/i.test(ua)) {
    return "M-100001";
  } else if (/micromessenger/i.test(ua)) {
    return "wechat";
  } else if (/mqqbrowser/i.test(ua)) {
    return "qqbrowser";
  } else if (/qzone/i.test(ua)) {
    return "qzone";
  } else if (/qq/i.test(ua)) {
    return "qq";
  } else if (/ucbrowser/i.test(ua)) {
    return "uc";
  } else if (/weibo/i.test(ua)) {
    return "weibo";
  } else if (/firefox/i.test(ua)) {
    return "FF";
  } else if (/chrome/i.test(ua)) {
    return "chrome";
  } else if (/msie/i.test(ua)) {
    return "IE";
  } else if (/safari/i.test(ua)) {
    return "safari";
  } else if (/metasr/i.test(ua)) {
    return "sogo";
  } else if (/android/i.test(ua)) {
    return "android";
  } else if (/ios/i.test(ua)) {
    return "ios";
  } else {
    return "h5";
  }
}
