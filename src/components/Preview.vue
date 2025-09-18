<template>
  <div id="apple-preview">
    <!-- <iframe ref="iframe" :src='!resultStatus ? url : url.replace(/index/gi, "download")' frameborder="0"></iframe> -->
    <iframe ref="iframe" :src='url' frameborder="0"></iframe>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { setTimeout } from 'timers';

export default {
  name: 'preview',
  watch: {
    substituteData(value) {
      this.$refs.iframe.contentWindow.postMessage(this.substituteData,`${location.origin}`)
    },
    resultStatus() {
      // this.$refs.iframe.src = this.url
      this.$refs.iframe.contentWindow.location.reload(true)
      this.$refs.iframe.onload = () => {
          this.$refs.iframe.contentWindow.postMessage(this.substituteData,`${location.origin}`)
      }
    }
  },
  computed: {
    ...mapGetters([
      'currentPid',
      'currentType',
      'substituteData',
      'resultStatus'
    ]),
    url() {
      let url;
      if(this.currentType === null) {
        url = sessionStorage.getItem('url')
        return url
      }
      else {
        // 添加新模板路径处
        switch(+this.currentType) {
          case 0:
            url = `/static/projects/lotteryNine-home/list/lotteryNine-${this.currentPid}/app/dist/index.html`
            break
          case 1:
            url = `/static/projects/register-home/list/register-${this.currentPid}/app/dist/index.html`
            url = !this.resultStatus ? url : url.replace(/index/gi, "download")
            break
          case 2:
            url = `/static/projects/getPrize-home/list/getPrize-${this.currentPid}/app/dist/index.html`
            break
          case 3:
            url = `/static/projects/pureOTP-home/list/pureOTP-${this.currentPid}/app/dist/index.html#/`
            url = !this.resultStatus ? url : url.replace(/#\//gi, "#/result")
            break
          case 4:
            url = `/static/projects/lego-home/list/lego-${this.currentPid}/app/dist/index.html`
            // url = `/static/projects/lego-home/list/lego-${this.currentPid}/app/activity/h5/lego/index.html`
            // url = !this.resultStatus ? url : url.replace(/#\//gi, "#/result")
            break
          case 66:
            url = `/static/projects/demos-home/list/demos-${this.currentPid}/app/dist/index.html`
            break
        }
        sessionStorage.setItem('url', url)
        return url
      }
    }
  }
}
</script>

<style lang="stylus">
#apple-preview
  width 467px
  height 800px
  background url(../assets/images/devices-sprite.jpg) center top no-repeat
  background-size 467px
  margin 5px auto 0

#apple-preview iframe
  margin-top 80px
  width 320px
  height 568px
  background #fff
</style>
