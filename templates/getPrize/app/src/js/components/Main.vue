<template>
  <div
    class="picWrapper"
    :style="pageBgImg ? { backgroundImage: `url(${pageBgImg})` } : {}"
  >
    <div
      v-if="isLow"
      class="alertLow"
    >
      {{ lowWords }}
    </div>
    <Toast />
    <PrizePopUp />
    <img
      v-for="(path, i) in realTopImgList"
      v-show="path"
      :key="i"
      :src="path"
      alt="get prize top"
    >
    <img
      v-for="(path, i) in realDescImgList"
      v-show="path"
      :key="10000 - i"
      :src="path"
      alt="get prize desc"
    >
    <div
      v-show="realCardListGather && realCardListGather.length !== 0"
      class="GetCardCont"
      :style="{ backgroundColor: source.cardBgColor }"
    >
      <div
        v-for="(item, i) in realCardListGather"
        :key="65533 - i"
      >
        <div
          v-if="item.type === 'A'"
          class="GetCard"
        >
          <img
            :src="item.ACardBg ? handleCardImg(item.ACardBg) : defaultCardBg"
          >
          <div class="cardnumber">
            <span :style="{ color: item.AnumColor }">
              {{ item.Anum }}
            </span>
          </div>
          <div class="cardright">
            <p
              class="cardname"
              :style="{ color: item.AtypeColor }"
            >
              {{ item.Atype }}
            </p>
            <p
              class="cardrule"
              :style="{ color: item.AruleColor }"
            >
              {{ item.Arule }}
            </p>
          </div>
        </div>
        <div
          v-if="item.type === 'B'"
          class="GetCard"
        >
          <img
            :src="item.BCardBg ? handleCardImg(item.BCardBg) : defaultCardBg"
          >
          <div class="cardnumber">
            <i :style="{ color: item.BunitColor }">
              {{ item.Bunit }}
            </i><span :style="{ color: item.BnumColor }">
              {{ item.Bnum }}
            </span>
          </div>
          <div class="cardright">
            <p
              class="cardname"
              :style="{ color: item.BtypeColor }"
            >
              {{ item.Btype }}
            </p>
            <p
              class="cardrule"
              :style="{ color: item.BruleColor }"
            >
              {{ item.Brule }}
            </p>
          </div>
        </div>
        <div
          v-if="item.type === 'C'"
          class="GetCard"
        >
          <img
            :src="item.CCardBg ? handleCardImg(item.CCardBg) : defaultCardBg"
          >
          <div class="cardnumber">
            <span :style="{ color: item.CnumColor }">
              {{ item.Cnum }}
            </span><i :style="{ color: item.CunitColor }">
              {{ item.Cunit }}
            </i>
          </div>
          <div class="cardright">
            <p
              class="cardname"
              :style="{ color: item.CtypeColor }"
            >
              {{ item.Ctype }}
            </p>
            <p
              class="cardrule"
              :style="{ color: item.CruleColor }"
            >
              {{ item.Crule }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <GetPrizeBtn />
  </div>
</template>

<script>
import GetUrlParms from "../helpers/GetUrlParms";
import isBrowserClient from "../helpers/IsBrowserClient";
import Mzone from "../helpers/SwitchMzone";
import Domain from "../helpers/SwitchDomain";
import Axios from "../helpers/SetAxios";
import EndLoading from "../helpers/EndLoading";
import PreloadImage from "../helpers/PreloadImage";
import GetImgSrcList from "../helpers/GetImgSrcList";
// import sourceUrl from "../helpers/SourceUrl";
import GraysSource from "../helpers/GraysSource";
import { mapActions } from "vuex";
import MobileDetect from "../helpers/MobileDetect";
import HandleWLT from "../helpers/HandleWLT";

import receiveMessage from "../helpers/ReceiveMessage";
import GetDeviceInfo from "../helpers/GetDeviceInfo";
import ConvertPicPath from "../helpers/ConvertPicPath.js";
import GetPrizeBtn from "./GetPrizeBtn.vue";
import Toast from "./Toast.vue";
import PrizePopUp from "./PrizePopUp.vue";

export default {
  name: "Main",
  components: {
    GetPrizeBtn,
    Toast,
    PrizePopUp
  },
  data() {
    return {
      source: {},
      isLow: false,
      lowWords: ''
    };
  },
  metaInfo() {
    return {
      title: this.source.pageTitle,
      titleTemplate: null,
      bodyAttrs: {
        style: `background-color:${this.source.pageBgColor}`
      }
    };
  },
  computed: {
    realTopImgList() {
      if (!this.source.topPathList) return;
      return this.source.topPathList.map(img => ConvertPicPath(img));
    },
    realDescImgList() {
      if (!this.source.descPathList) return;
      return this.source.descPathList.map(img => ConvertPicPath(img));
    },
    defaultCardBg() {
      return ConvertPicPath("CardBg.png");
    },
    realCardListGather() {
      if (!this.source.cardListGather) return;

      return this.source.cardListGather;
    },
    pageBgImg() {
      if (!this.source.pageBgImg) return;
      return ConvertPicPath(this.source.pageBgImg);
    }
  },
  created() {
    try {
      // load all images
      const reqImg = require.context(
        "../../img",
        false,
        /\.(jpe?g|png|gif|svg)$/
      );
      reqImg.keys().forEach(reqImg);
    } catch (error) {
      console.log(error);
    }
  },
  mounted() {
    const md = MobileDetect(window.navigator.userAgent);
    if (md.type === "Android" && md.num < 5.1) {
      this.isLow = true
      this.lowWords = "你的安卓版本太低，请升级至安卓5.1及以上，谢谢"
      // alert("你的安卓版本太低，请升级至安卓5.1及以上，谢谢");
      // EndLoading();
      return;
    }
    if (md.type === "iOS" && md.num < 8) {
      this.isLow = true
      this.lowWords = "你的IOS版本太低，请升级至IOS8及以上，谢谢"
      // alert("你的IOS版本太低，请升级至IOS8及以上，谢谢");
      // EndLoading();
      return;
    }
    if (
      location.origin === "http://localhost:3322" ||
      location.origin === "http://localhost:4155" ||
      // location.origin === "http://localhost:3000" ||
      location.origin === "http://172.20.36.225:3000" ||
      location.origin === "http://172.20.50.191:3000" ||
      location.origin === "http://192.168.2.7:3000" ||
      location.origin === "http://localhost:6155" ||
      location.origin === "http://10.59.17.110:6155" ||
      location.origin === "http://10.59.17.110:4155" ||
      location.origin === "http://10.59.17.119:4155" ||
      location.origin === "http://10.59.17.119:6155"
    ) {
      this.fakeInitPage();
    } else {
      this.initPage();
    }
  },
  methods: {
    ...mapActions(["addToast", "showPopup", "updateDrawTimes"]),
    handleCardImg(src) {
      return ConvertPicPath(src);
    },
    async fakeInitPage() {
      try {

// console.log("before mainSource ")
// console.log(await GraysSource())
        // const { data: mainSource } = await Axios.get(sourceUrl);
        const  { data: mainSource } = await GraysSource() ;
// console.log("check mainSource ")
// console.log(mainSource )
        this.source = mainSource;
        const { otherAppLogin } = this.source;

        await Promise.all([...GetImgSrcList(this.source).map(PreloadImage)]);

// this.showPopup({
//           isShowedPopup: true,
//           needStripe: false,
// popupTitle:"A prize title",
// popupContent: "A prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\ndddA prize content\nddd",
// popupBtnLinks:"https://www.bing.com",
//           popupBtnWords: "我知道了"
// })

        window.addEventListener(
          "message",
          receiveMessage.bind(this, this),
          false
        );
        const showPopupConfig = {
          isShowedPopup: true,
          needStripe: false,
          popupBtnWords: "我知道了"
        };
        window.ShowRules = () => {
          const { rulesGather } = this.source;
          this.showPopup(Object.assign({}, showPopupConfig, rulesGather));
        };

        EndLoading();
      } catch (error) {
        EndLoading();
        console.log(error);
      }
    },
    async initPage() {
      try {
        // console.log("check YiQianBao")
        // console.log(window.YiQianBao)
        // check js injected
        if (window.YiQianBao === undefined) {
          setTimeout(this.initPage, 200);
          return;
        }

        if(window.YiQianBao && window.YiQianBao.mock != 1) {
          // save uid
          const local = window.localStorage;
          if (local.getItem("bd_device_id") == undefined) {
            const deviceInfo = GetDeviceInfo();
            const { token_no } = JSON.parse(deviceInfo);
            local.setItem("bd_device_id", token_no);
          }
          if (local.getItem("db_uid") == undefined) {
            var encryptString = window.YiQianBao.UniversalJSFunction(
              "getUserTracker"
            );
            local.setItem("bd_uid", encryptString);
          }
          if (local.getItem("tme_id") == undefined) {
            local.setItem("tme_id", randomString());
          }
        }

        // const { data: mainSource } = await Axios.get(sourceUrl);

        const  { data: mainSource } = await GraysSource() ;
        this.source = mainSource;
        const { otherAppLogin } = this.source;

        // 联登
        if (!!otherAppLogin) {
          const mzoneUrl = `${Mzone.Domain}/token/yqb.json`;
          const mzoneData = {
            deviceId: randomString(),
            appId: "100001"
          };
          const {
            data: {
              data: { token }
            }
          } = await Axios.post(mzoneUrl, mzoneData);

          const cookieUrl = "op_apply_internal_h5_cookie_by_token";
          const cookieData = {
            appId: isBrowserClient(),
            token
          };

          await Axios.post(
            `${Domain.MTPURLmobile}/mtp-web/h5/${cookieUrl}.json`,
            cookieData
          );
        }

        let requireAPIs = [
          "op_omp_query_activity",
          "batch_query_activity_draw_times"
        ];

        let [
          {
            status: queryActivityStatus,
            data: {
              resultCode: queryActivityResultCode,
              resultMsg: queryActivityResultMsg,
              status: queryActivityDataStatus
            }
          },
          {
            //抽奖机会
            status: queryActivityDrawTimesStatus,
            data: {
              resultCode: queryActivityDrawTimesResultCode,
              resultMsg: queryActivityDrawTimesResultMsg,
              activityDrawTimesList: [{ availableRights: batchAvailableRights }= {availableRights: null}]
            }
          }
        ] = await Promise.all([
          ...requireAPIs.map(handleUrl),
          ...GetImgSrcList(this.source).map(PreloadImage)
        ]);

        EndLoading();

        if (
          queryActivityResultCode == "1002" ||
          queryActivityResultCode == "2001" ||
          queryActivityResultCode == "2022" ||
          queryActivityResultCode == "2025" ||
          queryActivityResultCode !== "1000"
        ) {
          this.addToast({ toast: "网络不佳，刷新一下吧！" });
          return;
        }

        const showPopupConfig = {
          isShowedPopup: true,
          needStripe: false,
          popupTitle: "别着急哟",
          popupContent: "别着急，活动还在准备中。",
          popupTitleColor: "",
          popupBtnWords: "我知道了",
          popupBtnLinks: "",
          popupBtnWordsColor: "",
          popupBtnBgColor: ""
        };

        // config rulesGather
        window.ShowRules = () => {
          const { rulesGather } = this.source;
          this.showPopup(Object.assign({}, showPopupConfig, rulesGather));
        };

        if(window.YiQianBao && window.YiQianBao.mock != 1) {
          callNativeHeader();
        }

        //DA:待审核 DS:待上线 YJ:已结束 CG：草稿 YF:已作废 ZT:暂停 DJ:审核拒绝
        if (queryActivityDataStatus === "YJ") {
          this.showPopup(
            Object.assign({}, showPopupConfig, {
              popupTitle: "活动已结束",
              popupContent: "好遗憾，活动已经结束啦。",
              needCloseBtn:false
            })
          );
          return;
        }
        if (queryActivityDataStatus !== "YS") {
          this.showPopup(
            Object.assign({}, showPopupConfig, {
              needCloseBtn:false
            })
          );
          return;
        }

        // 绑定万里通
        if (queryActivityDrawTimesResultCode === "1502") {
          if (window.YiQianBao !== undefined) {
            HandleWLT();
          } else {
            this.addToast({ toast: "请在壹钱包内打开" });
            console.log(`请在壹钱包内打开`);
            return;
          }
        }
        // 领奖次数查询
        if (
          queryActivityDrawTimesStatus !== 200 ||
          queryActivityDrawTimesResultCode !== "1000"
        ) {
          this.addToast({ toast: "网络不佳，刷新一下吧！" });
          return;
        }

        // if (batchAvailableRights == -1) {
        //   this.addToast({ toast: "你无领奖机会" });
        //   return;
        // }

        this.updateDrawTimes({ drawTimes: batchAvailableRights });
      } catch (error) {
        console.log(error);
        this.addToast({ toast: "网络不佳，刷新一下吧！" });
        EndLoading();
      }
    }
  }
};

function callNativeHeader() {
  let shareContent = {
    type: "OnlyTitle",
    txtValue: "规则",
    onClickCallBackEval: "ShowRules()"
  };
  const configJson = {
    title: {
      value: document.title,
      type: "TitleNormal"
    },
    left: {
      isShow: "show",
      isEscapeContainerShow: "show",
      canDoubleClickGoBack: false
    },
    right: [shareContent]
  };
  window.YiQianBao.UniversalJSFunction(
    "getNavigationConfig",
    JSON.stringify(configJson)
  );
}
function randomString(t) {
  t = t || 32;
  var s = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678",
    o = s.length,
    a = "";
  for (let i = 0; t > i; i++) a += s.charAt(Math.floor(Math.random() * o));
  return a;
}

function handleUrl(url) {
  const urlParms = GetUrlParms();
  const activityId = urlParms["activityId"];
  const appId = isBrowserClient();
  const queryActivityData = {
    appId,
    activityId
  };
  const queryActivityDrawTimesData = {
    appId,
    activityId: [activityId]
  };

  switch (url) {
    case "op_omp_query_activity":
      return handleMTPRequest({ url, data: queryActivityData });
    case "batch_query_activity_draw_times":
      return handleMTPRequest({ url, data: queryActivityDrawTimesData });
  }
}

function handleMTPRequest({ url, data }) {
  return Axios.post(`${Domain.MTPURLmobile}/mtp-web/h5/${url}.json`, data);
}

function handleWLT() {
  window.successWLT = () => {
    window.location.reload(true);
  };
  window.failWLT = () => {};
  window.YiQianBao.UniversalJSFunction(
    "bindWLT",
    "window.successWLT()",
    "window.failWLT()"
  );
}
</script>
<style lang="stylus">
.alertLow {
  background-color #fff
  padding 40px
  width 500px
  border-radius 40px
  position fixed
  top 50%; left 50%; transform translate(-50%, -50%)
  text-align center
  z-index 10
}
.picWrapper {
  min-height 100vh
  background-size 100%
  background-repeat no-repeat
  text-align center
}
i{
  font-style: normal;
  font-size: 60px;
}
.GetCardCont{
  margin: 0 40px 170px;
  padding: 10px 0;
  background-color: #FFFFFF;
  box-shadow: 0 5px 12px 0 #C19046;
  border-radius: 8px;
}
.GetCard{
  width: 640px;
  height: 230px;
  text-align: center;
  display: flex;
  align-items:center;
  margin: 0px auto 0;
  position: relative;
}
.GetCard img{
  width: 640px;
  height: 230px;
  position: absolute;
}
.cardnumber{
  width: 386px;
  color: #FFFFFF;
  font-size: 100px;
  position: relative;
  z-index: 1;
}
.cardright{
  width: 244px;
  margin-left: 10px;
  position: relative;
  z-index: 1;
}
.cardname,.cardrule{
  color: #FFE7E7;
  text-shadow: 0 1px 4px rgba(73,5,5,0.50);
  text-align:left;
}
.cardname{
  font-size: 48px;
}
.cardrule{
  font-size: 24px;
}
</style>
