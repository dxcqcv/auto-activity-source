<template>
  <div id="app">
    <router-view></router-view>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
import { INIT_LOGIN, INIT_PID, INIT_TYPE } from './store/mutation-types'

export default {
  name: 'app',
  created() {
      this.init();
  },
  methods: {
        ...mapMutations({
            initLoginStatus: INIT_LOGIN,
            initPid: INIT_PID,
            initType: INIT_TYPE
        }),
        init() {
            this.initLoginStatus();
            this.initPid();
            this.initType();
        }
  }
}
</script>

<style lang="stylus">

html
  overflow-y auto!important

#app 
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;

</style>
