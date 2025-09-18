// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import VueLazyload from 'vue-lazyload'
import LoadingGif from './assets/i/loading.gif'
import FingerPrint from './lib/fingerprint'

import ServiceClass from './lib/service'
import Tools from './lib/tools'


let service = ServiceClass()
let tools = Tools()
let fingerprint = FingerPrint()
window.$ = require('zepto')


require('./assets/styles/index.less')
require('./assets/styles/input.less')
Vue.config.productionTip = false

Vue.use(VueLazyload, {
	loading: LoadingGif
})

/* eslint-disable no-new */
new Vue({
  el: '#app',
  template: '<App :service="service" :tools="tools" :fingerprint="fingerprint"/>',
  components: { App },
  data() {
  	return {
  		service,
      fingerprint,
	  	tools
  	}
  }
})
