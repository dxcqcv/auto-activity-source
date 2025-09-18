<template>
  <div>
    <button
      class="btn"
      :style="{
        color: source.receiveColor,
        backgroundColor: source.receiveBgColor,
        boxShadow: `0 4px 11px 0 ${source.receiveShadowColor}`
      }"
      @click="handleClick"
    >
      {{ hasRights ? source.unreceivedWords : source.receivedWords }}
    </button>
  </div>
</template>

<script>
import HandleWebCollection from "../helpers/HandleWebCollection";
import receiveMessage from "../helpers/ReceiveMessage";
import Domain from "../helpers/SwitchDomain";
import Axios from "../helpers/SetAxios.js";
import IsBrowserClient from "../helpers/IsBrowserClient.js";
// import sourceUrl from "../helpers/SourceUrl";

import GraysSource from "../helpers/GraysSource";
import { mapGetters, mapActions } from "vuex";
import GetDeviceInfo from "../helpers/GetDeviceInfo";
import GetUrlParms from "../helpers/GetUrlParms";
import HandleWLT from "../helpers/HandleWLT";

export default {
  name: "GetPrizeBtn",
  data() {
    return {
      source: {},
      isGettingPrize: false,
      hasRights: true
    };
  },
  computed: {
    ...mapGetters(["drawTimes"]),
  },
  watch: {
    drawTimes(v) {
      // if (v > 0) {
      if (v == -1 || v > 0) {
        this.hasRights = true;
      }
      else {
        this.hasRights = false;
      }
    }
  },
  async created() {
    if(this.drawTimes === -9) this.hasRights = false
    window.addEventListener("message", receiveMessage.bind(this, this), false);

    // const { data: getPrizeBtnSource } = await Axios.get(sourceUrl);

// console.log("check data")
// console.log(await  GraysSource())
        const  { data:getPrizeBtnSource  } = await GraysSource() ;
    this.source = getPrizeBtnSource;
  },
  methods: {
    ...mapActions(["addToast", "showPopup", "closePopup", "updateDrawTimes"]),
    handleClick() {
      if (this.hasRights) this.handleUnreceived();
      else this.handleReceived();
    },
    handleReceived() {
      location.href = this.source.receivedUrl;
    },
    async handleUnreceived() {
      try {
        if(this.isGettingPrize) return

        this.isGettingPrize = true;
        const deviceInfo = GetDeviceInfo();
        const { token_no } = (window.YiQianBao && window.YiQianBao.mock !== 1) ? JSON.parse(deviceInfo) : { token_no:'mock' } ;
        const clientId = token_no;
        const appId = IsBrowserClient();
        const urlParmList = GetUrlParms();
        const activityId = urlParmList["activityId"];

        // send deviceInfo before ajax
        Axios.interceptors.request.use(
          config => {
            config.headers.common["devInfo"] = encodeURIComponent(deviceInfo);
            return config;
          },
          err => {
            return Promise.reject(err);
          }
        );

        const antiData = {
          clientId,
          operationType: "op_query_donation_info",
          appId
        };
        // 风控之反作弊
        var {
          status: antiCheatStatus,
          data: {
            resultCode: antiCheatResultCode,
            resultMsg: antiCheatResultMsg,
            fileName: antiCheatFileName,
            traceNo: antiCheatTraceNo,
            verifyNo: antiCheatVerifyNo
          }
        } = await Axios.post(
          `${Domain.MTPURLmobile}/mtp-web/h5/op_query_anti_cheat_policy.json`,
          antiData
        );

        // antiCheatFileName is false when use mock server
        if (antiCheatFileName) {
          await promiseCreateElement({
            tag: "script",
            type: "text/javascript",
            src: `${Domain.MTPURLd2}${antiCheatFileName}`
          });
        }

        if (antiCheatStatus !== 200 || antiCheatResultCode !== "1000") {
          this.addToast({ toast: "网络不佳，刷新一下吧！" });
          return;
        }

        HandleWebCollection({
          customizeEvent: `${this.source.receiveEventData}`
        });
        const antiCheatVerifyResult = antiCheatFileName
          ? window.antiCheat()
          : null;

        let opmDrawData = {
          appId,
          activityId,
          jsToken: antiCheatVerifyNo,
          jsResult: antiCheatVerifyResult,
          clientId,
          byPosition: true
        };

        var {
          status: opmDrawStatus,
          data: {
            resultCode: opmDrawResultCode,
            resultMsg: opmDrawResultMsg,
            position: ompDrawPosition,
            items: ompDrawItems
          }
        } = await Axios.post(
          `${Domain.MTPURLmobile}/mtp-web/h5/op_omp_draw.json`,
          opmDrawData
        );

        if (opmDrawStatus !== 200) {
          this.addToast({ toast: "参与人太多，你被挤出去啦！" });
          return;
        }

        switch (opmDrawResultCode) {
          case "1502":
            HandleWLT();
            return;
          case "1503":
            this.addToast({ toast: "系统异常" });
            return;
          case "1504":
            this.addToast({ toast: "您已经领过奖了，不要太贪心哦" });
            this.hasRights = false;
            return;
          case "1505":
            this.addToast({ toast: "稍等下哦，活动正在准备中！" });
            return;
          case "1521":
          case "1522":
          case "1509":
            if(this.drawTimes != -1) {
              this.updateDrawTimes({ drawTimes: this.drawTimes - 1 }) ;
            }
            this.addToast({ toast: "活动太火爆，奖品已被抢光！" });
            return;
          case "1520":
          case "1506":
            this.addToast({ toast: "活动太火爆，奖品已被抢光！" });
            return;
          case "1510":
            this.addToast({ toast: "抱歉，仅限邀请用户可领奖！" });
            return;
          case "1529":
          case "1528":
            this.addToast({ toast: "系统异常，刷新一下吧" });
            return;
          case "1001":
            this.addToast({ toast: "哟哎！活动太火爆了，过一会再来吧！" });
            return;
          case "1024":
            if(window.YiQianBao && window.YiQianBao.mock != 1) {
              window.YiQianBao.UniversalJSFunction(
                "setInternalCookie",
                "appLoginTimeoutSuc()",
                "appLoginTimeoutFai()"
              );
            }
            return;
          case "1002":
          case "1022":
          case "2001":
          case "2022":
          case "2025":
            this.addToast({ toast: "参与人太多，你被挤出去啦！" });
            return;
        }

        if(opmDrawResultCode !== '1000') {
          this.addToast({ toast: "网络不佳，刷新一下吧！" });
          return
        }

        if(ompDrawPosition === null) {
          this.addToast({ toast: "没有中奖" });
        }
        if(this.drawTimes != -1) {
          this.updateDrawTimes({ drawTimes: this.drawTimes - 1 });
        }
        if (ompDrawPosition !== null && this.hasRights) {
          this.handleShowPopup(ompDrawPosition);
        }
      } catch (error) {
        console.log(error);
        this.addToast({ toast: "网络不佳，刷新一下吧！" });
        this.isGettingPrize = false;
      } finally {
        if (antiCheatStatus == 200 && opmDrawStatus == 200)
          this.isGettingPrize = false;
      }
    },
    handleShowPopup(position) {
      const {
        APrizeGather,
        BPrizeGather,
        CPrizeGather,
        DPrizeGather,
        EPrizeGather,
        FPrizeGather,
        GPrizeGather,
        HPrizeGather,
        IPrizeGather,
        JPrizeGather
      } = this.source;
      const showPopupConfig = { isShowedPopup: true, needStripe: true };
      switch (position) {
        case "A":
          this.showPopup(Object.assign({}, APrizeGather, showPopupConfig));
          break;
        case "B":
          this.showPopup(Object.assign({}, BPrizeGather, showPopupConfig));
          break;
        case "C":
          this.showPopup(Object.assign({}, CPrizeGather, showPopupConfig));
          break;
        case "D":
          this.showPopup(Object.assign({}, DPrizeGather, showPopupConfig));
          break;
        case "E":
          this.showPopup(Object.assign({}, EPrizeGather, showPopupConfig));
          break;
        case "F":
          this.showPopup(Object.assign({}, FPrizeGather, showPopupConfig));
          break;
        case "G":
          this.showPopup(Object.assign({}, GPrizeGather, showPopupConfig));
          break;
        case "H":
          this.showPopup(Object.assign({}, HPrizeGather, showPopupConfig));
          break;
        case "I":
          this.showPopup(Object.assign({}, IPrizeGather, showPopupConfig));
          break;
        case "J":
          this.showPopup(Object.assign({}, JPrizeGather, showPopupConfig));
          break;
      }
    }
  }
};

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

function appLoginTimeoutSuc() {
  window.location.reload(true);
}
function appLoginTimeoutFai() {}
</script>

<style lang="stylus" scoped>

.btn
  position: fixed;
  bottom: 0;
  left 50%
  transform translateX(-50%)
  z-index: 1;
  width: 518px;
  height: 88px;
  background-color: #E0C89A
  box-shadow: 0 4px 11px 0 #8E6531;
  border-radius: 50px;
  color: #FFF;
  font-size: 38px;
  text-align: center;
  margin: 0 auto 40px;
  line-height: 88px;
</style>
