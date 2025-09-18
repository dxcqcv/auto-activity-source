<template>
    <div id="toastMessageWrap" :class="fadeClass">
        <span class="message" id="message" v-html="toastConfig || ''"></span>
    </div>
</template>
<script>
require('../assets/styles/toast.less');
export default {
    name: 'toast',
    data(){
        return {
          fadeClass:"fade"
        }
    },
    props:['toastConfig', 'isToastShow'],
    watch: {
      isToastShow(v) {
        if (v == true){
          this.toastFade('in');
        } else {
          this.toastFade('out');
        }
      }
    },
    methods:{
      //显示动画
      show () {
        this.toastFade('in');
      },
      toastFade (type) {
        let timer = null;
        if (type == 'out') {
          this.fadeClass = 'fadeOut';
          let timer = setTimeout(() => {
            this.fadeClass = 'fade';
            clearTimeout(timer);
          }, 100);
        } else {
          this.fadeClass = 'fade';
          timer = setTimeout(() => {
            this.fadeClass = 'fadeOut';
            this.$emit("hideToast");
            clearTimeout(timer);
          }, 3000);
        }
      }
    },
    mounted() {
      if (this.isToastShow == true) {
        this.show();
      }
    }
  }
</script>
