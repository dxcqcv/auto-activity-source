<template>
  <div
    v-show="isShowedPopup"
    class="popup-mask"
  >
    <img
      v-for="(val, key) in stripe"
      v-show="needStripe"
      :key="key"
      class="ribbon"
      :class="key"
      :src="val"
      alt="stripe"
    >
    <div class="popupBox">
      <div class="popupBoxInner">
        <p
          class="popupTitle"
          :style="{color:popupTitleColor}"
        >
          {{ popupTitle }}
        </p>
        <pre
          class="popupContent"
          :style="{color:popupContentColor}"
        >{{ popupContent }}</pre>
        <button
          v-show="needCloseBtn"
          class="popupBtn"
          :style="{color:popupBtnWordsColor, backgroundColor:popupBtnBgColor}"
          @click="handleClick"
        >
          {{ popupBtnWords }}
        </button>
        <img
          v-if="popupBtnLinks"
          class="close-btn"
          src="img/close_btn.png"
          alt="close button"
          @click="handleClose"
        >
      </div>
    </div>
  </div>
</template>


<script>

import { mapGetters, mapActions } from 'vuex'
export default {
  name: 'PrizePopUp',
  // filters: {
  //   formatPre(content) {
  //     console.log("in prize popup")
  //     console.log(content)
  //     console.log(this.popupContent)
  //     return content.split("\\n").join("\n");
  //   }
  // },
  data() {
    return {
      stripe: {
        ribbonOne: "img/bigBlue.png",
        ribbonTwo: "img/bottomYellow.png",
        ribbonThree: "img/leftGreen.png",
        ribbonFour:"img/leftPurple.png",
        ribbonFive:"img/lefYellow.png",
        ribbonSix: "img/littleBlue.png",
        ribbonSeven:"img/littlePink.png",
        ribbonEight:"img/littlePurple.png",
        ribbonNine:"img/midBlue.png",
        ribbonTen:"img/midPurple.png",
        ribbonEleven:"img/rightBlue.png",
        ribbonTwelve:"img/rightGreen.png",
        ribbonThirteen:"img/rightPurple.png",
        ribbonFourteen:"img/rightYellow.png",
        ribbonFifteen:"img/topYellow.png",
        ribbonSixteen:"img/littlePink.png",
        ribbonSeventeen:"img/littlePink.png",
        ribbonEighteen:"img/midPurple.png"
      },
      top: 0,
    }
  },
  computed: {
    ...mapGetters(['needStripe','isShowedPopup','popupTitle','popupTitleColor','popupContent', 'popupContentColor','popupBtnWords','popupBtnLinks','popupBtnWordsColor','popupBtnBgColor','needCloseBtn']),
  },
  watch: {
    isShowedPopup(v) {
      if(v) {
        this.top = window.scrollY;
        document.body.style.position = "fixed";
        document.body.style.top = -this.top + "px";
      } else {
        document.body.style.position = "";
        document.body.style.top = "";
        window.scrollTo(0, this.top); // 回到原先的top
      }
    }
  },
  methods: {
    ...mapActions([
      'closePopup'
    ]),
    handleClick() {
      this.closePopup({isShowedPopup:false})
      if(this.popupBtnLinks) location.href = this.popupBtnLinks
    },
    handleClose() {
      this.closePopup({isShowedPopup:false})
    }
  }

}
</script>


<style lang="stylus" >
.close-btn
  position absolute
  bottom -(80 + 72)px;
  // bottom -(54 + 72)px;
  left 50%; transform translateX(-50%)
  width 72px; height 72px

.popupBox
  width 600px; background #fff; border-radius 20px; padding 60px 30px; text-align center; position fixed; top 50%; left 50%; transform translate(-50%,-50%)

.popupBoxInner
  position relative

.popupTitle
  font-size 36px; color #333; padding-bottom 20px; margin 0 40px; border-bottom 1px solid #d8d8d8

.popupContent
  color #999; margin 55px 0; max-height 400px; overflow-y auto

.popupBtn
  background #C7A471; color #fff; width 518px; font-size 38px; padding 20px 0; border-radius 50px;  box-shadow 0 4px 11px 0 #8E6531;

// animation start
downDistance = 500
ribbonStart = {
  x: 380px,
  y: 480px
}
ribbon = {
  One: {
    w: 39px,
    h: 39px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonOneJet',
    endX: 575px,
    endY: 338px
  },
  Two: {
    w: 36px,
    h: 36px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonTwoJet',
    endX: 36px,
    endY: 197px
  },
  Three: {
    w: 64px,
    h: 64px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonThreeJet',
    endX: 607px,
    endY: 439px
  },
  Four: {
    w: 28px,
    h: 28px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonFourJet',
    endX: 290px,
    endY: 256px
  },
  Five: {
    w: 40px,
    h: 40px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonFiveJet',
    endX: 646px,
    endY: 809px + downDistance
  },
  Six: {
    w: 18px,
    h: 18px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonSixJet',
    endX: 647px,
    endY: 642px + downDistance
  },
  Seven: {
    w: 18px,
    h: 18px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonSevenJet',
    endX: 485px,
    endY: 672px + downDistance
  },
  Eight: {
    w: 14px,
    h: 14px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonEightJet',
    endX: 585px,
    endY: 1057px + downDistance
  },
  Nine: {
    w: 32px,
    h: 32px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonNineJet',
    endX: 99px,
    endY: 336px
  },
  Ten: {
    w: 18px,
    h: 18px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonTenJet',
    endX: 104px,
    endY: 107px
  },
  Eleven: {
    w: 55px,
    h: 54px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonElevenJet',
    endX: 608px,
    endY: 54px
  },
  Twelve: {
    w: 64px,
    h: 103px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonTwelveJet',
    endX: 34px,
    endY: 410px
  },
  Thirteen: {
    w: 41px,
    h: 41px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonThirteenJet',
    endX: 42px,
    endY: 940px + downDistance
  },
  Fourteen: {
    w: 46px,
    h: 46px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonFourteenJet',
    endX: 100px,
    endY: 678px + downDistance
  },
  Fifteen: {
    w: 46px,
    h: 46px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonFifteenJet',
    endX: 643px,
    endY: 233px
  },
  Sixteen: {
    w: 18px,
    h: 18px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonSixteenJet',
    endX: 144px,
    endY: 519px
  },
  Seventeen: {
    w: 18px,
    h: 18px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonSeventeenJet',
    endX: 482px,
    endY: 259px
  },
  Eighteen: {
    w: 18px,
    h: 18px,

    startX: ribbonStart.x,
    startY: ribbonStart.y,
    animationName: 'ribbonEighteenJet',
    endX: 159px,
    endY: 769px + downDistance
  },
}
.ribbon
  position fixed; top 0; left 0

ribbonInit(w, h, endX, endY, dur=0.65s, animationName)
  transform translate(endX, endY)
  animation dur cubic-bezier(0.15, 1.07, 0.58, 1) 1 animationName
  width w; height h

ribbonMove(name, startX, startY, endX, endY)
  @keyframes name
    0%
      transform translate(startX, startY)
    100%
      transform translate(endX, endY)

for name, attr in ribbon
  .ribbon{name}
    ribbonInit(w:attr.w, h:attr.h, endX:attr.endX, endY:attr.endY,  animationName:attr.animationName)
  ribbonMove(name:attr.animationName, startX:attr.startX, startY:attr.startY,  endX:attr.endX, endY:attr.endY)

</style>
