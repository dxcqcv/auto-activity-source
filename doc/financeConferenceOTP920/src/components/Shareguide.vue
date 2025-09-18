<template>
  <div class="guide-mask">
    <img class="guide-arrow" src="../assets/i/guidearrow.png" alt="">
    <p class="guide-title" v-html="guideTitle"></p>
    <div class="welfare-content">
      <p class="welfare-title">多邀多拿</p>
      <p class="welfare-tip">每多邀请一个好友，即得以下福利</p>
      <div class="boxWrap">
        <div class="cash prizeInfoBox">
          <p class="prizeNum">{{otpPrize.prize1Num}}</p>
          <p class="prizeName">{{otpPrize.cashNameOld}}</p>
        </div><div class="jx prizeInfoBox">
          <p class="prizeNum">{{otpPrize.prize2Num}}</p>
          <p class="prizeName">{{otpPrize.prize2Name}}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      title:'',
      content:'',
      btnTxt:'',
      contentPrize:{}
    }
  },
  props: ['guideTitle','otpPrize'],
}
</script>
