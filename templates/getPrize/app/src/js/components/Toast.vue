<template>
  <div
    v-show="isShow"
    class="toast"
  >
    {{ toastWords }}
  </div>
</template>


<script>
  import { mapGetters, mapActions } from 'vuex'

  export default {
    name: 'Toast',
    data() {
      return {
        isShow: false,
        toastWords: ""
      }
    },

    computed: mapGetters([
      'toastList'
    ]),
    watch: {
      toastList(v) {
        if(v.length > 0) {
          this.toastWords = v[0]
          this.isShow = true
          setTimeout(() => {this.removeToast(); this.isShow = false}, 2000)
        }
      }
    },
    methods: {
      ...mapActions([
        'removeToast'
      ]),
    }
  }
</script>


<style lang="stylus" scoped>
.toast
  position fixed; top 546px; left 50%; z-index 3
  // transform translateX(-50%)
  width 488px; border-radius 10px; margin-left -244px
  text-align center
  background rgba(0,0,0,0.6)
  padding 30px 20px
  color #fff; font-size 28px
</style>
