// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import Vuetify from 'vuetify'
import App from './App'
import store from './store'
import router from './router'

// fonts and icons for vuetify
/* eslint-disable no-unused-vars */
import RobotoMaterial from './assets/fonts/roboto-woff/robotoMaterial.css'

import Axios from 'axios'
Vue.prototype.$http = Axios

import Lodash from 'lodash'
Object.defineProperty(Vue.prototype, '$_', {value: Lodash}) 

// Vue.filter('filterPath', filterPath)
// vuetify style
import './stylus/main.styl'

//add tree node
import 'vue-tree-halower/dist/halower-tree.min.css' // 你可以自定义树的样式
import VTree from 'vue-tree-halower'
Vue.use(VTree)

Vue.use(Vuetify)
Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  store,
  template: '<App/>',
  components: { App }
})
